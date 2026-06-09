import { useCallback, useEffect, useRef, useState } from "react";
import {
  makeStyles,
  tokens,
  Text,
  Input,
  Button,
  Spinner,
  Badge,
  Divider,
  DataGrid,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridBody,
  DataGridRow,
  DataGridCell,
  TableCellLayout,
  createTableColumn,
  TableColumnSizingOptions,
  useTableFeatures,
  useTableSort,
  useTableColumnSizing_unstable,
  TableColumnDefinition,
} from "@fluentui/react-components";
import {
  SearchRegular,
  DismissRegular,
  ArrowSortRegular,
  ArrowSortUpRegular,
  ArrowSortDownRegular,
  BuildingRegular,
  MailRegular,
  PhoneRegular,
  GlobeRegular,
  MoneyRegular,
  PeopleRegular,
  PersonRegular,
  CalendarRegular,
} from "@fluentui/react-icons";
import type {
  GeneratedComponentProps,
  TableRow,
} from "./RuntimeTypes";

// ─────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────
const useStyles = makeStyles({
  root: {
    position: "relative",
    contain: "layout",
    display: "flex",
    flexDirection: "column",
    height: "100%",
    overflow: "hidden",
    backgroundColor: tokens.colorNeutralBackground2,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalXL}`,
    backgroundColor: tokens.colorNeutralBackground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    flexShrink: 0,
    gap: tokens.spacingHorizontalM,
    flexWrap: "wrap",
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
  },
  searchInput: {
    minWidth: "240px",
    maxWidth: "340px",
    flexGrow: 1,
  },
  gridWrapper: {
    flex: 1,
    overflow: "auto",
    padding: `0 ${tokens.spacingHorizontalXL} ${tokens.spacingVerticalM}`,
  },
  paginationBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalXL}`,
    backgroundColor: tokens.colorNeutralBackground1,
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
    flexShrink: 0,
    flexWrap: "wrap",
    gap: tokens.spacingHorizontalS,
  },
  paginationControls: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
  },
  pageLayout: {
    display: "flex",
    height: "100%",
    overflow: "hidden",
  },
  mainArea: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    overflow: "hidden",
    minWidth: 0,
  },
  sidePanel: {
    width: "380px",
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    backgroundColor: tokens.colorNeutralBackground1,
    borderLeft: `1px solid ${tokens.colorNeutralStroke2}`,
    overflow: "hidden",
  },
  sidePanelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    flexShrink: 0,
    gap: tokens.spacingHorizontalS,
  },
  sidePanelBody: {
    flex: 1,
    overflow: "auto",
    padding: tokens.spacingVerticalM,
  },
  fieldGroup: {
    marginBottom: tokens.spacingVerticalM,
  },
  fieldLabel: {
    color: tokens.colorNeutralForeground3,
    marginBottom: tokens.spacingVerticalXS,
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalXS,
  },
  fieldValue: {
    color: tokens.colorNeutralForeground1,
    wordBreak: "break-word",
  },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: `${tokens.spacingVerticalXXL} ${tokens.spacingHorizontalXL}`,
    gap: tokens.spacingVerticalS,
    color: tokens.colorNeutralForeground3,
  },
  clickableRow: {
    cursor: "pointer",
    ":hover": {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  selectedRow: {
    backgroundColor: tokens.colorBrandBackground2,
  },
  errorBanner: {
    padding: tokens.spacingVerticalS,
    margin: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalXL}`,
    backgroundColor: tokens.colorStatusDangerBackground1,
    color: tokens.colorStatusDangerForeground1,
    borderRadius: tokens.borderRadiusMedium,
  },
});

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
type AccountRow = {
  accountid: string;
  name: string;
  emailaddress1: string;
  telephone1: string;
  address1_city: string;
  address1_stateorprovince: string;
  address1_country: string;
  industrycode: number | null;
  revenue: number | null;
  numberofemployees: number | null;
  websiteurl: string;
  _ownerid_value: string;
  ownerDisplayName: string;
  createdon: string;
};

const INDUSTRY_LABELS: Record<number, string> = {
  1: "Accounting",
  2: "Agriculture and Non-petrol Natural Resource Extraction",
  3: "Broadcasting Printing and Publishing",
  4: "Brokers",
  5: "Building Supply Retail",
  6: "Business Services",
  7: "Consulting",
  8: "Consumer Services",
  9: "Design, Direction and Creative Management",
  10: "Distributors, Dispatchers and Processors",
  11: "Doctor's Offices & Clinics",
  12: "Durable Manufacturing",
  13: "Eating and Drinking Places",
  14: "Entertainment Retail",
  15: "Equipment Rental and Leasing",
  16: "Financial",
  17: "Food & Tobacco Processing",
  18: "Inbound Capital Intensive Processing",
  19: "Inbound Repair and Services",
  20: "Insurance",
  21: "Legal Services",
  22: "Non-Durable Merchandise Retail",
  23: "Outbound Consumer Service",
  24: "Petrochemical Extraction and Distribution",
  25: "Service Retail",
  26: "SIG Affiliations",
  27: "Social Services",
  28: "Special Outbound Trade Contractors",
  29: "Specialty Realty",
  30: "Transportation",
  31: "Utility Creation and Distribution",
  32: "Vehicle Retail",
  33: "Wholesale",
};

const PAGE_SIZE = 25;

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────
function formatCurrency(value: number | null): string {
  if (value === null || value === undefined) return "—";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function formatNumber(value: number | null): string {
  if (value === null || value === undefined) return "—";
  return new Intl.NumberFormat("en-US").format(value);
}

function formatDate(value: string | null): string {
  if (!value) return "—";
  try {
    return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" }).format(new Date(value));
  } catch {
    return value;
  }
}

function getIndustryLabel(code: number | null): string {
  if (code === null || code === undefined) return "—";
  return INDUSTRY_LABELS[code] ?? `Code ${code}`;
}

function empty(v: string | null | undefined): boolean {
  return !v || v.trim() === "";
}

// ─────────────────────────────────────────────
// Side Panel Field Row
// ─────────────────────────────────────────────
function FieldRow({ icon, label, value }: { icon: React.ReactElement; label: string; value: string }) {
  const styles = useStyles();
  return (
    <div className={styles.fieldGroup}>
      <Text size={100} className={styles.fieldLabel}>
        {icon} {label}
      </Text>
      <Text size={200} className={styles.fieldValue}>
        {empty(value) ? "—" : value}
      </Text>
    </div>
  );
}

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────
const GeneratedComponent = (props: GeneratedComponentProps) => {
  const { dataApi } = props;
  const styles = useStyles();
  const containerRef = useRef<HTMLDivElement>(null);

  const [{ rows, loading, error }, setData] = useState<{
    rows: AccountRow[];
    loading: boolean;
    error: string | null;
  }>({ rows: [], loading: true, error: null });

  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // ── Fetch accounts ──────────────────────────
  useEffect(() => {
    if (!dataApi) return;
    (async () => {
      try {
        const result = await dataApi.queryTable("account", {
          select: [
            "accountid",
            "name",
            "emailaddress1",
            "telephone1",
            "address1_city",
            "address1_stateorprovince",
            "address1_country",
            "industrycode",
            "revenue",
            "numberofemployees",
            "websiteurl",
            "_ownerid_value",
            "createdon",
          ],
          pageSize: 5000,
        });
        const mapped: AccountRow[] = (result.rows ?? []).map((e: any) => ({
          accountid: e.accountid ?? "",
          name: e.name ?? "",
          emailaddress1: e.emailaddress1 ?? "",
          telephone1: e.telephone1 ?? "",
          address1_city: e.address1_city ?? "",
          address1_stateorprovince: e.address1_stateorprovince ?? "",
          address1_country: e.address1_country ?? "",
          industrycode: e.industrycode ?? null,
          revenue: e.revenue ?? null,
          numberofemployees: e.numberofemployees ?? null,
          websiteurl: e.websiteurl ?? "",
          _ownerid_value: e["_ownerid_value"] ?? "",
          ownerDisplayName: e["_ownerid_value@OData.Community.Display.V1.FormattedValue"] ?? "",
          createdon: e.createdon ?? "",
        }));
        setData({ rows: mapped, loading: false, error: null });
      } catch (err: any) {
        setData({ rows: [], loading: false, error: err?.message ?? "Failed to load accounts." });
      }
    })();
  }, [dataApi]);

  // ── Filtering ───────────────────────────────
  const filtered = rows.filter((r) => {
    if (!search.trim()) return true;
    const s = search.toLowerCase();
    return r.name.toLowerCase().includes(s) || r.emailaddress1.toLowerCase().includes(s);
  });

  // ── Pagination ──────────────────────────────
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const selectedAccount = rows.find((r) => r.accountid === selectedId) ?? null;

  // Reset page when search changes
  const handleSearch = useCallback((_: unknown, d: { value: string }) => {
    setSearch(d.value);
    setCurrentPage(1);
  }, []);

  // ── Column definitions ──────────────────────
  const columns: TableColumnDefinition<AccountRow>[] = [
    createTableColumn<AccountRow>({
      columnId: "name",
      compare: (a, b) => a.name.localeCompare(b.name),
      renderHeaderCell: () => "Account Name",
      renderCell: (item) => <TableCellLayout>{item.name || "—"}</TableCellLayout>,
    }),
    createTableColumn<AccountRow>({
      columnId: "emailaddress1",
      compare: (a, b) => a.emailaddress1.localeCompare(b.emailaddress1),
      renderHeaderCell: () => "Email",
      renderCell: (item) => <TableCellLayout>{item.emailaddress1 || "—"}</TableCellLayout>,
    }),
    createTableColumn<AccountRow>({
      columnId: "telephone1",
      compare: (a, b) => a.telephone1.localeCompare(b.telephone1),
      renderHeaderCell: () => "Phone",
      renderCell: (item) => <TableCellLayout>{item.telephone1 || "—"}</TableCellLayout>,
    }),
    createTableColumn<AccountRow>({
      columnId: "address1_city",
      compare: (a, b) => a.address1_city.localeCompare(b.address1_city),
      renderHeaderCell: () => "City",
      renderCell: (item) => <TableCellLayout>{item.address1_city || "—"}</TableCellLayout>,
    }),
    createTableColumn<AccountRow>({
      columnId: "address1_stateorprovince",
      compare: (a, b) => a.address1_stateorprovince.localeCompare(b.address1_stateorprovince),
      renderHeaderCell: () => "State",
      renderCell: (item) => <TableCellLayout>{item.address1_stateorprovince || "—"}</TableCellLayout>,
    }),
    createTableColumn<AccountRow>({
      columnId: "address1_country",
      compare: (a, b) => a.address1_country.localeCompare(b.address1_country),
      renderHeaderCell: () => "Country",
      renderCell: (item) => <TableCellLayout>{item.address1_country || "—"}</TableCellLayout>,
    }),
    createTableColumn<AccountRow>({
      columnId: "industrycode",
      compare: (a, b) => getIndustryLabel(a.industrycode).localeCompare(getIndustryLabel(b.industrycode)),
      renderHeaderCell: () => "Industry",
      renderCell: (item) => <TableCellLayout>{getIndustryLabel(item.industrycode)}</TableCellLayout>,
    }),
    createTableColumn<AccountRow>({
      columnId: "revenue",
      compare: (a, b) => (a.revenue ?? 0) - (b.revenue ?? 0),
      renderHeaderCell: () => "Annual Revenue",
      renderCell: (item) => <TableCellLayout>{formatCurrency(item.revenue)}</TableCellLayout>,
    }),
    createTableColumn<AccountRow>({
      columnId: "numberofemployees",
      compare: (a, b) => (a.numberofemployees ?? 0) - (b.numberofemployees ?? 0),
      renderHeaderCell: () => "Employees",
      renderCell: (item) => <TableCellLayout>{formatNumber(item.numberofemployees)}</TableCellLayout>,
    }),
    createTableColumn<AccountRow>({
      columnId: "websiteurl",
      compare: (a, b) => a.websiteurl.localeCompare(b.websiteurl),
      renderHeaderCell: () => "Website",
      renderCell: (item) => <TableCellLayout>{item.websiteurl || "—"}</TableCellLayout>,
    }),
    createTableColumn<AccountRow>({
      columnId: "owneridname",
      compare: (a, b) => a.ownerDisplayName.localeCompare(b.ownerDisplayName),
      renderHeaderCell: () => "Owner",
      renderCell: (item) => <TableCellLayout>{item.ownerDisplayName || "—"}</TableCellLayout>,
    }),
    createTableColumn<AccountRow>({
      columnId: "createdon",
      compare: (a, b) => a.createdon.localeCompare(b.createdon),
      renderHeaderCell: () => "Created On",
      renderCell: (item) => <TableCellLayout>{formatDate(item.createdon)}</TableCellLayout>,
    }),
  ];

  const columnSizingOptions: TableColumnSizingOptions = {
    name: { defaultWidth: 200, minWidth: 140 },
    emailaddress1: { defaultWidth: 200, minWidth: 140 },
    telephone1: { defaultWidth: 140, minWidth: 100 },
    address1_city: { defaultWidth: 120, minWidth: 80 },
    address1_stateorprovince: { defaultWidth: 90, minWidth: 60 },
    address1_country: { defaultWidth: 100, minWidth: 70 },
    industrycode: { defaultWidth: 160, minWidth: 100 },
    revenue: { defaultWidth: 140, minWidth: 100 },
    numberofemployees: { defaultWidth: 100, minWidth: 80 },
    websiteurl: { defaultWidth: 160, minWidth: 100 },
    owneridname: { defaultWidth: 150, minWidth: 100 },
    createdon: { defaultWidth: 120, minWidth: 90 },
  };

  // ── Render ──────────────────────────────────
  return (
    <div ref={containerRef} className={styles.root}>
      {/* Header */}
      <div className={styles.header} role="banner">
        <div className={styles.titleRow}>
          <BuildingRegular fontSize={20} />
          <Text size={500} weight="semibold">Accounts</Text>
          {!loading && (
            <Badge appearance="tint" color="informative" size="small">
              {filtered.length.toLocaleString()} record{filtered.length !== 1 ? "s" : ""}
            </Badge>
          )}
        </div>
        <Input
          className={styles.searchInput}
          placeholder="Search by name or email…"
          value={search}
          onChange={handleSearch}
          contentBefore={<SearchRegular aria-hidden="true" />}
          contentAfter={
            search ? (
              <Button
                appearance="transparent"
                size="small"
                icon={<DismissRegular />}
                aria-label="Clear search"
                onClick={() => { setSearch(""); setCurrentPage(1); }}
              />
            ) : undefined
          }
          aria-label="Search accounts"
        />
      </div>

      {/* Error */}
      {error && (
        <div className={styles.errorBanner} role="alert">
          <Text size={200}>{error}</Text>
        </div>
      )}

      {/* Body */}
      <div className={styles.pageLayout}>
        {/* Main grid area */}
        <div className={styles.mainArea}>
          {loading ? (
            <div className={styles.emptyState}>
              <Spinner label="Loading accounts…" />
            </div>
          ) : filtered.length === 0 ? (
            <div className={styles.emptyState} role="status">
              <BuildingRegular fontSize={32} />
              <Text size={400} weight="semibold">No accounts found</Text>
              {search && <Text size={200}>Try adjusting your search term.</Text>}
            </div>
          ) : (
            <div className={styles.gridWrapper}>
              <DataGrid
                items={pageRows}
                columns={columns}
                sortable
                getRowId={(item) => item.accountid}
                focusMode="composite"
                resizableColumns
                columnSizingOptions={columnSizingOptions}
                aria-label="Accounts data grid"
                aria-rowcount={filtered.length}
              >
                <DataGridHeader>
                  <DataGridRow>
                    {({ renderHeaderCell }) => (
                      <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                    )}
                  </DataGridRow>
                </DataGridHeader>
                <DataGridBody<AccountRow>>
                  {({ item, rowId }) => (
                    <DataGridRow<AccountRow>
                      key={rowId}
                      className={
                        item.accountid === selectedId
                          ? styles.selectedRow
                          : styles.clickableRow
                      }
                      aria-selected={item.accountid === selectedId}
                      onClick={() =>
                        setSelectedId((prev) =>
                          prev === item.accountid ? null : item.accountid
                        )
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId((prev) =>
                            prev === item.accountid ? null : item.accountid
                          );
                        }
                      }}
                    >
                      {({ renderCell }) => (
                        <DataGridCell>{renderCell(item)}</DataGridCell>
                      )}
                    </DataGridRow>
                  )}
                </DataGridBody>
              </DataGrid>
            </div>
          )}

          {/* Pagination */}
          {!loading && filtered.length > 0 && (
            <div className={styles.paginationBar} role="navigation" aria-label="Pagination">
              <Text size={200} color="subtle">
                Showing {((safePage - 1) * PAGE_SIZE + 1).toLocaleString()}–
                {Math.min(safePage * PAGE_SIZE, filtered.length).toLocaleString()} of {filtered.length.toLocaleString()}
              </Text>
              <div className={styles.paginationControls}>
                <Button
                  size="small"
                  appearance="subtle"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                >
                  Previous
                </Button>
                <Text size={200}>
                  Page {safePage} of {totalPages}
                </Text>
                <Button
                  size="small"
                  appearance="subtle"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  aria-label="Next page"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Side Panel */}
        {selectedAccount && (
          <aside className={styles.sidePanel} aria-label="Account details">
            <div className={styles.sidePanelHeader}>
              <Text size={400} weight="semibold" truncate block style={{ flex: 1, minWidth: 0 }}>
                {selectedAccount.name || "Account Details"}
              </Text>
              <Button
                appearance="subtle"
                size="small"
                icon={<DismissRegular />}
                aria-label="Close details panel"
                onClick={() => setSelectedId(null)}
              />
            </div>
            <div className={styles.sidePanelBody}>
              <FieldRow icon={<BuildingRegular fontSize={12} />} label="Account Name" value={selectedAccount.name} />
              <Divider />
              <div style={{ marginTop: tokens.spacingVerticalS }}>
                <FieldRow icon={<MailRegular fontSize={12} />} label="Email" value={selectedAccount.emailaddress1} />
                <FieldRow icon={<PhoneRegular fontSize={12} />} label="Phone" value={selectedAccount.telephone1} />
                <FieldRow icon={<GlobeRegular fontSize={12} />} label="Website" value={selectedAccount.websiteurl} />
              </div>
              <Divider />
              <div style={{ marginTop: tokens.spacingVerticalS }}>
                <FieldRow icon={<BuildingRegular fontSize={12} />} label="City" value={selectedAccount.address1_city} />
                <FieldRow icon={<BuildingRegular fontSize={12} />} label="State / Province" value={selectedAccount.address1_stateorprovince} />
                <FieldRow icon={<BuildingRegular fontSize={12} />} label="Country" value={selectedAccount.address1_country} />
              </div>
              <Divider />
              <div style={{ marginTop: tokens.spacingVerticalS }}>
                <FieldRow icon={<BuildingRegular fontSize={12} />} label="Industry" value={getIndustryLabel(selectedAccount.industrycode)} />
                <FieldRow icon={<MoneyRegular fontSize={12} />} label="Annual Revenue" value={formatCurrency(selectedAccount.revenue)} />
                <FieldRow icon={<PeopleRegular fontSize={12} />} label="Employees" value={formatNumber(selectedAccount.numberofemployees)} />
              </div>
              <Divider />
              <div style={{ marginTop: tokens.spacingVerticalS }}>
                <FieldRow icon={<PersonRegular fontSize={12} />} label="Owner" value={selectedAccount.ownerDisplayName} />
                <FieldRow icon={<CalendarRegular fontSize={12} />} label="Created On" value={formatDate(selectedAccount.createdon)} />
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

export default GeneratedComponent;
