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
  TableColumnDefinition,
  Textarea,
  Select,
  Field,
  Label,
} from "@fluentui/react-components";
import {
  SearchRegular,
  DismissRegular,
  PersonRegular,
  PeopleRegular,
  CalendarRegular,
  MailRegular,
  PhoneRegular,
  DocumentRegular,
  ClockRegular,
  WarningRegular,
  CheckmarkCircleRegular,
  TagRegular,
  FlagRegular,
  ArrowSortRegular,
  ArrowSortUpRegular,
  ArrowSortDownRegular,
  OpenRegular,
  AddRegular,
} from "@fluentui/react-icons";
import type { GeneratedComponentProps } from "./RuntimeTypes";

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
    minWidth: "220px",
    maxWidth: "320px",
    flexGrow: 1,
  },
  filterBar: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalXS,
    padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalXL}`,
    backgroundColor: tokens.colorNeutralBackground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    flexShrink: 0,
    flexWrap: "wrap",
  },
  filterLabel: {
    color: tokens.colorNeutralForeground3,
    marginRight: tokens.spacingHorizontalXS,
    flexShrink: 0,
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
  sidePanel: {
    width: "400px",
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
    backgroundColor: tokens.colorNeutralBackground1Shadow,
  },
  sidePanelBody: {
    flex: 1,
    overflow: "auto",
    padding: tokens.spacingVerticalM,
  },
  sidePanelActions: {
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalL}`,
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
    flexShrink: 0,
  },
  section: {
    marginBottom: tokens.spacingVerticalM,
  },
  sectionTitle: {
    color: tokens.colorNeutralForeground3,
    marginBottom: tokens.spacingVerticalXS,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  fieldGroup: {
    marginBottom: tokens.spacingVerticalS,
  },
  fieldLabel: {
    color: tokens.colorNeutralForeground3,
    marginBottom: "2px",
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalXS,
  },
  fieldValue: {
    color: tokens.colorNeutralForeground1,
    wordBreak: "break-word",
  },
  descriptionBox: {
    backgroundColor: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingVerticalS,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
  slaBreachedBox: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalXS,
    backgroundColor: tokens.colorStatusDangerBackground1,
    border: `1px solid ${tokens.colorStatusDangerBorder1}`,
    borderRadius: tokens.borderRadiusMedium,
    padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}`,
    marginTop: tokens.spacingVerticalXS,
  },
  errorBanner: {
    padding: tokens.spacingVerticalS,
    margin: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalXL}`,
    backgroundColor: tokens.colorStatusDangerBackground1,
    color: tokens.colorStatusDangerForeground1,
    borderRadius: tokens.borderRadiusMedium,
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
  slaDueCellBreached: {
    color: tokens.colorStatusDangerForeground1,
    fontWeight: tokens.fontWeightSemibold,
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalXS,
  },
  slaDueCellOk: {
    color: tokens.colorNeutralForeground1,
  },
  badgeRow: {
    display: "flex",
    gap: tokens.spacingHorizontalXS,
    flexWrap: "wrap",
    marginTop: tokens.spacingVerticalXS,
  },
  newPanel: {
    width: "420px",
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    backgroundColor: tokens.colorNeutralBackground1,
    borderLeft: `1px solid ${tokens.colorNeutralStroke2}`,
    overflow: "hidden",
  },
  newPanelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    flexShrink: 0,
    backgroundColor: tokens.colorBrandBackground2,
  },
  newPanelBody: {
    flex: 1,
    overflow: "auto",
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalM,
  },
  newPanelFooter: {
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalL}`,
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
    display: "flex",
    gap: tokens.spacingHorizontalS,
    flexShrink: 0,
  },
  successBanner: {
    padding: tokens.spacingVerticalS,
    margin: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalXL}`,
    backgroundColor: tokens.colorStatusSuccessBackground1,
    color: tokens.colorStatusSuccessForeground1,
    borderRadius: tokens.borderRadiusMedium,
  },
});

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
type ComplaintRow = {
  cr_complaintid: string;
  cr_title: string;
  cr_customername: string;
  cr_customeremail: string;
  cr_customerphone: string;
  cr_issuedescription: string;
  cr_escalationreason: string;
  cr_resolutionnotes: string;
  cr_prioritycode: number | null;
  cr_statuscode: number | null;
  cr_category: number | null;
  cr_sladuedate: string;
  cr_slabreached: boolean;
  assignedAgentName: string;
  ownerName: string;
  createdon: string;
  modifiedon: string;
};

