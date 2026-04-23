"use client";

import { Icon, I } from "@/components/ui/Icon";
import { NavItem } from "./NavItem";
import { buildNav, ROLE_META } from "@/lib/nav";
import type { Role } from "@/lib/types";

const OrgSwitcher = ({ orgName, isPlatform }: { orgName: string; isPlatform: boolean }) => (
  <div style={{ margin: "8px 10px", padding: "8px 10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{ width: 24, height: 24, borderRadius: 6, flexShrink: 0, background: isPlatform ? "linear-gradient(135deg,#7c3aed,#2563eb)" : "linear-gradient(135deg,#0d9488,#2563eb)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff" }}>
      {orgName[0]}
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: "#e2e8f0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{orgName}</div>
      <div style={{ fontSize: 10, color: "#475569", marginTop: 1 }}>{isPlatform ? "Platform context" : "Organization"}</div>
    </div>
    <Icon d={I.chevD} size={13} style={{ color: "#475569", flexShrink: 0 }} />
  </div>
);

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  role: Role;
  activePage: string;
  onSelect: (id: string) => void;
  orgName: string;
  assumedOrg: boolean;
}

export const MobileDrawer = ({ open, onClose, role, activePage, onSelect, orgName, assumedOrg }: MobileDrawerProps) => {
  const nav = buildNav(role, assumedOrg);
  const roleMeta = ROLE_META[role] || ROLE_META.ORG_MEMBER;

  const handleSelect = (id: string) => { onSelect(id); onClose(); };

  const NavSection = ({ title, items }: { title?: string; items: typeof nav.core }) => (
    <div style={{ marginBottom: 4 }}>
      {title && <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#334155", padding: "10px 18px 4px" }}>{title}</div>}
      {items.map(item => (
        <NavItem key={item.id} item={item} active={activePage} onSelect={handleSelect} collapsed={false} />
      ))}
    </div>
  );

  return (
    <>
      {open && <div className="drawer-overlay" onClick={onClose} />}
      <div className={`drawer ${open ? "open" : ""}`} style={{ background: "#0d1117" }}>
        <div style={{ height: 56, display: "flex", alignItems: "center", padding: "0 14px", borderBottom: "1px solid rgba(255,255,255,0.06)", gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#fff" }}>PG</div>
          <span style={{ flex: 1, fontSize: 15, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.03em" }}>PortusGate</span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#475569", padding: 6, display: "flex" }}>
            <Icon d={I.x} size={18} />
          </button>
        </div>

        <OrgSwitcher orgName={orgName} isPlatform={roleMeta.isPlatform} />

        <div style={{ overflowY: "auto", paddingBottom: 80 }}>
          <NavSection items={nav.core} />
          {nav.org.length > 0 && <NavSection title="Management" items={nav.org} />}
          {nav.platform.length > 0 && <NavSection title="Platform" items={nav.platform} />}
        </div>

        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, borderTop: "1px solid rgba(255,255,255,0.06)", padding: "10px", background: "#0d1117" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 10px", borderRadius: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#334155,#1e293b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#94a3b8" }}>JD</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>Jordan D.</div>
              <span style={{ fontSize: 10, fontWeight: 600, padding: "1px 6px", borderRadius: 20, color: roleMeta.color, background: roleMeta.bg }}>{roleMeta.label}</span>
            </div>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "#475569", padding: 6, display: "flex" }}>
              <Icon d={I.logout} size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
