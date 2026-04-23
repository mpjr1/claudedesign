"use client";

import { useState } from "react";
import { Icon, I } from "@/components/ui/Icon";
import type { PageProps } from "@/lib/types";

const Ic = ({ d, size = 14, sw = 1.75, style = {} }: { d: string | string[]; size?: number; sw?: number; style?: React.CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const roleLabels: Record<string, string> = { ORG_OWNER: "Owner", ORG_ADMIN: "Admin", ORG_MEMBER: "Member", ORG_VIEWER: "Viewer" };
const roleColors: Record<string, { color: string; bg: string; border: string }> = {
  ORG_OWNER:  { color: "#7c3aed", bg: "rgba(124,58,237,0.1)",  border: "rgba(124,58,237,0.2)"  },
  ORG_ADMIN:  { color: "#2563eb", bg: "rgba(37,99,235,0.1)",   border: "rgba(37,99,235,0.2)"   },
  ORG_MEMBER: { color: "#0d9488", bg: "rgba(13,148,136,0.1)",  border: "rgba(13,148,136,0.2)"  },
  ORG_VIEWER: { color: "#64748b", bg: "rgba(100,116,139,0.08)",border: "rgba(100,116,139,0.15)"},
};

const RoleBadge = ({ r }: { r: string }) => {
  const c = roleColors[r] || roleColors.ORG_VIEWER;
  return <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, color: c.color, background: c.bg, border: `1px solid ${c.border}` }}>{roleLabels[r] || r}</span>;
};

