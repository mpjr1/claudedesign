"use client";

import { useState } from "react";
import { Icon, I } from "@/components/ui/Icon";
import type { PageProps } from "@/lib/types";

const Ic = ({ d, size = 14, sw = 1.75, style = {} }: { d: string | string[]; size?: number; sw?: number; style?: React.CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const UsageMeter = ({ label, used, total, unit = "", warn = false, critical = false }: { label: string; used: number; total: number; unit?: string; warn?: boolean; critical?: boolean }) => {
  const pct = Math.min((used / total) * 100, 100);
  const color = critical ? "#ef4444" : warn ? "#f59e0b" : "#2563eb";
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: "#374151" }}>{label}</span>
        <span style={{ fontSize: 12, color: critical ? "#b91c1c" : warn ? "#92400e" : "#64748b", fontWeight: 600 }}>{used.toLocaleString()}{unit} / {total.toLocaleString()}{unit}</span>
      </div>
      <div style={{ height: 7, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 4 }} />
      </div>
      <div style={{ fontSize: 11, color: critical ? "#b91c1c" : warn ? "#92400e" : "#94a3b8", marginTop: 4 }}>
        {pct >= 100 ? "Quota reached — upgrade to continue" : pct >= 80 ? `${Math.round(100 - pct)}% remaining — approaching limit` : `${Math.round(100 - pct)}% available`}
      </div>
    </div>
  );
};

