"use client";

import React, { useState } from "react";
import { Icon, I } from "@/components/ui/Icon";
import type { PageProps } from "@/lib/types";

const Ic = ({ d, size = 13, sw = 1.75, style = {} }: { d: string | string[]; size?: number; sw?: number; style?: React.CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const SEV: Record<string, { dot: string; bg: string; border: string; text: string; label: string }> = {
  critical: { dot: "#ef4444", bg: "#fef2f2", border: "#fecaca", text: "#b91c1c", label: "Critical" },
  high:     { dot: "#f97316", bg: "#fff7ed", border: "#fed7aa", text: "#c2410c", label: "High"     },
  medium:   { dot: "#f59e0b", bg: "#fefce8", border: "#fde68a", text: "#92400e", label: "Medium"   },
  low:      { dot: "#6366f1", bg: "#eef2ff", border: "#c7d2fe", text: "#4338ca", label: "Low"      },
};

const ITEM_STATUS: Record<string, { label: string; color: string; bg: string; border: string }> = {
  "requires-ack": { label: "Requires acknowledgement", color: "#92400e", bg: "#fefce8", border: "#fde68a" },
  "open":         { label: "Open",                     color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe" },
  "in-progress":  { label: "In progress",              color: "#0d9488", bg: "#f0fdfa", border: "#99f6e4" },
  "blocked":      { label: "Blocked",                  color: "#64748b", bg: "#f8fafc", border: "#e2e8f0" },
};

const items = [
  { id: "AQ-0041", severity: "critical", status: "requires-ack", title: "ACE submission error — MNF-2041", desc: "Bulk Import batch failed ACE validation. 14 line items have missing or incorrect HS codes. Submission is blocked until corrected. Acknowledgement required before corrective action can proceed.", category: "Manifest error", sla: "overdue", slaDelta: "-2h", assignee: "M. Chen", assigneeInitials: "MC", manifest: "MNF-2041", action: "requires-ack", blockedBy: null },
  { id: "AQ-0040", severity: "high",     status: "open",         title: "Compliance rule violation — CR-019", desc: "HS code completeness rule is failing across 6 manifests currently in Ready state. Rule CR-019 requires all line items to have valid 6-digit HS codes.", category: "Compliance", sla: "today", slaDelta: "3h left", assignee: "T. Walsh", assigneeInitials: "TW", manifest: null, action: "act", blockedBy: null },
  { id: "AQ-0039", severity: "high",     status: "open",         title: "Consignee address incomplete — MNF-2039", desc: "Consignee address on Cross-border Transfer G2 is missing postal code and country code.", category: "Manifest error", sla: "tomorrow", slaDelta: "18h left", assignee: null, assigneeInitials: null, manifest: "MNF-2039", action: "act", blockedBy: null },
  { id: "AQ-0038", severity: "medium",   status: "blocked",      title: "Document attachment missing — MNF-2037", desc: "Required supporting document (BOL) has not been attached to Inbound Logistics Batch 3.", category: "Document", sla: "3 days", slaDelta: "3d left", assignee: "J. Doran", assigneeInitials: "JD", manifest: "MNF-2037", action: "blocked", blockedBy: "AQ-0041" },
  { id: "AQ-0037", severity: "medium",   status: "in-progress",  title: "Routing review — Hazmat Transfer Seg 1", desc: "Shipment routing requires secondary review for hazardous material classification. Compliance team is currently investigating.", category: "Compliance", sla: "4 days", slaDelta: "4d left", assignee: "T. Walsh", assigneeInitials: "TW", manifest: "MNF-2036", action: "view", blockedBy: null },
  { id: "AQ-0036", severity: "low",      status: "open",         title: "Carrier SCAC code unrecognised — MNF-2035", desc: "Carrier SCAC code 'GRTL' on Partner Export manifest is not in the registered carrier list.", category: "Data quality", sla: "5 days", slaDelta: "5d left", assignee: null, assigneeInitials: null, manifest: "MNF-2035", action: "act", blockedBy: null },
];

const SlaTag = ({ sla, delta }: { sla: string; delta: string }) => {
  const cfg = sla === "overdue"
    ? { bg: "#fef2f2", color: "#b91c1c", border: "#fecaca", text: `Overdue ${delta}` }
    : sla === "today"
    ? { bg: "#fff7ed", color: "#c2410c", border: "#fed7aa", text: delta }
    : { bg: "#f8fafc", color: "#64748b", border: "#e2e8f0", text: delta };
  return (
    <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, whiteSpace: "nowrap", background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
      {cfg.text}
    </span>
  );
};

export const QueuePage = ({ role, orgState, assumedOrg, isMobile }: PageProps) => {
  const [activeTab, setActiveTab] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isReadOnly = role === "SUPPORT_AGENT" || (assumedOrg && role === "GLOBAL_ADMIN");
  const canAct = !isReadOnly;

  const overdue = items.filter(i => i.sla === "overdue").length;
  const mine    = items.filter(i => i.assignee === "J. Doran").length;

  const tabFilters: Record<string, (i: typeof items[0]) => boolean> = {
    all:        () => true,
    mine:       i => i.assignee === "J. Doran",
    unassigned: i => !i.assignee,
    overdue:    i => i.sla === "overdue" || i.sla === "today",
  };
  const filtered = items.filter(tabFilters[activeTab] || (() => true));

  const tabs = [
    { id: "all",        label: `All (${items.length})` },
    { id: "mine",       label: `Mine (${mine})` },
    { id: "unassigned", label: `Unassigned (${items.filter(i => !i.assignee).length})` },
    { id: "overdue",    label: `Overdue (${overdue})`, urgent: overdue > 0 },
  ];

  const ActionBtn = ({ item }: { item: typeof items[0] }) => {
    if (!canAct) return <span style={{ fontSize: 11, color: "#94a3b8", padding: "5px 10px" }}>View only</span>;
    if (item.action === "requires-ack") return <button style={{ padding: "5px 14px", background: "#fefce8", color: "#92400e", border: "1px solid #fde68a", borderRadius: 7, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>Acknowledge</button>;
    if (item.action === "blocked") return <span style={{ fontSize: 11, color: "#94a3b8", display: "flex", alignItems: "center", gap: 4, whiteSpace: "nowrap" }}><Ic d={I.lock as string[]} size={11} style={{ color: "#cbd5e1" }} />Blocked by {item.blockedBy}</span>;
    if (item.action === "view" || item.status === "in-progress") return <button style={{ padding: "5px 14px", background: "#f8fafc", color: "#374151", border: "1px solid #e2e8f0", borderRadius: 7, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>View details</button>;
    return <button style={{ padding: "5px 14px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>Take action</button>;
  };

  return (
    <div style={{ padding: isMobile ? "16px 16px 80px" : "20px 24px 40px" }}>
      {isReadOnly && (
        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 8, padding: "10px 14px", marginBottom: 16, display: "flex", gap: 8, alignItems: "center", fontSize: 12, color: "#1d4ed8" }}>
          <Ic d={I.info as string[]} size={14} style={{ flexShrink: 0 }} />
          Read-only session — acknowledgement and action buttons are disabled.
        </div>
      )}

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Open items",      value: items.filter(i => i.status !== "resolved").length, warn: false },
          { label: "Overdue",         value: overdue,                                            warn: overdue > 0, color: overdue > 0 ? "#b91c1c" : "#0f172a" },
          { label: "Requires action", value: items.filter(i => i.status === "requires-ack").length, warn: false, color: "#92400e" },
          { label: "Assigned to me",  value: mine, warn: false },
        ].map(s => (
          <div key={s.label} style={{ background: "#fff", borderRadius: 10, padding: "14px 18px", border: `1px solid ${s.warn ? "#fecaca" : "#e8ecf0"}`, boxShadow: s.warn ? "0 0 0 2px #fef2f2" : "0 1px 3px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.04em", color: (s as { color?: string }).color || "#0f172a", lineHeight: 1 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ background: "#fff", borderRadius: isMobile ? 10 : "10px 10px 0 0", border: "1px solid #e2e8f0", borderBottom: isMobile ? "1px solid #e2e8f0" : "none", padding: "12px 16px", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: isMobile ? 12 : 0 }}>
        <div style={{ display: "flex", gap: 4, overflowX: isMobile ? "auto" : "visible" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ flexShrink: 0, padding: "5px 13px", borderRadius: 20, fontSize: 12, fontWeight: 500, border: "1px solid", cursor: "pointer", fontFamily: "inherit", background: activeTab === t.id ? "#1e40af" : "transparent", borderColor: activeTab === t.id ? "#1e40af" : "#e2e8f0", color: activeTab === t.id ? "#fff" : (t as { urgent?: boolean }).urgent ? "#b91c1c" : "#64748b" }}>{t.label}</button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        {canAct && !isMobile && (
          <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 13px", border: "1px solid #e2e8f0", borderRadius: 7, fontSize: 12, color: "#64748b", background: "#f8fafc", cursor: "pointer", fontFamily: "inherit" }}>
            <Ic d={I.users as string[]} size={12} />Bulk assign
          </button>
        )}
      </div>

      {/* Mobile cards */}
      {isMobile && (
        <div>
          {filtered.map(item => {
            const sev = SEV[item.severity];
            const stat = ITEM_STATUS[item.status];
            const isExpanded = expandedId === item.id;
            return (
              <div key={item.id} style={{ background: "#fff", borderRadius: 10, border: `1px solid ${item.status === "requires-ack" ? "#fde68a" : item.severity === "critical" ? "#fecaca" : "#e8ecf0"}`, marginBottom: 10, overflow: "hidden" }}>
                <div style={{ padding: "12px 14px", cursor: "pointer" }} onClick={() => setExpandedId(isExpanded ? null : item.id)}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: sev.dot, flexShrink: 0, marginTop: 4 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", lineHeight: 1.4, marginBottom: 3 }}>{item.title}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 10, fontWeight: 600, padding: "1px 7px", borderRadius: 20, background: sev.bg, color: sev.text, border: `1px solid ${sev.border}` }}>{sev.label}</span>
                        <span style={{ fontSize: 10, fontWeight: 600, padding: "1px 7px", borderRadius: 20, background: stat.bg, color: stat.color, border: `1px solid ${stat.border}` }}>{stat.label}</span>
                      </div>
                    </div>
                    <Ic d={I.chevR as string} size={14} style={{ color: "#94a3b8", flexShrink: 0, transform: isExpanded ? "rotate(90deg)" : "none" }} />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <SlaTag sla={item.sla} delta={item.slaDelta} />
                    {item.assignee
                      ? <span style={{ fontSize: 11, color: "#64748b" }}>{item.assignee}</span>
                      : <span style={{ fontSize: 11, color: "#94a3b8" }}>Unassigned</span>
                    }
                  </div>
                </div>
                {isExpanded && (
                  <div style={{ borderTop: "1px solid #f1f5f9", padding: "12px 14px", background: "#fafafa" }}>
                    <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.6, marginBottom: 12 }}>{item.desc}</div>
                    {item.manifest && <div style={{ fontSize: 11, fontFamily: "monospace", color: "#94a3b8", marginBottom: 12 }}>Manifest: {item.manifest}</div>}
                    <ActionBtn item={item} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Desktop table */}
      {!isMobile && (
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "0 0 10px 10px", overflow: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                {["ID","Item","Status","SLA","Assignee",""].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#64748b", letterSpacing: "0.05em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => {
                const sev = SEV[item.severity];
                const stat = ITEM_STATUS[item.status];
                const isExpanded = expandedId === item.id;
                return (
                  <React.Fragment key={item.id}>
                    <tr
                      style={{ borderBottom: isExpanded ? "none" : "1px solid #f8fafc", borderLeft: `3px solid ${sev.dot}`, cursor: "pointer", transition: "background 0.1s", background: item.status === "requires-ack" ? "#fffef0" : item.status === "blocked" ? "#fafafa" : "transparent", opacity: item.status === "blocked" ? 0.7 : 1 }}
                      onMouseEnter={e => { if (!isExpanded) e.currentTarget.style.background = item.status === "blocked" ? "#f5f5f5" : "#f8fafc"; }}
                      onMouseLeave={e => { if (!isExpanded) e.currentTarget.style.background = item.status === "requires-ack" ? "#fffef0" : item.status === "blocked" ? "#fafafa" : "transparent"; }}
                    >
                      <td style={{ padding: "11px 14px", width: 80 }}><span style={{ fontSize: 11, fontFamily: "monospace", color: "#94a3b8" }}>{item.id}</span></td>
                      <td style={{ padding: "11px 14px" }} onClick={() => setExpandedId(isExpanded ? null : item.id)}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 7, height: 7, borderRadius: "50%", background: sev.dot, flexShrink: 0 }} />
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 600, color: item.status === "blocked" ? "#94a3b8" : "#0f172a", marginBottom: 2 }}>{item.title}</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <span style={{ fontSize: 10, fontWeight: 600, padding: "1px 6px", borderRadius: 20, background: sev.bg, color: sev.text, border: `1px solid ${sev.border}` }}>{sev.label}</span>
                              <span style={{ fontSize: 10, color: "#94a3b8" }}>{item.category}</span>
                              {item.manifest && <span style={{ fontSize: 10, fontFamily: "monospace", color: "#94a3b8" }}>{item.manifest}</span>}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "11px 14px" }}>
                        <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: stat.bg, color: stat.color, border: `1px solid ${stat.border}`, whiteSpace: "nowrap" }}>{stat.label}</span>
                      </td>
                      <td style={{ padding: "11px 14px" }}><SlaTag sla={item.sla} delta={item.slaDelta} /></td>
                      <td style={{ padding: "11px 14px" }}>
                        {item.assignee
                          ? <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg,#334155,#1e293b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 700, color: "#94a3b8", flexShrink: 0 }}>{item.assigneeInitials}</div>
                              <span style={{ fontSize: 12, color: "#374151" }}>{item.assignee}</span>
                            </div>
                          : <span style={{ fontSize: 11, color: "#94a3b8", fontStyle: "italic" }}>Unassigned</span>
                        }
                      </td>
                      <td style={{ padding: "11px 16px", textAlign: "right" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "flex-end" }}>
                          <ActionBtn item={item} />
                          <button onClick={() => setExpandedId(isExpanded ? null : item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", padding: 4, display: "flex", borderRadius: 5 }}>
                            <Ic d={isExpanded ? I.chevD as string : I.chevR as string} size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr style={{ borderBottom: "1px solid #f1f5f9", background: "#f8fafc", borderLeft: `3px solid ${sev.dot}` }}>
                        <td />
                        <td colSpan={5} style={{ padding: "12px 14px 16px" }}>
                          <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.65, maxWidth: 640 }}>{item.desc}</div>
                          {item.blockedBy && (
                            <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#64748b" }}>
                              <Ic d={I.lock as string[]} size={12} style={{ color: "#cbd5e1" }} />
                              This item is blocked pending resolution of <span style={{ fontFamily: "monospace", fontWeight: 600, color: "#374151" }}>{item.blockedBy}</span>. Resolve that item first.
                            </div>
                          )}
                          <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8 }}>
                            {canAct && item.action !== "blocked" && item.action !== "view" && item.status !== "in-progress" && (
                              <button style={{ padding: "6px 16px", background: item.action === "requires-ack" ? "#f59e0b" : "#2563eb", color: "#fff", border: "none", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                {item.action === "requires-ack" ? "Acknowledge & proceed" : "Take action →"}
                              </button>
                            )}
                            <button style={{ padding: "6px 14px", background: "transparent", color: "#64748b", border: "1px solid #e2e8f0", borderRadius: 7, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>View full details</button>
                            {canAct && !item.assignee && (
                              <button style={{ padding: "6px 14px", background: "transparent", color: "#64748b", border: "1px solid #e2e8f0", borderRadius: 7, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Assign to me</button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ padding: "48px 24px", textAlign: "center" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 6 }}>No items in this view</div>
              <div style={{ fontSize: 12, color: "#94a3b8" }}>Try switching to a different filter tab.</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
