"use client";

import { useState } from "react";
import { Icon, I } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import type { PageProps } from "@/lib/types";

const Ic = ({ d, size = 14, sw = 1.75, style = {} }: { d: string | string[]; size?: number; sw?: number; style?: React.CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const RiskBar = ({ score }: { score: number }) => {
  const color = score >= 70 ? "#ef4444" : score >= 40 ? "#f59e0b" : "#10b981";
  const label = score >= 70 ? "High" : score >= 40 ? "Med" : "Low";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ width: 64, height: 6, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ width: `${score}%`, height: "100%", background: color, borderRadius: 4 }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, color, minWidth: 24 }}>{score}</span>
      <span style={{ fontSize: 10, color: "#94a3b8" }}>{label}</span>
    </div>
  );
};

const SlaIndicator = ({ days }: { days: number }) => {
  const color = days === 0 ? "#b91c1c" : days <= 2 ? "#c2410c" : days <= 5 ? "#92400e" : "#475569";
  const bg    = days === 0 ? "#fef2f2" : days <= 2 ? "#fff7ed" : days <= 5 ? "#fefce8" : "#f8fafc";
  return (
    <span style={{ fontSize: 11, fontWeight: 600, color, background: bg, padding: "2px 8px", borderRadius: 20, border: `1px solid ${bg}`, whiteSpace: "nowrap" }}>
      {days === 0 ? "Due today" : `${days}d left`}
    </span>
  );
};

const riskItems = [
  { id: "MNF-2041", title: "Bulk Import — April Batch",  risk: 91, violations: ["HS-complete","ACE-format"],   days: 0,  assignee: "M.Chen",  status: "Error"   },
  { id: "MNF-2036", title: "Hazmat Transfer — Seg 1",    risk: 78, violations: ["HS-complete"],                days: 1,  assignee: "T.Walsh",  status: "Error"   },
  { id: "MNF-2039", title: "Cross-border Transfer G2",   risk: 65, violations: ["consignee-addr","doc-attach"],days: 4,  assignee: "J.Doran",  status: "Blocked" },
  { id: "MNF-2031", title: "Partner Export — WeeklyRun", risk: 52, violations: ["doc-attach"],                 days: 5,  assignee: "T.Walsh",  status: "Draft"   },
  { id: "MNF-2028", title: "Inbound Rail Manifest",      risk: 44, violations: ["routing"],                    days: 8,  assignee: "M.Chen",   status: "Draft"   },
  { id: "MNF-2025", title: "Express Freight Batch 9",    risk: 38, violations: ["consignee-addr"],             days: 11, assignee: "J.Doran",  status: "Draft"   },
];

const ruleBreakdown = [
  { rule: "HS Code Completeness", code: "HS-complete",    count: 8, severity: "high"   },
  { rule: "Document Attachment",  code: "doc-attach",     count: 6, severity: "high"   },
  { rule: "Consignee Address",    code: "consignee-addr", count: 4, severity: "medium" },
  { rule: "Shipment Routing",     code: "routing",        count: 3, severity: "medium" },
  { rule: "ACE Format",           code: "ACE-format",     count: 2, severity: "low"    },
];

