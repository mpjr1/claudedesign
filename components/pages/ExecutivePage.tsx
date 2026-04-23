"use client";

import { Icon, I } from "@/components/ui/Icon";
import type { PageProps } from "@/lib/types";

const Ic = ({ d, size = 14, sw = 1.75, style = {} }: { d: string | string[]; size?: number; sw?: number; style?: React.CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

interface KpiCardProps {
  label: string; value: string; sub: string;
  trend?: string; trendDir?: "up" | "down";
  accentColor?: string; warn?: boolean; note?: string;
}

const KpiCard = ({ label, value, sub, trend, trendDir, accentColor = "#2563eb", warn = false, note }: KpiCardProps) => (
  <div style={{ background: "#fff", borderRadius: 10, padding: "20px 22px", border: `1px solid ${warn ? "#fecaca" : "#e8ecf0"}`, boxShadow: warn ? "0 0 0 2px #fef2f2" : "0 1px 3px rgba(0,0,0,0.04)", display: "flex", flexDirection: "column", gap: 4 }}>
    <div style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</div>
    <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginTop: 4 }}>
      <span style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.04em", color: warn ? "#b91c1c" : "#0f172a", lineHeight: 1 }}>{value}</span>
      {trend && (
        <span style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 12, fontWeight: 600, marginBottom: 4, color: trendDir === "up" ? "#16a34a" : "#b91c1c" }}>
          <Ic d={trendDir === "up" ? I.trendUp as string : I.trendDown as string} size={12} sw={2.5} />
          {trend}
        </span>
      )}
    </div>
    <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{sub}</div>
    {note && <div style={{ fontSize: 11, color: warn ? "#ef4444" : "#2563eb", fontWeight: 600, marginTop: 6 }}>{note}</div>}
    <div style={{ height: 2, background: warn ? "#ef4444" : accentColor, borderRadius: 2, width: "28%", marginTop: 10, opacity: 0.6 }} />
  </div>
);

const ExceptionItem = ({ severity, title, desc, action, actionVariant = "primary" }: { severity: string; title: string; desc: string; action: string; actionVariant?: string }) => {
  const sevColors: Record<string, { bg: string; bd: string; dot: string; text: string }> = {
    high:   { bg: "#fef2f2", bd: "#fecaca", dot: "#ef4444", text: "#b91c1c" },
    medium: { bg: "#fff7ed", bd: "#fed7aa", dot: "#f59e0b", text: "#92400e" },
    low:    { bg: "#eff6ff", bd: "#bfdbfe", dot: "#3b82f6", text: "#1d4ed8" },
  };
  const sc = sevColors[severity] || sevColors.low;
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 0", borderBottom: "1px solid #f8fafc" }}>
      <div style={{ width: 8, height: 8, borderRadius: "50%", background: sc.dot, flexShrink: 0, marginTop: 5 }} />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{title}</span>
          <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", padding: "1px 6px", borderRadius: 20, background: sc.bg, color: sc.text, border: `1px solid ${sc.bd}` }}>{severity}</span>
        </div>
        <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.5 }}>{desc}</div>
      </div>
      <button style={{ flexShrink: 0, padding: "5px 14px", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap", background: actionVariant === "primary" ? "#0f172a" : "#f1f5f9", color: actionVariant === "primary" ? "#fff" : "#374151", border: actionVariant === "primary" ? "none" : "1px solid #e2e8f0" }}>
        {action}
      </button>
    </div>
  );
};

const Sparkline = ({ data, color = "#3b82f6" }: { data: number[]; color?: string }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 32 }}>
    {data.map((v, i) => (
      <div key={i} style={{ flex: 1, background: i === data.length - 1 ? color : `${color}50`, borderRadius: 2, height: `${v}%`, minHeight: 2 }} />
    ))}
  </div>
);