type StatusFilter = "all" | "new" | "inprogress" | "pending" | "escalated" | "resolved" | "closed";

// ─────────────────────────────────────────────
// Label maps
// ─────────────────────────────────────────────
const PRIORITY_LABELS: Record<number, string> = {
  100000001: "Low", 100000002: "Medium", 100000003: "High", 100000004: "Critical",
};

const PRIORITY_COLORS: Record<number, "informative" | "subtle" | "warning" | "severe" | "danger"> = {
  100000001: "informative", 100000002: "subtle", 100000003: "warning", 100000004: "danger",
};

const STATUS_LABELS: Record<number, string> = {
  100000001: "New", 100000002: "In Progress", 100000003: "Pending Customer", 100000004: "Escalated", 100000005: "Resolved", 100000006: "Closed",
};

const STATUS_COLORS: Record<number, "informative" | "brand" | "warning" | "danger" | "success" | "subtle"> = {
  100000001: "informative", 100000002: "brand", 100000003: "warning", 100000004: "danger", 100000005: "success", 100000006: "subtle",
};

const CATEGORY_LABELS: Record<number, string> = {
  100000001: "Billing", 100000002: "Technical", 100000003: "Product Quality", 100000004: "Delivery", 100000005: "Customer Service", 100000006: "Other",
};

const STATUS_FILTER_MAP: Record<StatusFilter, number | null> = {
  all: null, new: 100000001, inprogress: 100000002, pending: 100000003, escalated: 100000004, resolved: 100000005, closed: 100000006,
};

const PAGE_SIZE = 20;

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────
function formatDate(v: string | null | undefined): string {
  if (!v) return "—";
  try {
    return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" }).format(new Date(v));
  } catch {
    return v;
  }
}

function formatDateTime(v: string | null | undefined): string {
  if (!v) return "—";
  try {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric", month: "short", day: "numeric",
      hour: "2-digit", minute: "2-digit",
    }).format(new Date(v));
  } catch {
    return v;
  }
}

function isSlaBreached(row: ComplaintRow): boolean {
  if (row.cr_slabreached) return true;
  if (row.cr_statuscode === 100000005 || row.cr_statuscode === 100000006) return false;
  if (!row.cr_sladuedate) return false;
  return new Date(row.cr_sladuedate) < new Date();
}

