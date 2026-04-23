"use client";

import { Icon, I } from "@/components/ui/Icon";
import { NavItem } from "./NavItem";
import { buildNav, ROLE_META } from "@/lib/nav";
import type { Role } from "@/lib/types";

const OrgSwitcher = ({ orgName, collapsed, isPlatform }: { orgName: string; collapsed: boolean; isPlatform: boolean }) => (
  <div
    style={{ margin: collapsed ? "8px 6px" : "8px 10px", padding: collapsed ? "7px" : "8px 10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}
    onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.09)")}
    onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
  >
    <div style={{ width: 24, height: 24, borderRadius: 6, flexShrink: 0, background: isPlatform ? "linear-gradient(135deg,#7c3aed,#2563eb)" : "linear-gradient(135deg,#0d9488,#2563eb)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff" }}>
      {orgName[0]}
    </div>
    {!collapsed && (
      <>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#e2e8f0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{orgName}</div>
          <div style={{ fontSize: 10, color: "#475569", marginTop: 1 }}>{isPlatform ? "Platform context" : "Organization"}</div>
        </div>
        <Icon d={I.chevD} size={13} style={{ color: "#475569", flexShrink: 0 }} />
      </>
    )}
  </div>
);

interface SidebarProps {
  role: Role;
  activePage: string;
  onSelect: (id: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  assumedOrg: boolean;
  orgName: string;
}

export const Sidebar = ({ role, activePage, onSelect, collapsed, onToggleCollapse, assumedOrg, orgName }: SidebarProps) => {
  const nav = buildNav(role, assumedOrg);
  const roleMeta = ROLE_META[role] || ROLE_META.ORG_MEMBER;

  const NavSection = ({ title, items }: { title?: string; items: typeof nav.core }) => (
    <div style={{ marginBottom: 4 }}>
      {title && !collapsed && (
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#334155", padding: "10px 18px 4px" }}>{title}</div>
      )}
      {title && collapsed && (
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "8px 12px" }} />
      )}
      {items.map(item => (
        <NavItem key={item.id} item={item} active={activePage} onSelect={onSelect} collapsed={collapsed} />
      ))}
    </div>
  );

  return (
    <div style={{ width: collapsed ? 56 : 240, background: "#0d1117", display: "flex", flexDirection: "column", height: "100%", flexShrink: 0, transition: "width 0.2s cubic-bezier(0.4,0,0.2,1)", overflow: "hidden", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
      {/* Logo */}
      <div style={{ height: 56, display: "flex", alignItems: "center", padding: "0 14px", borderBottom: "1px solid rgba(255,255,255,0.06)", flexShrink: 0, gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: 7, flexShrink: 0, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#fff", letterSpacing: "-0.03em" }}>PG</div>
        {!collapsed && <span style={{ fontSize: 15, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.03em", flex: 1 }}>PortusGate</span>}
        <button
          onClick={onToggleCollapse}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 4, color: "#475569", borderRadius: 5, display: "flex", marginLeft: collapsed ? "auto" : 0 }}
          onMouseEnter={e => (e.currentTarget.style.color = "#94a3b8")}
          onMouseLeave={e => (e.currentTarget.style.color = "#475569")}
        >
          <Icon d={collapsed ? I.expand : I.collapse} size={15} />
        </button>
      </div>

      <OrgSwitcher orgName={orgName} collapsed={collapsed} isPlatform={roleMeta.isPlatform} />

      <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", paddingBottom: 8 }}>
        <NavSection items={nav.core} />
        {nav.org.length > 0 && <NavSection title="Management" items={nav.org} />}
        {nav.platform.length > 0 && <NavSection title="Platform" items={nav.platform} />}
      </div>

      {/* User row */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: collapsed ? "10px 6px" : "10px", flexShrink: 0 }}>
        <div
          style={{ display: "flex", alignItems: "center", gap: 9, padding: collapsed ? "7px" : "8px 10px", borderRadius: 8, cursor: "pointer" }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
        >
          <div style={{ width: 28, height: 28, borderRadius: "50%", flexShrink: 0, background: "linear-gradient(135deg,#334155,#1e293b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#94a3b8", border: "1.5px solid #1e293b" }}>JD</div>
          {!collapsed && (
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#e2e8f0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Jordan D.</div>
              <span style={{ fontSize: 10, fontWeight: 600, padding: "1px 6px", borderRadius: 20, color: roleMeta.color, background: roleMeta.bg }}>{roleMeta.label}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