export const AnalyticsRiskPage = ({ isMobile }: PageProps) => {
  const [severityFilter, setSeverityFilter] = useState("All");

  const filtered = riskItems.filter(m => {
    if (severityFilter === "High")   return m.risk >= 70;
    if (severityFilter === "Medium") return m.risk >= 40 && m.risk < 70;
    if (severityFilter === "Low")    return m.risk < 40;
    return true;
  });

  return (
    <div style={{ padding: isMobile ? "16px 16px 80px" : "20px 24px 40px" }}>
      {/* Summary stats */}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(3,1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Manifests at risk", value: "43", sub: "Requiring attention", color: "#ef4444" },
          { label: "High severity",     value: "4",  sub: "Blocking submission",  color: "#ef4444" },
          { label: "SLA breach risk",   value: "3",  sub: "Due within 24 hours",  color: "#f59e0b" },
        ].map(s => (
          <div key={s.label} style={{ background: "#fff", borderRadius: 10, border: "1px solid #e8ecf0", padding: "16px 18px" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.04em", color: "#0f172a", lineHeight: 1 }}>{s.value}</div>
            <div style={{ height: 2, background: s.color, width: "30%", borderRadius: 2, marginTop: 10, opacity: 0.7 }} />
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.6fr 0.4fr", gap: 16 }}>
        {/* Main table */}
        <div>
          <div style={{ background: "#fff", borderRadius: "10px 10px 0 0", border: "1px solid #e2e8f0", borderBottom: "none", padding: "12px 16px", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>Severity:</span>
            {["All","High","Medium","Low"].map(s => (
              <button key={s} onClick={() => setSeverityFilter(s)} style={{ padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 500, border: "1px solid", cursor: "pointer", fontFamily: "inherit", background: severityFilter === s ? "#1e40af" : "transparent", borderColor: severityFilter === s ? "#1e40af" : "#e2e8f0", color: severityFilter === s ? "#fff" : "#64748b" }}>{s}</button>
            ))}
            <div style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: "#94a3b8" }}>{filtered.length} manifests</span>
          </div>

          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "0 0 10px 10px", overflow: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                  {["Manifest","Risk Score","Violations","SLA","Status",""].map(h => (
                    <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#64748b", letterSpacing: "0.05em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((m, i) => (
                  <tr key={m.id} style={{ borderBottom: i < filtered.length - 1 ? "1px solid #f8fafc" : "none", cursor: "pointer", transition: "background 0.1s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#f8fafc")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                    <td style={{ padding: "11px 14px" }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", marginBottom: 1 }}>{m.title}</div>
                      <div style={{ fontSize: 11, fontFamily: "monospace", color: "#94a3b8" }}>{m.id} · {m.assignee}</div>
                    </td>
                    <td style={{ padding: "11px 14px" }}><RiskBar score={m.risk} /></td>
                    <td style={{ padding: "11px 14px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {m.violations.map(v => (
                          <span key={v} style={{ fontSize: 10, fontFamily: "monospace", color: "#64748b", background: "#f1f5f9", padding: "1px 6px", borderRadius: 4, display: "inline-block", width: "fit-content" }}>{v}</span>
                        ))}
                      </div>
                    </td>
                    <td style={{ padding: "11px 14px" }}><SlaIndicator days={m.days} /></td>
                    <td style={{ padding: "11px 14px" }}><Badge label={m.status} variant={m.status} /></td>
                    <td style={{ padding: "11px 14px" }}>
                      <button style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 600, color: "#2563eb", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: 0, whiteSpace: "nowrap" }}>
                        Investigate <Ic d={I.chevR as string} size={11} sw={2.5} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Rule breakdown */}
        <div>
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "18px" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>Top violated rules</div>
            <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 16 }}>Across all at-risk manifests</div>
            {ruleBreakdown.map((r, i) => {
              const maxCount = 8;
              const sevColor = r.severity === "high" ? "#ef4444" : r.severity === "medium" ? "#f59e0b" : "#10b981";
              return (
                <div key={r.code} style={{ marginBottom: i < ruleBreakdown.length - 1 ? 14 : 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 12, fontWeight: 500, color: "#374151", flex: 1, marginRight: 8 }}>{r.rule}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: sevColor }}>{r.count}</span>
                  </div>
                  <div style={{ height: 5, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ width: `${(r.count / maxCount) * 100}%`, height: "100%", background: sevColor, opacity: 0.7, borderRadius: 4 }} />
                  </div>
                  <div style={{ fontSize: 10, fontFamily: "monospace", color: "#94a3b8", marginTop: 3 }}>{r.code}</div>
                </div>
              );
            })}
          </div>

          <div style={{ background: "#eff6ff", borderRadius: 10, border: "1px solid #bfdbfe", padding: "16px 18px", marginTop: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#1e40af", marginBottom: 6 }}>Insight</div>
            <div style={{ fontSize: 12, color: "#1e40af", lineHeight: 1.5 }}>HS Code Completeness is the top blocker. Fixing this rule across affected manifests would reduce high-risk count by 8.</div>
            <button style={{ marginTop: 10, fontSize: 11, fontWeight: 600, color: "#2563eb", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: 0, display: "flex", alignItems: "center", gap: 4 }}>
              View affected manifests <Ic d={I.arrowR as string} size={12} sw={2} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
