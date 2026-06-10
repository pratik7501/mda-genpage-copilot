import { useEffect, useRef, useState } from "react";
import {
  makeStyles,
  tokens,
  Text,
  Spinner,
  Badge,
  Divider,
  Button,
} from "@fluentui/react-components";
import {
  DocumentRegular,
  WarningRegular,
  CheckmarkCircleRegular,
  PersonRegular,
  CalendarRegular,
  FlagRegular,
  PeopleRegular,
  ClockRegular,
  ArrowSortDownRegular,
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
    overflow: "auto",
    backgroundColor: tokens.colorNeutralBackground2,
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalM,
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalXL}`,
    backgroundColor: tokens.colorNeutralBackground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    flexShrink: 0,
  },
  content: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalL,
    padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalXL}`,
    flex: 1,
  },
  kpiRow: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    flexWrap: "wrap",
  },
  kpiCard: {
    flex: "1 1 160px",
    minWidth: "140px",
    maxWidth: "240px",
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusLarge,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  kpiCardDanger: {
    flex: "1 1 160px",
    minWidth: "140px",
    maxWidth: "240px",
    backgroundColor: tokens.colorStatusDangerBackground1,
    borderRadius: tokens.borderRadiusLarge,
    border: `1px solid ${tokens.colorStatusDangerBorder1}`,
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  kpiCardSuccess: {
    flex: "1 1 160px",
    minWidth: "140px",
    maxWidth: "240px",
    backgroundColor: tokens.colorStatusSuccessBackground1,
    borderRadius: tokens.borderRadiusLarge,
    border: `1px solid ${tokens.colorStatusSuccessBorder1}`,
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  kpiIcon: {
    color: tokens.colorNeutralForeground3,
    marginBottom: tokens.spacingVerticalXS,
  },
  kpiValue: {
    color: tokens.colorNeutralForeground1,
    lineHeight: "1",
  },
  kpiValueDanger: {
    color: tokens.colorStatusDangerForeground1,
    lineHeight: "1",
  },
  kpiValueSuccess: {
    color: tokens.colorStatusSuccessForeground1,
    lineHeight: "1",
  },
  kpiLabel: {
    color: tokens.colorNeutralForeground3,
  },
  chartsRow: {
    display: "flex",
    gap: tokens.spacingHorizontalL,
    flexWrap: "wrap",
  },
  chartCard: {
    flex: "1 1 320px",
    minWidth: "280px",
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusLarge,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalM,
  },
  chartTitle: {
    color: tokens.colorNeutralForeground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    paddingBottom: tokens.spacingVerticalXS,
  },
  barRow: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  barLabelRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  barTrack: {
    height: "8px",
    borderRadius: tokens.borderRadiusCircular,
    backgroundColor: tokens.colorNeutralBackground4,
    overflow: "hidden",
  },
  bottomRow: {
    display: "flex",
    gap: tokens.spacingHorizontalL,
    flexWrap: "wrap",
  },
  listCard: {
    flex: "1 1 320px",
    minWidth: "280px",
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusLarge,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
  },
  listTitle: {
    color: tokens.colorNeutralForeground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    paddingBottom: tokens.spacingVerticalXS,
  },
  listItem: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    paddingBottom: tokens.spacingVerticalXS,
    borderBottom: `1px solid ${tokens.colorNeutralStroke3}`,
  },
  listItemLast: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  listItemTitle: {
    color: tokens.colorNeutralForeground1,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  listItemMeta: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    alignItems: "center",
    color: tokens.colorNeutralForeground3,
    flexWrap: "wrap",
  },
  agentRow: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    paddingBottom: tokens.spacingVerticalXS,
  },
  agentLabelRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  loadingCenter: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    gap: tokens.spacingVerticalS,
    padding: tokens.spacingVerticalXXL,
    color: tokens.colorNeutralForeground3,
  },
  errorBanner: {
    padding: tokens.spacingVerticalS,
    margin: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalXL}`,
    backgroundColor: tokens.colorStatusDangerBackground1,
    color: tokens.colorStatusDangerForeground1,
    borderRadius: tokens.borderRadiusMedium,
  },
  refreshRow: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    marginBottom: tokens.spacingVerticalXS,
  },
});

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
type ComplaintRow = {
  cr_complaintid: string;
  cr_title: string;
  cr_customername: string;
  cr_prioritycode: number | null;
  cr_statuscode: number | null;
  cr_sladuedate: string;
  cr_slabreached: boolean;
  assignedAgentName: string;
  createdon: string;
};

// ─────────────────────────────────────────────
// Label maps
// ─────────────────────────────────────────────
const PRIORITY_LABELS: Record<number, string> = {
  100000001: "Low", 100000002: "Medium", 100000003: "High", 100000004: "Critical",
};

const PRIORITY_BAR_COLORS: Record<number, string> = {
  100000001: tokens.colorBrandBackground,
  100000002: tokens.colorPaletteYellowBackground3,
  100000003: tokens.colorPaletteRedBackground2,
  100000004: tokens.colorStatusDangerForeground1,
};

const STATUS_LABELS: Record<number, string> = {
  100000001: "New", 100000002: "In Progress", 100000003: "Pending Customer", 100000004: "Escalated", 100000005: "Resolved", 100000006: "Closed",
};

const STATUS_BAR_COLORS: Record<number, string> = {
  100000001: tokens.colorBrandBackground,
  100000002: tokens.colorPaletteLightTealBackground2,
  100000003: tokens.colorPaletteYellowBackground3,
  100000004: tokens.colorPaletteRedBackground2,
  100000005: tokens.colorStatusSuccessForeground1,
  100000006: tokens.colorNeutralForeground3,
};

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

function isThisMonth(dateStr: string): boolean {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  const now = new Date();
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
}

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────
function BarChart({
  items,
  total,
  colorMap,
  labelMap,
}: {
  items: [number, number][];  // [code, count]
  total: number;
  colorMap: Record<number, string>;
  labelMap: Record<number, string>;
}) {
  const styles = useStyles();
  if (total === 0) {
    return <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>No data</Text>;
  }
  return (
    <>
      {items.map(([code, count]) => {
        const pct = total > 0 ? Math.round((count / total) * 100) : 0;
        const color = colorMap[code] ?? tokens.colorBrandBackground;
        return (
          <div key={code} className={styles.barRow} aria-label={`${labelMap[code] ?? code}: ${count}`}>
            <div className={styles.barLabelRow}>
              <Text size={200}>{labelMap[code] ?? `Code ${code}`}</Text>
              <Text size={200} weight="semibold">{count} <Text size={100} style={{ color: tokens.colorNeutralForeground3 }}>({pct}%)</Text></Text>
            </div>
            <div className={styles.barTrack} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
              <div
                style={{
                  width: `${pct}%`,
                  height: "100%",
                  backgroundColor: color,
                  borderRadius: tokens.borderRadiusCircular,
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          </div>
        );
      })}
    </>
  );
}

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────
const GeneratedComponent = (props: GeneratedComponentProps) => {
  const { dataApi } = props;
  const styles = useStyles();
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadKey, setLoadKey] = useState(0);

  const [{ rows, loading, error, lastRefresh }, setData] = useState<{
    rows: ComplaintRow[];
    loading: boolean;
    error: string | null;
    lastRefresh: Date | null;
  }>({ rows: [], loading: true, error: null, lastRefresh: null });

  // ── Single batched fetch ─────────────────────
  useEffect(() => {
    if (!dataApi) return;
    setData((prev) => ({ ...prev, loading: true, error: null }));
    (async () => {
      try {
        const result = await dataApi.queryTable("cr_complaint", {
          select: [
            "cr_complaintid",
            "cr_title",
            "cr_customername",
            "cr_prioritycode",
            "cr_statuscode",
            "cr_sladuedate",
            "cr_slabreached",
            "_ownerid_value",
            "createdon",
          ],
          pageSize: 5000,
        });
        const mapped: ComplaintRow[] = (result.rows ?? []).map((e: any) => ({
          cr_complaintid: e.cr_complaintid ?? "",
          cr_title: e.cr_title ?? "",
          cr_customername: e.cr_customername ?? "",
          cr_prioritycode: e.cr_prioritycode ?? null,
          cr_statuscode: e.cr_statuscode ?? null,
          cr_sladuedate: e.cr_sladuedate ?? "",
          cr_slabreached: !!e.cr_slabreached,
          assignedAgentName:
            e["_ownerid_value@OData.Community.Display.V1.FormattedValue"] ?? "",
          createdon: e.createdon ?? "",
        }));
        setData({ rows: mapped, loading: false, error: null, lastRefresh: new Date() });
      } catch (err: any) {
        setData({ rows: [], loading: false, error: err?.message ?? "Failed to load data.", lastRefresh: null });
      }
    })();
  }, [dataApi, loadKey]);

  // ── Computed stats ──────────────────────────
  const total = rows.length;
  const openRows = rows.filter((r) => r.cr_statuscode !== null && r.cr_statuscode !== 100000005 && r.cr_statuscode !== 100000006);
  const openCount = openRows.length;
  const criticalCount = rows.filter((r) => r.cr_prioritycode === 100000004).length;
  const slaBreachedCount = rows.filter((r) => isSlaBreached(r)).length;
  const resolvedThisMonth = rows.filter((r) => r.cr_statuscode === 100000005 && isThisMonth(r.createdon)).length;

  // Status distribution
  const statusCounts: [number, number][] = [100000001, 100000002, 100000003, 100000004, 100000005, 100000006].map((code) => [
    code,
    rows.filter((r) => r.cr_statuscode === code).length,
  ]);

  // Priority distribution
  const priorityCounts: [number, number][] = [100000004, 100000003, 100000002, 100000001].map((code) => [
    code,
    rows.filter((r) => r.cr_prioritycode === code).length,
  ]);

  // Recent escalations (latest 5 escalated, sorted by createdon desc)
  const recentEscalations = rows
    .filter((r) => r.cr_statuscode === 100000004)
    .sort((a, b) => (b.createdon ?? "").localeCompare(a.createdon ?? ""))
    .slice(0, 5);

  // Agent workload: top 5 agents by open complaint count
  const agentMap: Record<string, { name: string; count: number }> = {};
  openRows.forEach((r) => {
    const key = r.assignedAgentName || "Unassigned";
    if (!agentMap[key]) agentMap[key] = { name: key, count: 0 };
    agentMap[key].count++;
  });
  const topAgents = Object.values(agentMap)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  const maxAgentCount = topAgents.length > 0 ? topAgents[0].count : 1;

  // ── Render ──────────────────────────────────
  return (
    <div ref={containerRef} className={styles.root}>
      {/* Header */}
      <div className={styles.header} role="banner">
        <DocumentRegular fontSize={20} />
        <Text size={500} weight="semibold">Complaint Dashboard</Text>
        {!loading && lastRefresh && (
          <Text size={100} style={{ color: tokens.colorNeutralForeground3 }}>
            Updated {formatDateTime(lastRefresh.toISOString())}
          </Text>
        )}
        <div style={{ marginLeft: "auto" }}>
          <Button
            size="small"
            appearance="subtle"
            onClick={() => setLoadKey((k) => k + 1)}
            disabled={loading}
            aria-label="Refresh dashboard data"
          >
            Refresh
          </Button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className={styles.errorBanner} role="alert">
          <Text size={200}>{error}</Text>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className={styles.loadingCenter}>
          <Spinner label="Loading dashboard…" />
        </div>
      ) : (
        <div className={styles.content}>
          {/* KPI Cards */}
          <section aria-label="Key metrics">
            <div className={styles.kpiRow}>
              {/* Total */}
              <div className={styles.kpiCard}>
                <DocumentRegular fontSize={20} className={styles.kpiIcon} aria-hidden="true" />
                <Text size={700} weight="bold" className={styles.kpiValue}>{total}</Text>
                <Text size={200} className={styles.kpiLabel}>Total Complaints</Text>
              </div>

              {/* Open */}
              <div className={styles.kpiCard}>
                <FlagRegular fontSize={20} className={styles.kpiIcon} aria-hidden="true" />
                <Text size={700} weight="bold" className={styles.kpiValue}>{openCount}</Text>
                <Text size={200} className={styles.kpiLabel}>Open / Active</Text>
              </div>

              {/* Critical */}
              <div className={criticalCount > 0 ? styles.kpiCardDanger : styles.kpiCard}>
                <WarningRegular fontSize={20} className={styles.kpiIcon} aria-hidden="true" />
                <Text size={700} weight="bold" className={criticalCount > 0 ? styles.kpiValueDanger : styles.kpiValue}>
                  {criticalCount}
                </Text>
                <Text size={200} className={styles.kpiLabel}>Critical Priority</Text>
              </div>

              {/* SLA Breached */}
              <div className={slaBreachedCount > 0 ? styles.kpiCardDanger : styles.kpiCard}>
                <ClockRegular fontSize={20} className={styles.kpiIcon} aria-hidden="true" />
                <Text size={700} weight="bold" className={slaBreachedCount > 0 ? styles.kpiValueDanger : styles.kpiValue}>
                  {slaBreachedCount}
                </Text>
                <Text size={200} className={styles.kpiLabel}>SLA Breached</Text>
              </div>

              {/* Resolved This Month */}
              <div className={styles.kpiCardSuccess}>
                <CheckmarkCircleRegular fontSize={20} className={styles.kpiIcon} aria-hidden="true" />
                <Text size={700} weight="bold" className={styles.kpiValueSuccess}>{resolvedThisMonth}</Text>
                <Text size={200} className={styles.kpiLabel}>Resolved This Month</Text>
              </div>
            </div>
          </section>

          <Divider />

          {/* Charts Row */}
          <section aria-label="Distribution charts">
            <div className={styles.chartsRow}>
              {/* Status distribution */}
              <div className={styles.chartCard}>
                <Text size={300} weight="semibold" className={styles.chartTitle}>
                  Status Distribution
                </Text>
                <BarChart
                  items={statusCounts}
                  total={total}
                  colorMap={STATUS_BAR_COLORS}
                  labelMap={STATUS_LABELS}
                />
              </div>

              {/* Priority distribution */}
              <div className={styles.chartCard}>
                <Text size={300} weight="semibold" className={styles.chartTitle}>
                  Priority Distribution
                </Text>
                <BarChart
                  items={priorityCounts}
                  total={total}
                  colorMap={PRIORITY_BAR_COLORS}
                  labelMap={PRIORITY_LABELS}
                />
              </div>
            </div>
          </section>

          <Divider />

          {/* Bottom Row */}
          <section aria-label="Recent escalations and agent workload">
            <div className={styles.bottomRow}>
              {/* Recent Escalations */}
              <div className={styles.listCard}>
                <Text size={300} weight="semibold" className={styles.listTitle}>
                  Recent Escalations
                  {recentEscalations.length > 0 && (
                    <Badge appearance="tint" color="danger" size="small" style={{ marginLeft: tokens.spacingHorizontalS }}>
                      {recentEscalations.length}
                    </Badge>
                  )}
                </Text>
                {recentEscalations.length === 0 ? (
                  <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
                    No escalated complaints
                  </Text>
                ) : (
                  recentEscalations.map((r, i) => (
                    <div
                      key={r.cr_complaintid}
                      className={i < recentEscalations.length - 1 ? styles.listItem : styles.listItemLast}
                    >
                      <Text size={200} weight="semibold" className={styles.listItemTitle}>
                        {r.cr_title || "(no title)"}
                      </Text>
                      <div className={styles.listItemMeta}>
                        <PersonRegular fontSize={12} aria-hidden="true" />
                        <Text size={100}>{r.cr_customername || "—"}</Text>
                        {r.cr_sladuedate && (
                          <>
                            <ClockRegular fontSize={12} aria-hidden="true" />
                            <Text size={100} style={{ color: isSlaBreached(r) ? tokens.colorStatusDangerForeground1 : tokens.colorNeutralForeground3 }}>
                              SLA: {formatDate(r.cr_sladuedate)}
                            </Text>
                          </>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Agent Workload */}
              <div className={styles.listCard}>
                <Text size={300} weight="semibold" className={styles.listTitle}>
                  Agent Workload
                  <Text size={100} style={{ color: tokens.colorNeutralForeground3, marginLeft: tokens.spacingHorizontalS }}>
                    (open complaints)
                  </Text>
                </Text>
                {topAgents.length === 0 ? (
                  <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
                    No open complaints
                  </Text>
                ) : (
                  topAgents.map((agent) => {
                    const pct = Math.round((agent.count / maxAgentCount) * 100);
                    return (
                      <div key={agent.name} className={styles.agentRow} aria-label={`${agent.name}: ${agent.count} open complaints`}>
                        <div className={styles.agentLabelRow}>
                          <div style={{ display: "flex", alignItems: "center", gap: tokens.spacingHorizontalXS }}>
                            <PersonRegular fontSize={14} aria-hidden="true" />
                            <Text size={200}>{agent.name}</Text>
                          </div>
                          <Text size={200} weight="semibold">{agent.count}</Text>
                        </div>
                        <div className={styles.barTrack} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                          <div
                            style={{
                              width: `${pct}%`,
                              height: "100%",
                              backgroundColor: tokens.colorBrandBackground,
                              borderRadius: tokens.borderRadiusCircular,
                              transition: "width 0.4s ease",
                            }}
                          />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default GeneratedComponent;
