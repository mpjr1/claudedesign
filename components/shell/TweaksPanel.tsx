"use client";

import { ROLE_META } from "@/lib/nav";
import type { Role, OrgState, TweakValues } from "@/lib/types";

const ROLES: Role[] = ["ORG_VIEWER", "ORG_MEMBER", "ORG_ADMIN", "ORG_OWNER", "SUPPORT_AGENT", "GLOBAL_ADMIN"];
const ORG_STATES: OrgState[] = ["active", "billing-blocked", "restricted"];
const PAGES = ["executive", "manifests", "queue", "compliance", "analytics-overview", "analytics-trends", "analytics-risk", "activity", "docs", "org-settings", "settings-members", "settings-billing", "org-users", "organizations", "assume-org"];

const Btn = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button
    onClick={onClick}
    style={{ padding: "5px 11px", borderRadius: 6, fontSize: 12, fontWeight: 500, border: "1px solid", cursor: "pointer", fontFamily: "inherit", background: active ? "#1e40af" : "#f8fafc", borderColor: active ? "#1e40af" : "#e2e8f0", color: active ? "#fff" : "#374151" }}
  >
    {children}
  </button>
);

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 14 }}>
    <label style={{ fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</label>
    {children}
  </div>
);

interface TweaksPanelProps {
  visible: boolean;
  values: TweakValues;
  onChange: (key: keyof TweakValues, val: TweakValues[keyof TweakValues]) => void;
}

export const TweaksPanel = ({ visible, values, onChange }: TweaksPanelProps) => {
  if (!visible) return null;
  return (
    <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 1000, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 18, width: 264, boxShadow: "0 8px 40px rgba(0,0,0,0.12)" }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 14 }}>Tweaks</div>
      <Row label="Role">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {ROLES.map(r => <Btn key={r} active={values.role === r} onClick={() => onChange("role", r)}>{ROLE_META[r]?.label || r}</Btn>)}
        </div>
      </Row>
      <Row label="Page">
        <select
          value={values.activePage}
          onChange={e => onChange("activePage", e.target.value)}
          style={{ padding: "6px 10px", borderRadius: 7, border: "1px solid #e2e8f0", fontSize: 12, color: "#374151", background: "#f8fafc", fontFamily: "inherit", outline: "none" }}
        >
          {PAGES.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </Row>
      <Row label="Org State">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {ORG_STATES.map(s => <Btn key={s} active={values.orgState === s} onClick={() => onChange("orgState", s)}>{s}</Btn>)}
        </div>
      </Row>
      <Row label="Assumed Org">
        <div style={{ display: "flex", gap: 5 }}>
          <Btn active={!values.assumedOrg} onClick={() => onChange("assumedOrg", false)}>None</Btn>
          <Btn active={!!values.assumedOrg} onClick={() => onChange("assumedOrg", true)}>Acme Logistics</Btn>
        </div>
      </Row>
      <Row label="Viewport">
        <div style={{ display: "flex", gap: 5 }}>
          {(["auto", "desktop", "mobile"] as const).map(v => (
            <Btn key={v} active={values.forceViewport === v} onClick={() => onChange("forceViewport", v)}>{v}</Btn>
          ))}
        </div>
      </Row>
      <Row label="Sidebar">
        <div style={{ display: "flex", gap: 5 }}>
          <Btn active={!values.sidebarCollapsed} onClick={() => onChange("sidebarCollapsed", false)}>Expanded</Btn>
          <Btn active={!!values.sidebarCollapsed} onClick={() => onChange("sidebarCollapsed", true)}>Collapsed</Btn>
        </div>
      </Row>
    </div>
  );
};