const Avatar = ({ initials, owner }: { initials: string; owner: boolean }) => (
  <div style={{ position: "relative", flexShrink: 0 }}>
    <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#334155,#1e293b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#94a3b8" }}>{initials}</div>
    {owner && <div style={{ position: "absolute", bottom: -1, right: -1, width: 10, height: 10, borderRadius: "50%", background: "#7c3aed", border: "1.5px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }}><Ic d={I.check as string} size={6} sw={3} style={{ color: "#fff" }} /></div>}
  </div>
);

const members = [
  { name: "Morgan Chen",   email: "m.chen@harborfreight.com",   role: "ORG_ADMIN",  status: "Active",   last: "2 hours ago",  initials: "MC", owner: false },
  { name: "Jordan Doran",  email: "j.doran@harborfreight.com",  role: "ORG_MEMBER", status: "Active",   last: "Just now",     initials: "JD", owner: true  },
  { name: "Taylor Walsh",  email: "t.walsh@harborfreight.com",  role: "ORG_MEMBER", status: "Active",   last: "Yesterday",    initials: "TW", owner: false },
  { name: "Alex Rivera",   email: "a.rivera@harborfreight.com", role: "ORG_VIEWER", status: "Active",   last: "3 days ago",   initials: "AR", owner: false },
  { name: "Sam Okafor",    email: "s.okafor@harborfreight.com", role: "ORG_MEMBER", status: "Inactive", last: "2 weeks ago",  initials: "SO", owner: false },
  { name: "Dana Kim",      email: "d.kim@harborfreight.com",    role: "ORG_VIEWER", status: "Active",   last: "5 days ago",   initials: "DK", owner: false },
];

const invites = [
  { email: "r.patel@partner.com",  role: "ORG_MEMBER", sent: "Apr 18", expires: "Apr 25" },
  { email: "compliance@vendor.io", role: "ORG_VIEWER", sent: "Apr 17", expires: "Apr 24" },
];

export const MembersPage = ({ role, isMobile }: PageProps) => {
  const [tab, setTab] = useState("members");
  const [showInviteModal, setShowInviteModal] = useState(false);
  const canManage = ["ORG_OWNER","ORG_ADMIN"].includes(role);

  return (
    <div style={{ padding: isMobile ? "16px 16px 80px" : "20px 24px 40px" }}>
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", gap: 4 }}>
          {([["members", `Members (${members.length})`], ["invites", `Pending invites (${invites.length})`]] as [string, string][]).map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{ padding: "7px 16px", borderRadius: 8, fontSize: 13, fontWeight: 500, border: "1px solid", cursor: "pointer", fontFamily: "inherit", background: tab === id ? "#fff" : "transparent", borderColor: tab === id ? "#e2e8f0" : "transparent", color: tab === id ? "#0f172a" : "#64748b", boxShadow: tab === id ? "0 1px 3px rgba(0,0,0,0.06)" : "none" }}>{label}</button>
          ))}
        </div>
        {canManage && (
          <button onClick={() => setShowInviteModal(true)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
            <Ic d={I.invite as string[]} size={14} />Invite member
          </button>
        )}
      </div>

      {tab === "members" && (
        <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", overflow: isMobile ? "visible" : "hidden" }}>
          {isMobile ? (
            <div style={{ padding: "8px 0" }}>
              {members.map((m, i) => (
                <div key={m.email} style={{ padding: "12px 16px", borderBottom: i < members.length - 1 ? "1px solid #f8fafc" : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                    <Avatar initials={m.initials} owner={m.owner} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{m.name}</div>
                      <div style={{ fontSize: 11, color: "#94a3b8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.email}</div>
                    </div>
                    <RoleBadge r={m.role} />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 11, color: m.status === "Active" ? "#10b981" : "#94a3b8", display: "flex", alignItems: "center", gap: 4 }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: m.status === "Active" ? "#10b981" : "#cbd5e1", display: "inline-block" }} />
                      {m.status} · {m.last}
                    </span>
                    {canManage && !m.owner && <button style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", padding: 4, display: "flex" }}><Ic d={I.more as string[]} size={16} /></button>}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                  {["Member","Role","Status","Last Active",""].map(h => (
                    <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#64748b", letterSpacing: "0.05em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {members.map((m, i) => (
                  <tr key={m.email} style={{ borderBottom: i < members.length - 1 ? "1px solid #f8fafc" : "none", transition: "background 0.1s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#f8fafc")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <Avatar initials={m.initials} owner={m.owner} />
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", display: "flex", alignItems: "center", gap: 6 }}>
                            {m.name}
                            {m.owner && <span style={{ fontSize: 10, fontWeight: 700, color: "#7c3aed", background: "rgba(124,58,237,0.08)", padding: "1px 6px", borderRadius: 20, border: "1px solid rgba(124,58,237,0.2)" }}>owner</span>}
                          </div>
                          <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 1 }}>{m.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      {canManage && !m.owner ? (
                        <select defaultValue={m.role} style={{ fontSize: 12, fontWeight: 600, border: "1px solid #e2e8f0", borderRadius: 6, padding: "3px 8px", fontFamily: "inherit", background: "#f8fafc", cursor: "pointer", outline: "none", color: roleColors[m.role]?.color || "#475569" }}>
                          {Object.entries(roleLabels).filter(([r]) => r !== "ORG_OWNER").map(([r, l]) => <option key={r} value={r}>{l}</option>)}
                        </select>
                      ) : <RoleBadge r={m.role} />}
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                        <span style={{ width: 7, height: 7, borderRadius: "50%", background: m.status === "Active" ? "#10b981" : "#cbd5e1", flexShrink: 0 }} />
                        <span style={{ color: m.status === "Active" ? "#0f172a" : "#94a3b8" }}>{m.status}</span>
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 12, color: "#64748b" }}>{m.last}</td>
                    <td style={{ padding: "12px 16px", textAlign: "right" }}>
                      {canManage && !m.owner && (
                        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", padding: "4px 6px", borderRadius: 5, display: "inline-flex", transition: "color 0.1s" }}
                          onMouseEnter={e => (e.currentTarget.style.color = "#374151")}
                          onMouseLeave={e => (e.currentTarget.style.color = "#94a3b8")}>
                          <Ic d={I.more as string[]} size={16} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === "invites" && (
        <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0" }}>
          {invites.length === 0 ? (
            <div style={{ padding: "48px 24px", textAlign: "center" }}>
              <Ic d={I.mail as string[]} size={32} style={{ color: "#cbd5e1", marginBottom: 12 }} />
              <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 6 }}>No pending invites</div>
              <div style={{ fontSize: 13, color: "#94a3b8" }}>Invites you send will appear here until accepted.</div>
            </div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                  {["Email","Role","Sent","Expires",""].map(h => (
                    <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#64748b", letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {invites.map((inv, i) => (
                  <tr key={inv.email} style={{ borderBottom: i < invites.length - 1 ? "1px solid #f8fafc" : "none" }}>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Ic d={I.mail as string[]} size={13} style={{ color: "#94a3b8" }} />
                        </div>
                        <span style={{ fontWeight: 500, color: "#0f172a" }}>{inv.email}</span>
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px" }}><RoleBadge r={inv.role} /></td>
                    <td style={{ padding: "12px 16px", fontSize: 12, color: "#64748b" }}>{inv.sent}</td>
                    <td style={{ padding: "12px 16px", fontSize: 12 }}>
                      <span style={{ color: "#92400e", background: "#fef3c7", padding: "2px 8px", borderRadius: 20, fontWeight: 600, fontSize: 11, border: "1px solid #fde68a" }}>{inv.expires}</span>
                    </td>
                    <td style={{ padding: "12px 16px", textAlign: "right" }}>
                      {canManage && (
                        <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                          <button style={{ fontSize: 11, fontWeight: 600, color: "#2563eb", background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontFamily: "inherit" }}>Resend</button>
                          <button style={{ fontSize: 11, fontWeight: 600, color: "#b91c1c", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontFamily: "inherit" }}>Revoke</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Invite modal */}
      {showInviteModal && (
        <>
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 200, backdropFilter: "blur(2px)" }} onClick={() => setShowInviteModal(false)} />
          <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "#fff", borderRadius: 12, padding: "24px", width: isMobile ? "calc(100vw - 32px)" : "420px", zIndex: 201, boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Invite member</div>
              <button onClick={() => setShowInviteModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", padding: 4, display: "flex", borderRadius: 5 }}><Ic d={I.x as string[]} size={16} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 5 }}>Email address</label>
                <input placeholder="colleague@company.com" style={{ width: "100%", padding: "8px 12px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 13, fontFamily: "inherit", outline: "none", color: "#0f172a" }} />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 5 }}>Role</label>
                <select style={{ width: "100%", padding: "8px 12px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 13, fontFamily: "inherit", background: "#fff", outline: "none", color: "#0f172a", cursor: "pointer" }}>
                  <option value="ORG_MEMBER">Member — can create and edit manifests</option>
                  <option value="ORG_ADMIN">Admin — can manage members and settings</option>
                  <option value="ORG_VIEWER">Viewer — read-only access</option>
                </select>
              </div>
              <div style={{ background: "#f8fafc", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#64748b" }}>
                An invite link will be sent to this email. It expires in 7 days.
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 4 }}>
                <button onClick={() => setShowInviteModal(false)} style={{ padding: "8px 18px", background: "#f1f5f9", color: "#374151", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
                <button style={{ padding: "8px 18px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Send invite</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