function empty(v: string | null | undefined): boolean {
  return !v || v.trim() === "";
}

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────
function FieldRow({
  icon, label, value,
}: {
  icon: React.ReactElement; label: string; value: string;
}) {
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

function FilterTab({
  label, active, count, onClick,
}: {
  label: string; active: boolean; count?: number; onClick: () => void;
}) {
  return (
    <Button
      size="small"
      appearance={active ? "primary" : "subtle"}
      onClick={onClick}
      aria-pressed={active}
    >
      {label}
      {count !== undefined && count > 0 && (
        <Badge
          appearance="filled"
          size="extra-small"
          color={active ? "informative" : "subtle"}
          style={{ marginLeft: "4px" }}
        >
          {count}
        </Badge>
      )}
    </Button>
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
    rows: ComplaintRow[];
    loading: boolean;
    error: string | null;
  }>({ rows: [], loading: true, error: null });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showNewPanel, setShowNewPanel] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // ── New complaint form state ─────────────────
  const [newForm, setNewForm] = useState({
    cr_title: "",
    cr_customername: "",
    cr_customeremail: "",
    cr_customerphone: "",
    cr_issuedescription: "",
    cr_category: 100000006,
    cr_prioritycode: 100000002,
    cr_statuscode: 100000001,
    cr_sladuedate: "",
  });
  const [formSaving, setFormSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // ── Single batched fetch ─────────────────────
  useEffect(() => {
    if (!dataApi) return;
    (async () => {
      try {
        const result = await dataApi.queryTable("cr_complaint", {
          select: [
            "cr_complaintid",
            "cr_title",
            "cr_customername",
            "cr_customeremail",
            "cr_customerphone",
            "cr_issuedescription",
            "cr_escalationreason",
            "cr_resolutionnotes",
            "cr_prioritycode",
            "cr_statuscode",
            "cr_category",
            "cr_sladuedate",
            "cr_slabreached",
            "_ownerid_value",
            "createdon",
            "modifiedon",
          ],
          pageSize: 5000,
        });
        const mapped: ComplaintRow[] = (result.rows ?? []).map((e: any) => ({
          cr_complaintid: e.cr_complaintid ?? "",
          cr_title: e.cr_title ?? "",
          cr_customername: e.cr_customername ?? "",
          cr_customeremail: e.cr_customeremail ?? "",
          cr_customerphone: e.cr_customerphone ?? "",
          cr_issuedescription: e.cr_issuedescription ?? "",
          cr_escalationreason: e.cr_escalationreason ?? "",
          cr_resolutionnotes: e.cr_resolutionnotes ?? "",
          cr_prioritycode: e.cr_prioritycode ?? null,
          cr_statuscode: e.cr_statuscode ?? null,
          cr_category: e.cr_category ?? null,
          cr_sladuedate: e.cr_sladuedate ?? "",
          cr_slabreached: !!e.cr_slabreached,
          assignedAgentName:
            e["_ownerid_value@OData.Community.Display.V1.FormattedValue"] ?? "",
          ownerName:
            e["_ownerid_value@OData.Community.Display.V1.FormattedValue"] ?? "",
          createdon: e.createdon ?? "",
          modifiedon: e.modifiedon ?? "",
        }));
        setData({ rows: mapped, loading: false, error: null });
      } catch (err: any) {
        setData({ rows: [], loading: false, error: err?.message ?? "Failed to load complaints." });
      }
    })();
  }, [dataApi]);

  // ── Derived / filtered rows ─────────────────
  const filtered = rows.filter((r) => {
    const statusMatch =
      statusFilter === "all" || r.cr_statuscode === STATUS_FILTER_MAP[statusFilter];
    if (!statusMatch) return false;
    if (!search.trim()) return true;
    const s = search.toLowerCase();
    return (
      r.cr_title.toLowerCase().includes(s) ||
      r.cr_customername.toLowerCase().includes(s) ||
      r.cr_customeremail.toLowerCase().includes(s)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const selectedComplaint = rows.find((r) => r.cr_complaintid === selectedId) ?? null;

  // Tab counts
  const tabCounts: Record<StatusFilter, number> = {
    all: rows.length,
    new: rows.filter((r) => r.cr_statuscode === 100000001).length,
    inprogress: rows.filter((r) => r.cr_statuscode === 100000002).length,
    pending: rows.filter((r) => r.cr_statuscode === 100000003).length,
    escalated: rows.filter((r) => r.cr_statuscode === 100000004).length,
    resolved: rows.filter((r) => r.cr_statuscode === 100000005).length,
    closed: rows.filter((r) => r.cr_statuscode === 100000006).length,
  };

  // ── Event handlers ─────────────────────────
  const handleSearch = useCallback((_: unknown, d: { value: string }) => {
    setSearch(d.value);
    setCurrentPage(1);
  }, []);

  const handleStatusFilter = useCallback((f: StatusFilter) => {
    setStatusFilter(f);
    setCurrentPage(1);
    setSelectedId(null);
  }, []);

  const handleRowClick = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const handleOpenRecord = useCallback((complaint: ComplaintRow) => {
    Xrm.Navigation.openForm({
      entityName: "cr_complaint",
      entityId: complaint.cr_complaintid,
    });
  }, []);

  const handleNewFormChange = useCallback((field: string, value: string | number) => {
    setNewForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSaveNew = useCallback(async () => {
    if (!newForm.cr_title.trim()) { setFormError("Title is required."); return; }
    if (!newForm.cr_customername.trim()) { setFormError("Customer Name is required."); return; }
    setFormSaving(true);
    setFormError(null);
    try {
      const payload: Record<string, unknown> = {
        cr_title: newForm.cr_title.trim(),
        cr_customername: newForm.cr_customername.trim(),
        cr_customeremail: newForm.cr_customeremail.trim() || undefined,
        cr_customerphone: newForm.cr_customerphone.trim() || undefined,
        cr_issuedescription: newForm.cr_issuedescription.trim() || undefined,
        cr_category: newForm.cr_category,
        cr_prioritycode: newForm.cr_prioritycode,
        cr_statuscode: newForm.cr_statuscode,
      };
      if (newForm.cr_sladuedate) payload.cr_sladuedate = new Date(newForm.cr_sladuedate).toISOString();
      await (dataApi as any).createRow("cr_complaint", payload);
      // Reset form and close panel
      setNewForm({ cr_title: "", cr_customername: "", cr_customeremail: "", cr_customerphone: "", cr_issuedescription: "", cr_category: 100000006, cr_prioritycode: 100000002, cr_statuscode: 100000001, cr_sladuedate: "" });
      setShowNewPanel(false);
      setSuccessMsg(`Complaint "${payload.cr_title}" created successfully.`);
      setTimeout(() => setSuccessMsg(null), 4000);
      // Refresh list
      const result = await dataApi.queryTable("cr_complaint", {
        select: ["cr_complaintid","cr_title","cr_customername","cr_customeremail","cr_customerphone","cr_issuedescription","cr_escalationreason","cr_resolutionnotes","cr_prioritycode","cr_statuscode","cr_category","cr_sladuedate","cr_slabreached","_ownerid_value","createdon","modifiedon"],
        pageSize: 5000,
      });
      const mapped: ComplaintRow[] = (result.rows ?? []).map((e: any) => ({
        cr_complaintid: e.cr_complaintid ?? "", cr_title: e.cr_title ?? "", cr_customername: e.cr_customername ?? "", cr_customeremail: e.cr_customeremail ?? "", cr_customerphone: e.cr_customerphone ?? "", cr_issuedescription: e.cr_issuedescription ?? "", cr_escalationreason: e.cr_escalationreason ?? "", cr_resolutionnotes: e.cr_resolutionnotes ?? "", cr_prioritycode: e.cr_prioritycode ?? null, cr_statuscode: e.cr_statuscode ?? null, cr_category: e.cr_category ?? null, cr_sladuedate: e.cr_sladuedate ?? "", cr_slabreached: !!e.cr_slabreached,
        assignedAgentName: e["_ownerid_value@OData.Community.Display.V1.FormattedValue"] ?? "",
        ownerName: e["_ownerid_value@OData.Community.Display.V1.FormattedValue"] ?? "",
        createdon: e.createdon ?? "", modifiedon: e.modifiedon ?? "",
      }));
      setData({ rows: mapped, loading: false, error: null });
    } catch (err: any) {
      setFormError(err?.message ?? "Failed to save complaint.");
    } finally {
      setFormSaving(false);
    }
  }, [dataApi, newForm]);

  // ── Column definitions ──────────────────────
  const columns: TableColumnDefinition<ComplaintRow>[] = [
    createTableColumn<ComplaintRow>({
      columnId: "cr_title",
      compare: (a, b) => a.cr_title.localeCompare(b.cr_title),
      renderHeaderCell: () => "Title",
      renderCell: (item) => (
        <TableCellLayout>
          <Text size={200} weight={isSlaBreached(item) ? "semibold" : "regular"}>
            {item.cr_title || "—"}
          </Text>
        </TableCellLayout>
      ),
    }),
    createTableColumn<ComplaintRow>({
      columnId: "cr_customername",
      compare: (a, b) => a.cr_customername.localeCompare(b.cr_customername),
      renderHeaderCell: () => "Customer",
      renderCell: (item) => <TableCellLayout>{item.cr_customername || "—"}</TableCellLayout>,
    }),
    createTableColumn<ComplaintRow>({
      columnId: "cr_category",
      compare: (a, b) =>
        (CATEGORY_LABELS[a.cr_category ?? 0] ?? "").localeCompare(
          CATEGORY_LABELS[b.cr_category ?? 0] ?? ""
        ),
      renderHeaderCell: () => "Category",
      renderCell: (item) => (
        <TableCellLayout>{item.cr_category ? (CATEGORY_LABELS[item.cr_category] ?? "—") : "—"}</TableCellLayout>
      ),
    }),
    createTableColumn<ComplaintRow>({
      columnId: "cr_prioritycode",
      compare: (a, b) => (a.cr_prioritycode ?? 0) - (b.cr_prioritycode ?? 0),
      renderHeaderCell: () => "Priority",
      renderCell: (item) => (
        <TableCellLayout>
          {item.cr_prioritycode ? (
            <Badge
              appearance="tint"
              color={PRIORITY_COLORS[item.cr_prioritycode] ?? "subtle"}
              size="small"
            >
              {PRIORITY_LABELS[item.cr_prioritycode] ?? "—"}
            </Badge>
          ) : "—"}
        </TableCellLayout>
      ),
    }),
    createTableColumn<ComplaintRow>({
      columnId: "cr_statuscode",
      compare: (a, b) => (a.cr_statuscode ?? 0) - (b.cr_statuscode ?? 0),
      renderHeaderCell: () => "Status",
      renderCell: (item) => (
        <TableCellLayout>
          {item.cr_statuscode ? (
            <Badge
              appearance="tint"
              color={STATUS_COLORS[item.cr_statuscode] ?? "subtle"}
              size="small"
            >
              {STATUS_LABELS[item.cr_statuscode] ?? "—"}
            </Badge>
          ) : "—"}
        </TableCellLayout>
      ),
    }),
    createTableColumn<ComplaintRow>({
      columnId: "cr_sladuedate",
      compare: (a, b) => (a.cr_sladuedate ?? "").localeCompare(b.cr_sladuedate ?? ""),
      renderHeaderCell: () => "SLA Due",
      renderCell: (item) => {
        const breached = isSlaBreached(item);
        return (
          <TableCellLayout>
            <span className={breached ? styles.slaDueCellBreached : styles.slaDueCellOk}>
              {breached && <WarningRegular aria-label="SLA breached" fontSize={14} />}
              {formatDateTime(item.cr_sladuedate)}
            </span>
          </TableCellLayout>
        );
      },
    }),
    createTableColumn<ComplaintRow>({
      columnId: "assignedAgent",
      compare: (a, b) => a.assignedAgentName.localeCompare(b.assignedAgentName),
      renderHeaderCell: () => "Assigned Agent",
      renderCell: (item) => <TableCellLayout>{item.assignedAgentName || "Unassigned"}</TableCellLayout>,
    }),
    createTableColumn<ComplaintRow>({
      columnId: "createdon",
      compare: (a, b) => (a.createdon ?? "").localeCompare(b.createdon ?? ""),
      renderHeaderCell: () => "Created",
      renderCell: (item) => <TableCellLayout>{formatDate(item.createdon)}</TableCellLayout>,
    }),
  ];

  const columnSizingOptions: TableColumnSizingOptions = {
    cr_title: { defaultWidth: 220, minWidth: 140 },
    cr_customername: { defaultWidth: 160, minWidth: 100 },
    cr_category: { defaultWidth: 140, minWidth: 100 },
    cr_prioritycode: { defaultWidth: 100, minWidth: 80 },
    cr_statuscode: { defaultWidth: 130, minWidth: 90 },
    cr_sladuedate: { defaultWidth: 170, minWidth: 120 },
    assignedAgent: { defaultWidth: 160, minWidth: 100 },
    createdon: { defaultWidth: 120, minWidth: 90 },
  };

  // ── Render ──────────────────────────────────
  return (
    <div ref={containerRef} className={styles.root}>
      {/* Header */}
      <div className={styles.header} role="banner">
        <div className={styles.titleRow}>
          <DocumentRegular fontSize={20} />
          <Text size={500} weight="semibold">Customer Complaints</Text>
          {!loading && (
            <Badge appearance="tint" color="informative" size="small">
              {filtered.length.toLocaleString()} record{filtered.length !== 1 ? "s" : ""}
            </Badge>
          )}
        </div>
        <Input
          className={styles.searchInput}
          placeholder="Search by title, customer, or email…"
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
          aria-label="Search complaints"
        />
        <Button
          appearance="primary"
          icon={<AddRegular />}
          onClick={() => { setShowNewPanel(true); setSelectedId(null); }}
          aria-label="New complaint"
        >
          New Complaint
        </Button>
      </div>

      {/* Filter Bar */}
      <div className={styles.filterBar} role="toolbar" aria-label="Filter by status">
        <Text size={200} className={styles.filterLabel}>Status:</Text>
        {(
          [
            { key: "all", label: "All" },
            { key: "new", label: "New" },
            { key: "inprogress", label: "In Progress" },
            { key: "pending", label: "Pending" },
            { key: "escalated", label: "Escalated" },
            { key: "resolved", label: "Resolved" },
            { key: "closed", label: "Closed" },
          ] as { key: StatusFilter; label: string }[]
        ).map(({ key, label }) => (
          <FilterTab
            key={key}
            label={label}
            active={statusFilter === key}
            count={key !== "all" ? tabCounts[key] : undefined}
            onClick={() => handleStatusFilter(key)}
          />
        ))}
      </div>

      {/* Error banner */}
      {error && (
        <div className={styles.errorBanner} role="alert">
          <Text size={200}>{error}</Text>
        </div>
      )}
      {successMsg && (
        <div className={styles.successBanner} role="status">
          <Text size={200}>{successMsg}</Text>
        </div>
      )}

      {/* Body */}
      <div className={styles.pageLayout}>
        {/* Grid area */}
        <div className={styles.mainArea}>
          {loading ? (
            <div className={styles.emptyState}>
              <Spinner label="Loading complaints…" />
            </div>
          ) : filtered.length === 0 ? (
            <div className={styles.emptyState} role="status">
              <DocumentRegular fontSize={36} />
              <Text size={400} weight="semibold">No complaints found</Text>
              {search && <Text size={200}>Try adjusting your search or filter.</Text>}
            </div>
          ) : (
            <div className={styles.gridWrapper}>
              <DataGrid
                items={pageRows}
                columns={columns}
                sortable
                getRowId={(item) => item.cr_complaintid}
                focusMode="composite"
                resizableColumns
                columnSizingOptions={columnSizingOptions}
                aria-label="Customer complaints data grid"
                aria-rowcount={filtered.length}
              >
                <DataGridHeader>
                  <DataGridRow>
                    {({ renderHeaderCell }) => (
                      <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                    )}
                  </DataGridRow>
                </DataGridHeader>
                <DataGridBody<ComplaintRow>>
                  {({ item, rowId }) => (
                    <DataGridRow<ComplaintRow>
                      key={rowId}
                      className={
                        item.cr_complaintid === selectedId
                          ? styles.selectedRow
                          : styles.clickableRow
                      }
                      aria-selected={item.cr_complaintid === selectedId}
                      onClick={() => handleRowClick(item.cr_complaintid)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleRowClick(item.cr_complaintid);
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
                {Math.min(safePage * PAGE_SIZE, filtered.length).toLocaleString()} of{" "}
                {filtered.length.toLocaleString()}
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
                <Text size={200}>Page {safePage} of {totalPages}</Text>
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

        {/* New Complaint Panel */}
        {showNewPanel && (
          <aside className={styles.newPanel} aria-label="New complaint form">
            <div className={styles.newPanelHeader}>
              <Text size={300} weight="semibold">New Complaint</Text>
              <Button appearance="subtle" size="small" icon={<DismissRegular />} aria-label="Close" onClick={() => { setShowNewPanel(false); setFormError(null); }} />
            </div>
            <div className={styles.newPanelBody}>
              {formError && (
                <div className={styles.errorBanner} role="alert" style={{ margin: 0 }}>
                  <Text size={200}>{formError}</Text>
                </div>
              )}
              <Field label="Title *" required>
                <Input value={newForm.cr_title} onChange={(_, d) => handleNewFormChange("cr_title", d.value)} placeholder="Short description of the issue" />
              </Field>
              <Field label="Customer Name *" required>
                <Input value={newForm.cr_customername} onChange={(_, d) => handleNewFormChange("cr_customername", d.value)} placeholder="Full name" contentBefore={<PersonRegular fontSize={14} />} />
              </Field>
              <Field label="Customer Email">
                <Input type="email" value={newForm.cr_customeremail} onChange={(_, d) => handleNewFormChange("cr_customeremail", d.value)} placeholder="email@example.com" contentBefore={<MailRegular fontSize={14} />} />
              </Field>
              <Field label="Customer Phone">
                <Input type="tel" value={newForm.cr_customerphone} onChange={(_, d) => handleNewFormChange("cr_customerphone", d.value)} placeholder="+1 555 000 0000" contentBefore={<PhoneRegular fontSize={14} />} />
              </Field>
              <Field label="Category">
                <Select value={String(newForm.cr_category)} onChange={(_, d) => handleNewFormChange("cr_category", Number(d.value))}>
                  <option value="100000001">Billing</option>
                  <option value="100000002">Technical Support</option>
                  <option value="100000003">Product Quality</option>
                  <option value="100000004">Delivery</option>
                  <option value="100000005">Customer Service</option>
                  <option value="100000006">Other</option>
                </Select>
              </Field>
              <Field label="Priority">
                <Select value={String(newForm.cr_prioritycode)} onChange={(_, d) => handleNewFormChange("cr_prioritycode", Number(d.value))}>
                  <option value="100000001">Low</option>
                  <option value="100000002">Medium</option>
                  <option value="100000003">High</option>
                  <option value="100000004">Critical</option>
                </Select>
              </Field>
              <Field label="Status">
                <Select value={String(newForm.cr_statuscode)} onChange={(_, d) => handleNewFormChange("cr_statuscode", Number(d.value))}>
                  <option value="100000001">New</option>
                  <option value="100000002">In Progress</option>
                  <option value="100000003">Pending Customer</option>
                  <option value="100000004">Escalated</option>
                  <option value="100000005">Resolved</option>
                  <option value="100000006">Closed</option>
                </Select>
              </Field>
              <Field label="SLA Due Date">
                <Input type="datetime-local" value={newForm.cr_sladuedate} onChange={(_, d) => handleNewFormChange("cr_sladuedate", d.value)} contentBefore={<ClockRegular fontSize={14} />} />
              </Field>
              <Field label="Issue Description">
                <Textarea value={newForm.cr_issuedescription} onChange={(_, d) => handleNewFormChange("cr_issuedescription", d.value)} placeholder="Describe the issue in detail…" resize="vertical" rows={4} />
              </Field>
            </div>
            <div className={styles.newPanelFooter}>
              <Button appearance="primary" onClick={handleSaveNew} disabled={formSaving}>
                {formSaving ? <Spinner size="extra-tiny" /> : "Save Complaint"}
              </Button>
              <Button appearance="subtle" onClick={() => { setShowNewPanel(false); setFormError(null); }} disabled={formSaving}>Cancel</Button>
            </div>
          </aside>
        )}

        {/* Side Panel */}
        {selectedComplaint && !showNewPanel && (
          <aside className={styles.sidePanel} aria-label="Complaint details">
            {/* Panel header */}
            <div className={styles.sidePanelHeader}>
              <Text size={300} weight="semibold" truncate block style={{ flex: 1, minWidth: 0 }}>
                {selectedComplaint.cr_title || "Complaint Details"}
              </Text>
              <Button
                appearance="subtle"
                size="small"
                icon={<DismissRegular />}
                aria-label="Close details panel"
                onClick={() => setSelectedId(null)}
              />
            </div>

            {/* Panel body */}
            <div className={styles.sidePanelBody}>
              {/* Status badges */}
              <div className={styles.badgeRow}>
                {selectedComplaint.cr_prioritycode && (
                  <Badge
                    appearance="tint"
                    color={PRIORITY_COLORS[selectedComplaint.cr_prioritycode] ?? "subtle"}
                  >
                    {PRIORITY_LABELS[selectedComplaint.cr_prioritycode] ?? "—"} Priority
                  </Badge>
                )}
                {selectedComplaint.cr_statuscode && (
                  <Badge
                    appearance="tint"
                    color={STATUS_COLORS[selectedComplaint.cr_statuscode] ?? "subtle"}
                  >
                    {STATUS_LABELS[selectedComplaint.cr_statuscode] ?? "—"}
                  </Badge>
                )}
                {isSlaBreached(selectedComplaint) && (
                  <Badge appearance="filled" color="danger">
                    SLA Breached
                  </Badge>
                )}
              </div>

              <Divider style={{ margin: `${tokens.spacingVerticalS} 0` }} />

              {/* Customer section */}
              <div className={styles.section}>
                <Text size={100} weight="semibold" className={styles.sectionTitle}>Customer</Text>
                <FieldRow icon={<PersonRegular fontSize={12} />} label="Name" value={selectedComplaint.cr_customername} />
                <FieldRow icon={<MailRegular fontSize={12} />} label="Email" value={selectedComplaint.cr_customeremail} />
                <FieldRow icon={<PhoneRegular fontSize={12} />} label="Phone" value={selectedComplaint.cr_customerphone} />
              </div>

              <Divider style={{ margin: `${tokens.spacingVerticalS} 0` }} />

              {/* Issue section */}
              <div className={styles.section}>
                <Text size={100} weight="semibold" className={styles.sectionTitle}>Issue</Text>
                <FieldRow icon={<TagRegular fontSize={12} />} label="Category" value={CATEGORY_LABELS[selectedComplaint.cr_category ?? 0] ?? "—"} />
                <div className={styles.fieldGroup}>
                  <Text size={100} className={styles.fieldLabel}>
                    <DocumentRegular fontSize={12} /> Description
                  </Text>
                  {empty(selectedComplaint.cr_issuedescription) ? (
                    <Text size={200} className={styles.fieldValue}>—</Text>
                  ) : (
                    <Text size={200} className={styles.descriptionBox}>
                      {selectedComplaint.cr_issuedescription}
                    </Text>
                  )}
                </div>
              </div>

              <Divider style={{ margin: `${tokens.spacingVerticalS} 0` }} />

              {/* SLA & Tracking section */}
              <div className={styles.section}>
                <Text size={100} weight="semibold" className={styles.sectionTitle}>SLA & Tracking</Text>
                <FieldRow icon={<ClockRegular fontSize={12} />} label="SLA Due Date" value={formatDateTime(selectedComplaint.cr_sladuedate)} />
                {isSlaBreached(selectedComplaint) && (
                  <div className={styles.slaBreachedBox}>
                    <WarningRegular fontSize={14} color={tokens.colorStatusDangerForeground1} aria-hidden="true" />
                    <Text size={200} style={{ color: tokens.colorStatusDangerForeground1 }}>
                      SLA deadline has been breached
                    </Text>
                  </div>
                )}
                {selectedComplaint.cr_statuscode === 100000004 && !empty(selectedComplaint.cr_escalationreason) && (
                  <FieldRow icon={<FlagRegular fontSize={12} />} label="Escalation Reason" value={selectedComplaint.cr_escalationreason} />
                )}
                {selectedComplaint.cr_statuscode === 100000005 && !empty(selectedComplaint.cr_resolutionnotes) && (
                  <FieldRow icon={<CheckmarkCircleRegular fontSize={12} />} label="Resolution Notes" value={selectedComplaint.cr_resolutionnotes} />
                )}
              </div>

              <Divider style={{ margin: `${tokens.spacingVerticalS} 0` }} />

              {/* Assignment section */}
              <div className={styles.section}>
                <Text size={100} weight="semibold" className={styles.sectionTitle}>Assignment</Text>
                <FieldRow icon={<PersonRegular fontSize={12} />} label="Assigned Agent" value={selectedComplaint.assignedAgentName || "Unassigned"} />
                <FieldRow icon={<PeopleRegular fontSize={12} />} label="Owner" value={selectedComplaint.ownerName} />
                <FieldRow icon={<CalendarRegular fontSize={12} />} label="Created" value={formatDateTime(selectedComplaint.createdon)} />
                <FieldRow icon={<CalendarRegular fontSize={12} />} label="Last Modified" value={formatDateTime(selectedComplaint.modifiedon)} />
              </div>
            </div>

            {/* Panel actions */}
            <div className={styles.sidePanelActions}>
              <Button
                appearance="primary"
                size="small"
                icon={<OpenRegular />}
                onClick={() => handleOpenRecord(selectedComplaint)}
                aria-label={`Open record for ${selectedComplaint.cr_title}`}
              >
                Open Record
              </Button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

export default GeneratedComponent;