export const BillingPage = ({ role, orgState, isMobile }: PageProps) => {
  const [tab, setTab] = useState(orgState === "billing-blocked" ? "blocked" : "overview");
  const isAdmin   = ["ORG_OWNER","ORG_ADMIN","GLOBAL_ADMIN"].includes(role);
  const isOwner   = role === "ORG_OWNER";
  const isBlocked = orgState === "billing-blocked";

  const OverviewTab = () => (
    <div style={{ maxWidth: 720 }}>
      {isBlocked && (
        <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, padding: "16px 18px", marginBottom: 24, display: "flex", gap: 12 }}>
          <Ic d={I.alert as string[]} size={18} style={{ color: "#b91c1c", flexShrink: 0, marginTop: 1 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#7c2d12", marginBottom: 4 }}>Subscription payment failed</div>
            <div style={{ fontSize: 13, color: "#9a3412", lineHeight: 1.5 }}>Your April invoice of <strong>$420.00</strong> could not be processed. Manifest submissions are paused. Existing data is intact and read-accessible.</div>
            <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {isOwner ? <button style={{ padding: "7px 18px", background: "#dc2626", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Update payment method</button>
                : isAdmin ? <button style={{ padding: "7px 18px", background: "#dc2626", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Open billing portal</button>
                : <div style={{ fontSize: 13, color: "#9a3412", padding: "7px 0" }}>Contact your org admin (<strong>Jordan D.</strong>) to resolve this.</div>
              }
            </div>
          </div>
        </div>
      )}

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "20px 22px", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#94a3b8", marginBottom: 4 }}>Current plan</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.04em" }}>Growth</span>
              <span style={{ fontSize: 12, fontWeight: 600, padding: "2px 10px", borderRadius: 20, background: isBlocked ? "#fef2f2" : "#f0fdf4", color: isBlocked ? "#b91c1c" : "#15803d", border: `1px solid ${isBlocked ? "#fecaca" : "#bbf7d0"}` }}>{isBlocked ? "Payment failed" : "Active"}</span>
            </div>
            <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>$420 / month · Renews May 1, 2026</div>
          </div>
          {isOwner && <button style={{ padding: "7px 16px", background: "#f1f5f9", color: "#374151", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>{isBlocked ? "Fix billing" : "Manage plan"}</button>}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: 14, paddingTop: 16, borderTop: "1px solid #f1f5f9" }}>
          {[
            { label: "Manifests / month", value: "500 included", note: "143 used this month" },
            { label: "Team seats",        value: "10 seats",      note: "6 active members"   },
            { label: "API calls / month", value: "50,000 calls",  note: "12,440 used"         },
          ].map(f => (
            <div key={f.label} style={{ padding: "12px 14px", background: "#f8fafc", borderRadius: 8 }}>
              <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 3 }}>{f.label}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{f.value}</div>
              <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{f.note}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "20px 22px", marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Usage this period</div>
        <UsageMeter label="Manifests submitted"  used={143}   total={500}   />
        <UsageMeter label="Team seats occupied"  used={6}     total={10}    />
        <UsageMeter label="API calls"            used={12440} total={50000} />
        <UsageMeter label="Storage"              used={4.2}   total={5}     unit=" GB" warn />
      </div>

      {isAdmin && (
        <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "20px 22px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>Recent invoices</div>
            <button style={{ fontSize: 12, color: "#2563eb", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 4 }}>View all <Ic d={I.arrowR as string} size={12} sw={2} /></button>
          </div>
          {[
            { period: "April 2026",    amount: "$420.00", status: "failed", date: "Apr 1" },
            { period: "March 2026",    amount: "$420.00", status: "paid",   date: "Mar 1" },
            { period: "February 2026", amount: "$420.00", status: "paid",   date: "Feb 1" },
          ].map((inv, i) => (
            <div key={inv.period} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderTop: i > 0 ? "1px solid #f8fafc" : "none" }}>
              <Ic d={I.card as string[]} size={14} style={{ color: "#94a3b8", flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "#0f172a" }}>{inv.period}</div>
                <div style={{ fontSize: 11, color: "#94a3b8" }}>{inv.date}</div>
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{inv.amount}</span>
              <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: inv.status === "paid" ? "#f0fdf4" : "#fef2f2", color: inv.status === "paid" ? "#15803d" : "#b91c1c", border: `1px solid ${inv.status === "paid" ? "#bbf7d0" : "#fecaca"}` }}>{inv.status}</span>
              {isAdmin && <button style={{ fontSize: 11, color: "#64748b", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>PDF</button>}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const BlockedTab = () => (
    <div style={{ maxWidth: 640 }}>
      <div style={{ background: "#fef2f2", border: "2px solid #fca5a5", borderRadius: 12, padding: "20px 22px", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <Ic d={I.alert as string[]} size={22} style={{ color: "#dc2626", flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#7c2d12", marginBottom: 6 }}>Submissions are currently paused</div>
            <div style={{ fontSize: 13, color: "#9a3412", lineHeight: 1.6 }}>Your April invoice could not be processed. Until billing is resolved, manifest submissions are blocked. All existing manifests remain accessible in read-only mode.</div>
          </div>
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "18px 20px", marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 12 }}>What's affected</div>
        {[
          { affected: true,  label: "Manifest submissions",     desc: "New submissions are blocked until resolved" },
          { affected: true,  label: "Draft → Ready transition", desc: "Manifests cannot be marked Ready"           },
          { affected: false, label: "Read access",              desc: "All manifests remain viewable"              },
          { affected: false, label: "Compliance evaluation",    desc: "Compliance checks continue to run"          },
          { affected: false, label: "Analytics",                desc: "Historical data accessible"                 },
          { affected: false, label: "Team management",          desc: "User and role management unaffected"        },
        ].map(a => (
          <div key={a.label} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0", borderBottom: "1px solid #f8fafc" }}>
            <div style={{ width: 18, height: 18, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1, background: a.affected ? "#fef2f2" : "#f0fdf4", border: `1px solid ${a.affected ? "#fecaca" : "#bbf7d0"}` }}>
              {a.affected ? <span style={{ fontSize: 10, fontWeight: 800, color: "#b91c1c" }}>✕</span> : <Ic d={I.check as string} size={9} sw={3} style={{ color: "#15803d" }} />}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: a.affected ? "#0f172a" : "#374151" }}>{a.label}</div>
              <div style={{ fontSize: 11, color: "#94a3b8" }}>{a.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "18px 20px", marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 14 }}>How to resolve</div>
        {isAdmin ? (
          <div>
            {[
              { step: 1, label: "Open the billing portal",           desc: "Update or replace the payment method on file.", action: isOwner ? "Open billing portal →" : null },
              { step: 2, label: "Process the outstanding invoice",   desc: "April invoice for $420.00 requires payment." },
              { step: 3, label: "Confirm recovery",                  desc: "Submissions will re-enable within a few minutes of successful payment." },
            ].map(s => (
              <div key={s.step} style={{ display: "flex", gap: 14, marginBottom: 16 }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#eff6ff", border: "1px solid #bfdbfe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#2563eb", flexShrink: 0 }}>{s.step}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", marginBottom: 2 }}>{s.label}</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{s.desc}</div>
                  {s.action && <button style={{ marginTop: 8, padding: "6px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>{s.action}</button>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: "flex", gap: 12, padding: "14px", background: "#f8fafc", borderRadius: 8 }}>
            <Ic d={I.user as string[]} size={16} style={{ color: "#64748b", flexShrink: 0, marginTop: 1 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 4 }}>Contact your org admin</div>
              <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.5 }}>Only org owners and admins can update billing. Reach out to <strong>Jordan D.</strong> or another admin to resolve the payment issue.</div>
            </div>
          </div>
        )}
      </div>
      <div style={{ fontSize: 12, color: "#94a3b8", display: "flex", alignItems: "center", gap: 6 }}>
        <Ic d={I.info as string[]} size={13} style={{ flexShrink: 0 }} />
        If you believe this is an error, contact PortusGate support. Your data will not be affected.
      </div>
    </div>
  );

  const QuotaTab = () => (
    <div style={{ maxWidth: 640 }}>
      <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 10, padding: "16px 20px", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <Ic d={I.lock as string[]} size={18} style={{ color: "#c2410c", flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#7c2d12", marginBottom: 4 }}>Monthly manifest quota reached</div>
            <div style={{ fontSize: 13, color: "#9a3412", lineHeight: 1.5 }}>You've used all 500 manifest submissions included in your Growth plan this month. New submissions are paused until the quota resets or you upgrade.</div>
          </div>
        </div>
      </div>
      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "18px 20px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 14 }}>Your options</div>
        {[
          { title: "Wait for quota reset",         desc: "Your quota resets on May 1, 2026 — 11 days away.",                                        action: null,                              variant: "secondary" },
          { title: "Purchase additional manifests", desc: "Buy a one-time block of 100 additional submissions for $49.",                              action: isOwner ? "Purchase add-on" : null, variant: "secondary" },
          { title: "Upgrade to Enterprise",         desc: "Unlimited submissions, priority support, and advanced security controls.",                  action: isOwner ? "View Enterprise plan" : null, variant: "primary" },
        ].map((o, i) => (
          <div key={o.title} style={{ padding: "14px 0", borderBottom: i < 2 ? "1px solid #f8fafc" : "none", display: "flex", alignItems: "flex-start", gap: 12, justifyContent: "space-between" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", marginBottom: 2 }}>{o.title}</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>{o.desc}</div>
            </div>
            {o.action && (
              <button style={{ flexShrink: 0, padding: "6px 14px", background: o.variant === "primary" ? "#2563eb" : "#f1f5f9", color: o.variant === "primary" ? "#fff" : "#374151", border: o.variant === "primary" ? "none" : "1px solid #e2e8f0", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>
                {o.action}
              </button>
            )}
          </div>
        ))}
        {!isAdmin && (
          <div style={{ marginTop: 14, fontSize: 12, color: "#64748b", background: "#f8fafc", padding: "12px 14px", borderRadius: 8 }}>
            Only org owners can upgrade the plan. Contact <strong>Jordan D.</strong> to request an upgrade.
          </div>
        )}
      </div>
    </div>
  );

  const allTabs = [
    { id: "overview", label: "Overview" },
    ...(isBlocked ? [{ id: "blocked", label: "Billing issue", urgent: true }] : []),
    { id: "quota", label: "Quota & limits" },
  ];

  return (
    <div style={{ padding: isMobile ? "16px 16px 80px" : "20px 24px 40px" }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 20, borderBottom: "1px solid #e2e8f0", paddingBottom: 0 }}>
        {allTabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: "8px 16px", background: "none", border: "none", borderBottom: `2px solid ${tab === t.id ? "#2563eb" : "transparent"}`, fontSize: 13, fontWeight: tab === t.id ? 600 : 500, color: tab === t.id ? "#2563eb" : (t as { urgent?: boolean }).urgent ? "#b91c1c" : "#64748b", cursor: "pointer", fontFamily: "inherit", marginBottom: -1, transition: "color 0.12s" }}>
            {t.label}{(t as { urgent?: boolean }).urgent ? " ⚠" : ""}
          </button>
        ))}
      </div>

      {tab === "overview" && <OverviewTab />}
      {tab === "blocked"  && <BlockedTab />}
      {tab === "quota"    && <QuotaTab />}
    </div>
  );
};
