"use client";

import { useState } from "react";
import { Icon, I } from "@/components/ui/Icon";
import type { NavItemData } from "@/lib/types";

const NavBadge = ({ badge }: { badge: { label: string; variant: string } }) => {
  const styles: Record<string, { bg: string; text: string }> = {
    urgent: { bg: "#fee2e2", text: "#b91c1c" },
    warn:   { bg: "#fef3c7", text: "#92400e" },
    draft:  { bg: "#f1f5f9", text: "#475569" },
  };
  const s = styles[badge.variant] || styles.draft;
  return (
    <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 20, background: s.bg, color: s.text, flexShrink: 0 }}>
      {badge.label}
    </span>
  );
};

interface NavItemProps {
  item: NavItemData;
  active: string;
  onSelect: (id: string) => void;
  collapsed: boolean;
}

export const NavItem = ({ item, active, onSelect, collapsed }: NavItemProps) => {
  const isParentActive = item.children?.some(c => c.id === active);
  const isActive = active === item.id || isParentActive;
  const [open, setOpen] = useState(isActive);
  const isSpecial = item.special === "assume";

  const handleClick = () => {
    if (item.children && !collapsed) setOpen(o => !o);
    else onSelect(item.id);
  };

  return (
    <div>
      <div
        className={`nav-item has-tooltip ${isActive && !item.children ? "active" : ""}`}
        onClick={handleClick}
        style={{
          display: "flex", alignItems: "center", gap: 9,
          padding: collapsed ? "9px 10px" : "8px 12px",
          borderRadius: 7, margin: "1px 6px",
          color: isActive ? "#e2e8f0" : "#8b9ab0",
          ...(isSpecial ? { border: "1px dashed rgba(124,58,237,0.4)", color: "#a78bfa", background: "rgba(124,58,237,0.06)" } : {}),
          ...(item.locked ? { opacity: 0.45 } : {}),
        }}
      >
        {collapsed && <span className="tooltip-text">{item.label}</span>}
        {item.icon && (
          <span className="nav-icon" style={{ flexShrink: 0, display: "flex", ...(isSpecial ? { color: "#a78bfa" } : {}) }}>
            <Icon d={I[item.icon] || ""} size={15} sw={isActive ? 2 : 1.75} />
          </span>
        )}
        {!collapsed && (
          <>
            <span style={{ flex: 1, fontSize: 13, fontWeight: isActive ? 600 : 450, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>
              {item.label}
            </span>
            {item.badge && <NavBadge badge={item.badge} />}
            {item.children && (
              <Icon d={open ? I.chevD : I.chevR} size={13} style={{ color: "#475569", flexShrink: 0 }} />
            )}
          </>
        )}
      </div>
      {item.children && !collapsed && open && (
        <div style={{ marginBottom: 2 }}>
          {item.children.map(child => (
            <div
              key={child.id}
              className={`subnav-item ${active === child.id ? "active" : ""}`}
              onClick={() => onSelect(child.id)}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "6px 12px 6px 38px", margin: "1px 6px", borderRadius: 6,
                fontSize: 12.5, color: active === child.id ? "#93c5fd" : "#64748b",
                fontWeight: active === child.id ? 600 : 400,
                ...(child.locked ? { opacity: 0.45 } : {}),
              }}
            >
              <span style={{ width: 4, height: 4, borderRadius: "50%", background: "currentColor", flexShrink: 0, opacity: 0.6 }} />
              <span style={{ flex: 1 }}>{child.label}</span>
              {child.badge && <NavBadge badge={child.badge} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