export const ExecutivePage = ({ orgState, isMobile }: PageProps) => {
  const isBlocked = orgState === "billing-blocked";

  return (
    <div style={{ padding: isMobile ? "16px 16px 80px" : "20px 24px 40px" }}>
      {isBlocked && (
        <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 10, padding: "12px 18px", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
          <Ic d={I.alert as string[]} size={16} style={{ color: "#c2410c", flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#7c2d12" }}>Submissions paused — billing past due.&nbsp;</span>
            <span style={{ fontSize: 12, color: "#9a3412" }}>Existing manifests are read-only until resolved.</span>
          </div>
          <button style={{ background: "#ea580c", color: "#fff", border: "none", borderRadius: 7, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", flexShrink: 0 }}>Update billing</button>
        </div>
      )}

      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "#94a3b8", marginBottom: 12 }}>Performance summary · last 7 days</div>

      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
        <KpiCard label="Manifests Submitted" value="143" trend="12%" trendDir="up" sub="vs 128 prior week" accentColor="#2563eb" />
        <KpiCard label="Pending Submission" value="27" trend="3" trendDir="down" sub="9 require owner action" accentColor="#f59e0b" />
        <KpiCard label="Compliance Score" value="94%" sub="3 active rule violations" accentColor="#10b981" />
        <KpiCard label="SLA Breaches (queue)" value="3" sub="Due today — needs review" warn note="Escalation risk" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.2fr 0.8fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "18px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>Needs attention</div>
            <span style={{ fontSize: 11, color: "#94a3b8" }}>3 items</span>
          </div>
          <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 14 }}>Action-requiring exceptions across manifests, compliance, and billing</div>
          <ExceptionItem severity="high"   title="MNF-2041 — Submit error" desc="April bulk import failed ACE validation. 14 line items flagged. Submission blocked pending correction." action="View manifest" />
          <ExceptionItem severity="high"   title="3 queue items past SLA" desc="Action queue items assigned to compliance team have not been resolved within the defined SLA window." action="Open queue" />
          <ExceptionItem severity="medium" title="Compliance rule violation" desc="Rule CR-019 (HS code completeness) is failing across 6 manifests in ready state." action="Review rule" actionVariant="secondary" />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "18px 20px", flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 2 }}>Submission volume</div>
            <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 14 }}>Daily submissions, last 14 days</div>
            <Sparkline data={[40,55,60,45,70,80,60,75,65,88,72,90,85,100]} color="#2563eb" />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
              <span style={{ fontSize: 10, color: "#cbd5e1" }}>Apr 7</span>
              <span style={{ fontSize: 10, color: "#cbd5e1" }}>Apr 20</span>
            </div>
          </div>
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "18px 20px" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>Risk distribution</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {([["High risk","4","#ef4444",12],["Medium risk","11","#f59e0b",34],["Low risk","28","#10b981",84]] as [string,string,string,number][]).map(([label,count,color,pct]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 11, color: "#64748b", width: 80, flexShrink: 0 }}>{label}</span>
                  <div style={{ flex: 1, background: "#f1f5f9", borderRadius: 4, height: 6, overflow: "hidden" }}>
                    <div style={{ width: `${pct}%`, background: color, height: "100%", borderRadius: 4 }} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#0f172a", width: 20, textAlign: "right" }}>{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "18px 20px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 14 }}>Compliance health by rule category</div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)", gap: 12 }}>
          {[
            { label: "HS Code Completeness", score: 88, issues: 2 },
            { label: "Consignee Data",        score: 97, issues: 0 },
            { label: "Shipment Routing",      score: 92, issues: 1 },
            { label: "Document Attachment",   score: 74, issues: 3 },
          ].map(c => (
            <div key={c.label} style={{ padding: "12px 14px", background: "#f8fafc", borderRadius: 8, border: "1px solid #f1f5f9" }}>
              <div style={{ fontSize: 11, fontWeight: 500, color: "#64748b", marginBottom: 8, lineHeight: 1.4 }}>{c.label}</div>
              <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em", color: c.score < 80 ? "#b91c1c" : c.score < 90 ? "#92400e" : "#0f172a" }}>{c.score}%</div>
              {c.issues > 0
                ? <div style={{ fontSize: 11, color: "#ef4444", fontWeight: 500, marginTop: 4 }}>{c.issues} open violation{c.issues > 1 ? "s" : ""}</div>
                : <div style={{ fontSize: 11, color: "#10b981", fontWeight: 500, marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}><Ic d={I.check as string} size={11} sw={2.5} />No issues</div>
              }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
