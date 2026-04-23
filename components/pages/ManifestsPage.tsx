"use client";

import React, { useState } from "react";
import { Icon, I } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import type { PageProps } from "@/lib/types";

const Ic = ({ d, size = 14, sw = 1.75, style = {} }: { d: string | string[]; size?: number; sw?: number; style?: React.CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const manifests = [
  { id: "MNF-2041", title: "Bulk Import — April Batch",       status: "Error",     compliance: 62,   due: "Today",  assignee: "M.Chen",  blk: false, err: "ACE validation — 14 line items" },
  { id: "MNF-2040", title: "Standard Shipment WH-4",          status: "Ready",     compliance: 100,  due: "Apr 22", assignee: "J.Doran", blk: false, err: null },
  { id: "MNF-2039", title: "Cross-border Transfer G2",        status: "Blocked",   compliance: 78,   due: "Apr 24", assignee: "J.Doran", blk: true,  err: "Billing: submission quota reached" },
  { id: "MNF-2038", title: "Routine Weekly — Unit 7",         status: "Submitted", compliance: 100,  due: "Apr 18", assignee: "T.Walsh", blk: false, err: null },
  { id: "MNF-2037", title: "Inbound Logistics Batch 3",       status: "Draft",     compliance: null, due: "Apr 25", assignee: "M.Chen",  blk: false, err: null },
  { id: "MNF-2036", title: "Hazmat Transfer — Segment 1",     status: "Error",     compliance: 55,   due: "Apr 21", assignee: "T.Walsh", blk: false, err: "HS code missing on 3 items" },
  { id: "MNF-2035", title: "Partner Export — GlobalTrans",    status: "Draft",     compliance: null, due: "Apr 26", assignee: "J.Doran", blk: false, err: null },
  { id: "MNF-2034", title: "Monthly Regulatory Batch",        status: "Submitted", compliance: 98,   due: "Apr 15", assignee: "M.Chen",  blk: false, err: null },
];

const ComplianceIndicator = ({ score }: { score: number | null }) => {
  if (score === null) return <span style={{ fontSize: 11, color: "#94a3b8" }}>—</span>;
  const color = score >= 90 ? "#10b981" : score >= 70 ? "#f59e0b" : "#ef4444";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ width: 48, height: 5, background: "#f1f5f9", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${score}%`, height: "100%", background: color, borderRadius: 3 }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 600, color }}>{score}%</span>
    </div>
  );
};

export const ManifestsPage = ({ role, orgState, assumedOrg, isMobile }: PageProps) => {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [searchVal, setSearchVal] = useState("");
  const isReadOnly = role === "SUPPORT_AGENT" || (assumedOrg && role === "GLOBAL_ADMIN");
  const isBlocked = orgState === "billing-blocked";
  const canWrite = !isReadOnly && !isBlocked;

  const tabs = ["All", "Draft", "Ready", "Submitted", "Error", "Blocked"];
  const filtered = manifests.filter(m => activeTab === "All" || m.status === activeTab);

  const toggleRow = (id: string) => setSelectedRows(r => r.includes(id) ? r.filter(x => x !== id) : [...r, id]);
  const allSelected = filtered.length > 0 && filtered.every(m => selectedRows.includes(m.id));
  const toggleAll = () => setSelectedRows(allSelected ? [] : filtered.map(m => m.id));

  if (isMobile) {
    return (
      <div style={{ padding: "16px 16px 80px" }}>
        {isReadOnly && <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 8, padding: "10px 14px", marginBottom: 12, fontSize: 12, color: "#1d4ed8", display: "flex", gap: 8, alignItems: "center" }}><Ic d={I.info as string[]} size={13} style={{ flexShrink: 0 }} />Read-only session — edits disabled</div>}
        <div style={{ position: "relative", marginBottom: 12 }}>
          <Ic d={I.search as string[]} size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
          <input placeholder="Search manifests…" style={{ width: "100%", padding: "9px 10px 9px 32px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 13, fontFamily: "inherit", background: "#fff", outline: "none" }} />
        </div>
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4, marginBottom: 14 }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ flexShrink: 0, padding: "5px 13px", borderRadius: 20, fontSize: 12, fontWeight: 500, border: "1px solid", cursor: "pointer", fontFamily: "inherit", background: activeTab === t ? "#1e40af" : "transparent", borderColor: activeTab === t ? "#1e40af" : "#e2e8f0", color: activeTab === t ? "#fff" : "#64748b" }}>{t}</button>
          ))}
        </div>
        {filtered.map(m => (
          <div key={m.id} style={{ background: "#fff", borderRadius: 10, border: `1px solid ${m.status === "Error" ? "#fecaca" : m.status === "Blocked" ? "#fed7aa" : "#e8ecf0"}`, marginBottom: 10, overflow: "hidden" }}>
            {(m.status === "Error" || m.status === "Blocked") && (
              <div style={{ background: m.status === "Error" ? "#fef2f2" : "#fff7ed", padding: "8px 14px", fontSize: 11, color: m.status === "Error" ? "#b91c1c" : "#c2410c", display: "flex", gap: 6, alignItems: "center" }}>
                <Ic d={m.status === "Blocked" ? I.lock as string[] : I.alert as string[]} size={12} style={{ flexShrink: 0 }} />
                {m.err}
              </div>
            )}
            <div style={{ padding: "12px 14px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", marginBottom: 2 }}>{m.title}</div>
                  <div style={{ fontSize: 11, fontFamily: "monospace", color: "#94a3b8" }}>{m.id}</div>
                </div>
                <Badge label={m.status} variant={m.status} />
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <div><div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 3 }}>Compliance</div><ComplianceIndicator score={m.compliance} /></div>
                <div><div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 3 }}>Due</div><div style={{ fontSize: 12, fontWeight: 500, color: m.due === "Today" ? "#dc2626" : "#374151" }}>{m.due}</div></div>
                <div><div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 3 }}>Assignee</div><div style={{ fontSize: 12, color: "#374151" }}>{m.assignee}</div></div>
              </div>
              {canWrite && m.status !== "Submitted" && (
                <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                  {m.status === "Ready"   && <button style={{ flex: 1, background: "#2563eb", color: "#fff", border: "none", borderRadius: 7, padding: "7px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Submit</button>}
                  {m.status === "Draft"   && <button style={{ flex: 1, background: "#f1f5f9", color: "#374151", border: "1px solid #e2e8f0", borderRadius: 7, padding: "7px", fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Edit</button>}
                  {m.status === "Error"   && <button style={{ flex: 1, background: "#fef2f2", color: "#b91c1c", border: "1px solid #fecaca", borderRadius: 7, padding: "7px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Resolve errors</button>}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ padding: "20px 24px 40px" }}>
      {isReadOnly && (
        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 8, padding: "10px 16px", marginBottom: 16, display: "flex", gap: 8, alignItems: "center" }}>
          <Ic d={I.info as string[]} size={14} style={{ color: "#2563eb", flexShrink: 0 }} />
          <span style={{ fontSize: 12, color: "#1d4ed8" }}>Viewing in read-only mode — submit and edit actions are disabled for this session.</span>
        </div>
      )}
      {isBlocked && (
        <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 8, padding: "10px 16px", marginBottom: 16, display: "flex", gap: 8, alignItems: "center" }}>
          <Ic d={I.lock as string[]} size={14} style={{ color: "#c2410c", flexShrink: 0 }} />
          <span style={{ fontSize: 12, color: "#9a3412" }}>Submission quota reached — manifests in Ready state are blocked. <strong>Upgrade plan</strong> to resume.</span>
        </div>
      )}

      {/* Toolbar */}
      <div style={{ background: "#fff", borderRadius: "10px 10px 0 0", border: "1px solid #e2e8f0", borderBottom: "none", padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 4 }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ padding: "5px 13px", borderRadius: 20, fontSize: 12, fontWeight: 500, border: "1px solid", cursor: "pointer", fontFamily: "inherit", background: activeTab === t ? "#1e40af" : "transparent", borderColor: activeTab === t ? "#1e40af" : "#e2e8f0", color: activeTab === t ? "#fff" : "#64748b" }}>{t}</button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ position: "relative" }}>
          <Ic d={I.search as string[]} size={13} style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
          <input value={searchVal} onChange={e => setSearchVal(e.target.value)} placeholder="Search…" style={{ padding: "6px 10px 6px 28px", border: "1px solid #e2e8f0", borderRadius: 7, fontSize: 12, fontFamily: "inherit", background: "#f8fafc", outline: "none", width: 180 }} />
        </div>
        <button style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", border: "1px solid #e2e8f0", borderRadius: 7, fontSize: 12, fontWeight: 500, color: "#64748b", background: "#f8fafc", cursor: "pointer", fontFamily: "inherit" }}>
          <Ic d={I.filter as string[]} size={12} />Filters
        </button>
        {canWrite && <button style={{ padding: "6px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>+ New manifest</button>}
      </div>

      {/* Bulk action bar */}
      {selectedRows.length > 0 && (
        <div style={{ background: "#1e40af", padding: "10px 16px", display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>{selectedRows.length} selected</span>
          <div style={{ flex: 1 }} />
          {canWrite && (
            <>
              <button style={{ fontSize: 12, color: "#bfdbfe", background: "none", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontFamily: "inherit" }}>Assign</button>
              <button style={{ fontSize: 12, color: "#bfdbfe", background: "none", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontFamily: "inherit" }}>Export</button>
              <button style={{ fontSize: 12, color: "#fca5a5", background: "none", border: "1px solid rgba(252,165,165,0.3)", borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontFamily: "inherit" }}>Delete</button>
            </>
          )}
          <button onClick={() => setSelectedRows([])} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.5)", padding: 4, display: "flex" }}><Ic d={I.x as string[]} size={14} /></button>
        </div>
      )}

      {/* Table */}
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "0 0 10px 10px", overflow: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #f1f5f9", background: "#f8fafc" }}>
              <th style={{ padding: "10px 14px", width: 36 }}>
                <input type="checkbox" checked={allSelected} onChange={toggleAll} style={{ cursor: "pointer", accentColor: "#2563eb" }} />
              </th>
              {["ID", "Title", "Status", "Compliance", "Due", "Assignee", ""].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#64748b", letterSpacing: "0.05em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((m, i) => (
              <React.Fragment key={m.id}>
                {m.err && (
                  <tr style={{ background: m.status === "Error" ? "#fef2f2" : "#fff7ed" }}>
                    <td colSpan={8} style={{ padding: "6px 14px 6px 50px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: m.status === "Error" ? "#b91c1c" : "#c2410c" }}>
                        <Ic d={m.status === "Blocked" ? I.lock as string[] : I.alert as string[]} size={11} style={{ flexShrink: 0 }} />
                        {m.err}
                      </div>
                    </td>
                  </tr>
                )}
                <tr
                  style={{ borderBottom: i < filtered.length - 1 ? "1px solid #f8fafc" : "none", borderLeft: `3px solid ${m.status === "Error" ? "#ef4444" : m.status === "Blocked" ? "#f97316" : m.status === "Ready" ? "#3b82f6" : "transparent"}`, cursor: "pointer", transition: "background 0.1s" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#f8fafc")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                >
                  <td style={{ padding: "10px 14px" }} onClick={e => e.stopPropagation()}>
                    <input type="checkbox" checked={selectedRows.includes(m.id)} onChange={() => toggleRow(m.id)} style={{ cursor: "pointer", accentColor: "#2563eb" }} />
                  </td>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace", fontSize: 11, color: "#94a3b8", whiteSpace: "nowrap" }}>{m.id}</td>
                  <td style={{ padding: "10px 14px", fontWeight: 500, color: "#0f172a", maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.title}</td>
                  <td style={{ padding: "10px 14px" }}><Badge label={m.status} variant={m.status} /></td>
                  <td style={{ padding: "10px 14px" }}><ComplianceIndicator score={m.compliance} /></td>
                  <td style={{ padding: "10px 14px", fontSize: 12, color: m.due === "Today" ? "#dc2626" : "#475569", fontWeight: m.due === "Today" ? 700 : 400, whiteSpace: "nowrap" }}>{m.due}</td>
                  <td style={{ padding: "10px 14px", fontSize: 12, color: "#64748b" }}>{m.assignee}</td>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end" }}>
                      {canWrite && m.status === "Ready"   && <button style={{ padding: "4px 10px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Submit</button>}
                      {canWrite && m.status === "Error"   && <button style={{ padding: "4px 10px", background: "#fef2f2", color: "#b91c1c", border: "1px solid #fecaca", borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Resolve</button>}
                      {canWrite && m.status === "Draft"   && <button style={{ padding: "4px 10px", background: "#f1f5f9", color: "#374151", border: "1px solid #e2e8f0", borderRadius: 6, fontSize: 11, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Edit</button>}
                      <button style={{ padding: "4px", background: "none", border: "none", cursor: "pointer", color: "#94a3b8", borderRadius: 5, display: "flex" }}><Ic d={I.more as string[]} size={15} /></button>
                    </div>
                  </td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
        <div style={{ padding: "10px 16px", borderTop: "1px solid #f1f5f9", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 12, color: "#94a3b8" }}>Showing {filtered.length} of 143 manifests</span>
          <div style={{ display: "flex", gap: 4 }}>
            {["←","1","2","3","…","18","→"].map(p => (
              <button key={p} style={{ padding: "4px 9px", border: "1px solid #e2e8f0", borderRadius: 6, fontSize: 12, color: p === "1" ? "#fff" : "#64748b", background: p === "1" ? "#2563eb" : "transparent", cursor: "pointer", fontFamily: "inherit" }}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
