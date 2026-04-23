"use client";

import { useState, useEffect } from "react";
import { Icon, I } from "@/components/ui/Icon";
import type { PageProps } from "@/lib/types";

const Ic = ({ d, size = 14, sw = 1.75, style = {} }: { d: string | string[]; size?: number; sw?: number; style?: React.CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const orgs = [
  { id: "org_acme", name: "Acme Logistics",       plan: "Enterprise", status: "Active",     members: 24, manifests: 320, lastSeen: "2 hours ago",  riskLevel: "low"    },
  { id: "org_hfc",  name: "Harbor Freight Co.",    plan: "Growth",     status: "Active",     members: 6,  manifests: 143, lastSeen: "Just now",      riskLevel: "low"    },
  { id: "org_gtl",  name: "Global Transit LLC",    plan: "Enterprise", status: "Restricted", members: 18, manifests: 89,  lastSeen: "3 days ago",    riskLevel: "high"   },
  { id: "org_csi",  name: "Coastal Shipping Inc.", plan: "Starter",    status: "Active",     members: 3,  manifests: 21,  lastSeen: "Yesterday",     riskLevel: "medium" },
  { id: "org_nmt",  name: "Nordic Maritime Trust", plan: "Growth",     status: "Active",     members: 11, manifests: 198, lastSeen: "5 hours ago",   riskLevel: "low"    },
  { id: "org_orl",  name: "Orion Rail Logistics",  plan: "Growth",     status: "Suspended",  members: 7,  manifests: 0,   lastSeen: "2 weeks ago",   riskLevel: "high"   },
  { id: "org_tsf",  name: "TransSea Freight",      plan: "Enterprise", status: "Active",     members: 31, manifests: 512, lastSeen: "1 hour ago",    riskLevel: "low"    },
];

type OrgData = typeof orgs[0];

const sCfg: Record<string, { bg: string; c: string; bd: string }> = {
  Active:     { bg: "#f0fdf4", c: "#15803d", bd: "#bbf7d0" },
  Restricted: { bg: "#fff7ed", c: "#c2410c", bd: "#fed7aa" },
  Suspended:  { bg: "#fef2f2", c: "#b91c1c", bd: "#fecaca" },
};
const pCfg: Record<string, { bg: string; c: string; bd: string }> = {
  Enterprise: { bg: "#faf5ff", c: "#7c3aed", bd: "#ddd6fe" },
  Growth:     { bg: "#eff6ff", c: "#2563eb", bd: "#bfdbfe" },
  Starter:    { bg: "#f8fafc", c: "#475569", bd: "#e2e8f0" },
};
const rCfg: Record<string, string> = { low: "#10b981", medium: "#f59e0b", high: "#ef4444" };

export const AssumeOrgPage = ({ role, assumedOrg, isMobile }: PageProps) => {
  const [search, setSearch]         = useState("");
  const [selected, setSelected]     = useState<OrgData | null>(null);
  const [step, setStep]             = useState<"list"|"confirm"|"active"|"releasing">("list");
  const [ackChecked, setAckChecked] = useState(false);
  const [sessionTime]               = useState(new Date());
  const isSupport = role === "SUPPORT_AGENT";

  useEffect(() => {
    if (assumedOrg) setStep("active");
    else setStep("list");
  }, [assumedOrg]);

  const formatTime = (d: Date) => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const filtered = orgs.filter(o => !search || o.name.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search.toLowerCase()));

  const ContextBanner = () => (
    <div style={{ background: isSupport ? "linear-gradient(135deg,#0c4a6e,#075985)" : "linear-gradient(135deg,#1e1b4b,#312e81)", borderRadius: 12, padding: "18px 20px", marginBottom: 20, display: "flex", gap: 14, alignItems: "flex-start", maxWidth: 740, boxShadow: isSupport ? "0 4px 20px rgba(8,145,178,0.2)" : "0 4px 20px rgba(124,58,237,0.2)" }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Ic d={isSupport ? I.lock as string[] : I.shield as string} size={20} style={{ color: isSupport ? "#7dd3fc" : "#a5b4fc" }} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 5 }}>{isSupport ? "Support session mode" : "Global admin — assume org context"}</div>
        <div style={{ fontSize: 13, color: isSupport ? "#bae6fd" : "#c7d2fe", lineHeight: 1.6, marginBottom: 10 }}>
          {isSupport ? "You can view any organization's data to help diagnose issues. All write operations are disabled for the duration of your session. Every access is logged." : "Select an organization to enter its context. You'll have full administrative access scoped to that org. All actions are audited and attributed to your account."}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {(isSupport ? ["Read-only access","Session logged","No tenant mutations"] : ["Full admin access","Audited session","Single org scope"]).map(tag => (
            <span key={tag} style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.15)" }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );

  const OrgList = () => (
    <div style={{ maxWidth: 740 }}>
      <ContextBanner />
      <div style={{ position: "relative", marginBottom: 10 }}>
        <Ic d={I.search as string[]} size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or org ID…" style={{ width: "100%", padding: "10px 12px 10px 36px", border: "1px solid #e2e8f0", borderRadius: 9, fontSize: 13, fontFamily: "inherit", background: "#fff", outline: "none", color: "#0f172a", boxSizing: "border-box" }} />
      </div>
      <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 10 }}>{filtered.length} organizations</div>

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", overflow: "hidden" }}>
        {filtered.map((org, i) => {
          const sc = sCfg[org.status] || sCfg.Active;
          const pc = pCfg[org.plan]   || pCfg.Starter;
          const canAssume = org.status !== "Deleted" && org.status !== "Suspended";
          return (
            <div key={org.id} style={{ padding: isMobile ? "12px 14px" : "14px 20px", display: "flex", alignItems: "center", gap: 14, borderBottom: i < filtered.length - 1 ? "1px solid #f8fafc" : "none", cursor: canAssume ? "pointer" : "default", opacity: !canAssume ? 0.5 : 1, transition: "background 0.1s" }}
              onMouseEnter={e => { if (canAssume) e.currentTarget.style.background = "#f8fafc"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
              <div style={{ width: 38, height: 38, borderRadius: 9, flexShrink: 0, background: "linear-gradient(135deg,#e2e8f0,#cbd5e1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: "#475569" }}>{org.name[0]}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 3, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{org.name}</span>
                  <span style={{ fontSize: 10, fontWeight: 600, padding: "1px 7px", borderRadius: 20, background: pc.bg, color: pc.c, border: `1px solid ${pc.bd}` }}>{org.plan}</span>
                  <span style={{ fontSize: 10, fontWeight: 600, padding: "1px 7px", borderRadius: 20, background: sc.bg, color: sc.c, border: `1px solid ${sc.bd}` }}>{org.status}</span>
                </div>
                {!isMobile && (
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ fontSize: 11, color: "#94a3b8", fontFamily: "monospace" }}>{org.id}</span>
                    <span style={{ fontSize: 11, color: "#94a3b8", display: "flex", alignItems: "center", gap: 4 }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: rCfg[org.riskLevel], display: "inline-block" }} />{org.riskLevel} risk
                    </span>
                    <span style={{ fontSize: 11, color: "#94a3b8" }}>{org.members} members · {org.manifests} manifests · {org.lastSeen}</span>
                  </div>
                )}
              </div>
              {canAssume ? (
                <button onClick={e => { e.stopPropagation(); setSelected(org); setAckChecked(false); setStep("confirm"); }} style={{ flexShrink: 0, padding: "6px 16px", background: isSupport ? "#0284c7" : "#2563eb", color: "#fff", border: "none", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap" }}>
                  {isSupport ? "Support session" : "Assume"} <Ic d={I.chevR as string} size={11} sw={2.5} />
                </button>
              ) : (
                <span style={{ fontSize: 11, color: "#cbd5e1", flexShrink: 0 }}>Unavailable</span>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div style={{ padding: "40px 24px", textAlign: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 6 }}>No organizations found</div>
            <div style={{ fontSize: 12, color: "#94a3b8" }}>Try a different name or org ID.</div>
          </div>
        )}
      </div>
      <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 10 }}>Sessions are scoped to one org at a time and logged for audit purposes.</p>
    </div>
  );

  const ConfirmStep = () => {
    if (!selected) return null;
    const sc = sCfg[selected.status] || sCfg.Active;
    const isRestricted = selected.status === "Restricted";
    const permissions = isSupport
      ? [{ label: "Read org data and manifests", allowed: true }, { label: "View compliance status and findings", allowed: true }, { label: "View member list and roles", allowed: true }, { label: "Create or edit manifests", allowed: false }, { label: "Submit or withdraw manifests", allowed: false }, { label: "Manage members or roles", allowed: false }, { label: "Modify org settings or billing", allowed: false }]
      : [{ label: "Read and write org data", allowed: true }, { label: "Create, edit, and submit manifests", allowed: true }, { label: "Manage members and roles", allowed: true }, { label: "Access billing and settings", allowed: true }, { label: "View compliance and audit logs", allowed: true }];

    return (
      <div style={{ maxWidth: 500 }}>
        <button onClick={() => { setStep("list"); setSelected(null); }} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "#64748b", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", marginBottom: 16, padding: 0 }}>← Back to org list</button>

        <div style={{ background: isSupport ? "linear-gradient(135deg,#0c4a6e,#075985)" : "linear-gradient(135deg,#1e1b4b,#312e81)", borderRadius: "12px 12px 0 0", padding: "20px 24px", display: "flex", gap: 14, alignItems: "flex-start" }}>
          <div style={{ width: 42, height: 42, borderRadius: 10, background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Ic d={isSupport ? I.lock as string[] : I.shield as string} size={20} style={{ color: isSupport ? "#7dd3fc" : "#a5b4fc" }} />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 3 }}>{isSupport ? "Start support session" : "Assume org context"}</div>
            <div style={{ fontSize: 12, color: isSupport ? "#bae6fd" : "#c7d2fe" }}>{isSupport ? "Read-only · session will be logged" : "Full admin access · audited session"}</div>
          </div>
        </div>

        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderTop: "none", borderRadius: "0 0 12px 12px", padding: "20px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "#f8fafc", borderRadius: 10, border: "1px solid #e8ecf0", marginBottom: 20 }}>
            <div style={{ width: 38, height: 38, borderRadius: 9, background: "linear-gradient(135deg,#e2e8f0,#cbd5e1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: "#475569", flexShrink: 0 }}>{selected.name[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>{selected.name}</div>
              <div style={{ fontSize: 11, color: "#94a3b8" }}>{selected.plan} plan · {selected.members} members · {selected.id}</div>
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: sc.bg, color: sc.c, border: `1px solid ${sc.bd}` }}>{selected.status}</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
            {[
              { icon: I.users as string[], label: "Acting as",    value: `Jordan D. · ${isSupport ? "Support Agent" : "Global Admin"}` },
              { icon: I.clock as string[], label: "Session scope", value: "Single org · releases on logout" },
              { icon: isSupport ? I.lock as string[] : I.shield as string, label: "Access level", value: isSupport ? "Read-only (support)" : "Full admin access", highlight: isSupport ? "#0891b2" : "#7c3aed" },
              { icon: I.eye as string[], label: "Audit logging", value: "All actions recorded", highlight: "#374151" },
            ].map((m, idx) => (
              <div key={idx} style={{ padding: "10px 12px", background: "#f8fafc", borderRadius: 8, border: "1px solid #f1f5f9" }}>
                <div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 4, display: "flex", alignItems: "center", gap: 4 }}>
                  <Ic d={m.icon} size={11} style={{ flexShrink: 0 }} />{m.label}
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: (m as { highlight?: string }).highlight || "#374151" }}>{m.value}</div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Session permissions</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {permissions.map(p => (
                <div key={p.label} style={{ display: "flex", alignItems: "center", gap: 9, padding: "6px 10px", borderRadius: 7, background: p.allowed ? "#f0fdf4" : "#f8fafc" }}>
                  <div style={{ width: 16, height: 16, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: p.allowed ? "#dcfce7" : "#f1f5f9", border: `1px solid ${p.allowed ? "#86efac" : "#e2e8f0"}` }}>
                    {p.allowed ? <Ic d={I.check as string} size={8} sw={3} style={{ color: "#15803d" }} /> : <span style={{ fontSize: 8, fontWeight: 800, color: "#94a3b8" }}>✕</span>}
                  </div>
                  <span style={{ fontSize: 12, color: p.allowed ? "#374151" : "#94a3b8" }}>{p.label}</span>
                  {!p.allowed && <span style={{ marginLeft: "auto", fontSize: 10, color: "#0891b2", fontWeight: 500 }}>Restricted</span>}
                </div>
              ))}
            </div>
          </div>

          {isRestricted && (
            <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 8, padding: "11px 14px", marginBottom: 16, display: "flex", gap: 8 }}>
              <Ic d={I.alert as string[]} size={14} style={{ color: "#c2410c", flexShrink: 0, marginTop: 1 }} />
              <div style={{ fontSize: 12, color: "#9a3412", lineHeight: 1.5 }}>This org is in <strong>Restricted</strong> status. Policy gates may be active — some admin actions may be blocked by org lifecycle rules.</div>
            </div>
          )}

          <label style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer", padding: "12px 14px", background: ackChecked ? "#eff6ff" : "#f8fafc", borderRadius: 8, border: `2px solid ${ackChecked ? "#3b82f6" : "#e2e8f0"}`, transition: "all 0.15s", marginBottom: 20 }}>
            <input type="checkbox" checked={ackChecked} onChange={e => setAckChecked(e.target.checked)} style={{ marginTop: 2, accentColor: "#2563eb", flexShrink: 0, width: 15, height: 15, cursor: "pointer" }} />
            <span style={{ fontSize: 12, color: "#374151", lineHeight: 1.6 }}>
              I confirm this access is for a legitimate {isSupport ? "support" : "administrative"} purpose. I understand that <strong>this session will be audited</strong> and all actions attributed to my account.
            </span>
          </label>

          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button onClick={() => { setStep("list"); setSelected(null); }} style={{ padding: "8px 20px", background: "#f1f5f9", color: "#374151", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
            <button disabled={!ackChecked} onClick={() => setStep("active")} style={{ padding: "8px 20px", background: ackChecked ? (isSupport ? "#0284c7" : "#2563eb") : "#e2e8f0", color: ackChecked ? "#fff" : "#94a3b8", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: ackChecked ? "pointer" : "not-allowed", fontFamily: "inherit", transition: "background 0.15s" }}>
              {isSupport ? "Start support session →" : "Assume context →"}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ActiveSession = () => {
    const org = selected || orgs[0];
    const isRestricted = org.status === "Restricted";
    const permissions = isSupport
      ? [{ label: "Read manifests and compliance data", allowed: true }, { label: "View member list", allowed: true }, { label: "View audit logs", allowed: true }, { label: "Edit or submit manifests", allowed: false }, { label: "Manage members or roles", allowed: false }, { label: "Access billing", allowed: false }]
      : [{ label: "Read and write manifests", allowed: true }, { label: "Manage members and roles", allowed: true }, { label: "Access billing and settings", allowed: true }, { label: "View audit logs", allowed: true }];

    return (
      <div style={{ maxWidth: 600 }}>
        <div style={{ background: isSupport ? "linear-gradient(135deg,#0c4a6e,#0369a1)" : "linear-gradient(135deg,#1e1b4b,#3730a3)", borderRadius: 12, padding: "20px 22px", marginBottom: 20, boxShadow: isSupport ? "0 8px 32px rgba(3,105,161,0.25)" : "0 8px 32px rgba(55,48,163,0.25)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 0 3px rgba(74,222,128,0.25)" }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: isSupport ? "#bae6fd" : "#c7d2fe" }}>{isSupport ? "Active support session" : "Active admin context"}</span>
            <span style={{ marginLeft: "auto", fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Started {formatTime(sessionTime)}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#fff", flexShrink: 0 }}>{org.name[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", marginBottom: 3 }}>{org.name}</div>
              <div style={{ fontSize: 12, color: isSupport ? "#7dd3fc" : "#a5b4fc" }}>{org.plan} plan · {org.members} members · {org.manifests} manifests · {org.lastSeen}</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", gap: 5 }}>
                <Ic d={isSupport ? I.lock as string[] : I.shield as string} size={11} />{isSupport ? "Read-only" : "Full access"}
              </span>
              {isRestricted && <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: "rgba(249,115,22,0.2)", color: "#fed7aa", border: "1px solid rgba(249,115,22,0.3)" }}>Restricted org</span>}
            </div>
            <button onClick={() => setStep("releasing")} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 16px", background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", transition: "background 0.12s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.18)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}>
              <Ic d={I.logout as string[]} size={13} />Release session
            </button>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12, marginBottom: 12 }}>
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "16px 18px" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>Session permissions</div>
            {permissions.map(p => (
              <div key={p.label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", borderBottom: "1px solid #f8fafc" }}>
                <div style={{ width: 16, height: 16, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: p.allowed ? "#f0fdf4" : "#f8fafc", border: `1px solid ${p.allowed ? "#bbf7d0" : "#e2e8f0"}` }}>
                  {p.allowed ? <Ic d={I.check as string} size={8} sw={3} style={{ color: "#15803d" }} /> : <span style={{ fontSize: 8, color: "#94a3b8", fontWeight: 800 }}>✕</span>}
                </div>
                <span style={{ fontSize: 12, color: p.allowed ? "#374151" : "#94a3b8" }}>{p.label}</span>
              </div>
            ))}
          </div>

          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "16px 18px" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>Audit trail (this session)</div>
            {[
              { t: "Session started",         ts: formatTime(sessionTime),                                 col: "#10b981" },
              { t: "Manifests list accessed", ts: formatTime(new Date(sessionTime.getTime() + 60000)),     col: "#64748b" },
              { t: "MNF-2041 detail viewed",  ts: formatTime(new Date(sessionTime.getTime() + 120000)),   col: "#64748b" },
            ].map((e, i) => (
              <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 8, padding: "5px 0", borderBottom: "1px solid #f8fafc" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: e.col, flexShrink: 0, marginTop: 4 }} />
                <span style={{ fontSize: 12, color: "#374151", flex: 1 }}>{e.t}</span>
                <span style={{ fontSize: 10, fontFamily: "monospace", color: "#94a3b8" }}>{e.ts}</span>
              </div>
            ))}
            <div style={{ marginTop: 8, fontSize: 11, color: "#94a3b8" }}>Full session log in Activity →</div>
          </div>
        </div>

        <div style={{ fontSize: 11, color: "#94a3b8", display: "flex", alignItems: "center", gap: 5 }}>
          <Ic d={I.info as string[]} size={12} style={{ flexShrink: 0 }} />
          All actions within this session are logged and attributed to Jordan D. (your account).
        </div>
      </div>
    );
  };

  const ReleaseConfirm = () => {
    const org = selected || orgs[0];
    return (
      <div style={{ maxWidth: 440 }}>
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e2e8f0", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "#fef2f2", border: "1px solid #fecaca", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
            <Ic d={I.logout as string[]} size={20} style={{ color: "#b91c1c" }} />
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>Release this session?</div>
          <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6, marginBottom: 20 }}>
            You're about to release your {isSupport ? "support session" : "assumed context"} for <strong>{org.name}</strong>. You'll return to your platform view and no longer have access to this org's data.
          </div>
          <div style={{ background: "#f8fafc", borderRadius: 8, padding: "10px 14px", marginBottom: 20, fontSize: 12, color: "#64748b" }}>
            Session started: {formatTime(sessionTime)} · Session log has been saved.
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button onClick={() => setStep("active")} style={{ padding: "8px 20px", background: "#f1f5f9", color: "#374151", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Keep session</button>
            <button onClick={() => { setStep("list"); setSelected(null); }} style={{ padding: "8px 20px", background: "#ef4444", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Release session</button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: isMobile ? "16px 16px 80px" : "20px 24px 40px" }}>
      {step === "list"      && <OrgList />}
      {step === "confirm"   && <ConfirmStep />}
      {step === "active"    && <ActiveSession />}
      {step === "releasing" && <ReleaseConfirm />}
    </div>
  );
};
