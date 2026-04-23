"use client";

import { Icon, I } from "@/components/ui/Icon";
import { PAGE_META, PAGE_CRUMBS, PAGE_ACTION } from "@/lib/nav";

interface TopHeaderProps {
  activePage: string;
  onMenuOpen: () => void;
  isMobile: boolean;
  canWrite: boolean;
}

export const TopHeader = ({ activePage, onMenuOpen, isMobile, canWrite }: TopHeaderProps) => {
  const title = PAGE_META[activePage] || activePage;
  const crumbs = PAGE_CRUMBS[activePage] || [];
  const action = PAGE_ACTION[activePage];

  return (
    <div style={{ height: 56, background: "#fff", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: 10, padding: "0 20px", flexShrink: 0 }}>
      {isMobile && (
        <button onClick={onMenuOpen} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, color: "#475569", borderRadius: 6, display: "flex" }}>
          <Icon d={I.menu} size={20} />
        </button>
      )}
      {isMobile && (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 5, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#fff" }}>PG</div>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", letterSpacing: "-0.03em" }}>PortusGate</span>
        </div>
      )}
      {!isMobile && (
        <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1 }}>
          {crumbs.map((c, i) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 13, color: "#94a3b8" }}>{c}</span>
              <Icon d={I.chevR} size={13} style={{ color: "#cbd5e1" }} />
            </span>
          ))}
          <span style={{ fontSize: 14, fontWeight: 600, color: "#0f172a", letterSpacing: "-0.02em" }}>{title}</span>
        </div>
      )}
      <div style={{ flex: isMobile ? 1 : 0 }} />
      <button
        style={{ display: "flex", alignItems: "center", gap: 7, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: isMobile ? "7px" : "6px 12px", color: "#94a3b8", cursor: "pointer", fontSize: 13, transition: "border-color 0.12s", fontFamily: "inherit" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = "#cbd5e1"; e.currentTarget.style.background = "#f1f5f9"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.background = "#f8fafc"; }}
      >
        <Icon d={I.search} size={14} />
        {!isMobile && (
          <>
            <span>Search…</span>
            <kbd style={{ fontSize: 11, color: "#cbd5e1", marginLeft: 4, background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: 4, padding: "1px 5px" }}>⌘K</kbd>
          </>
        )}
      </button>
      <button
        style={{ position: "relative", background: "none", border: "none", cursor: "pointer", padding: 7, color: "#64748b", borderRadius: 8, display: "flex", transition: "color 0.12s,background 0.12s" }}
        onMouseEnter={e => { e.currentTarget.style.color = "#0f172a"; e.currentTarget.style.background = "#f1f5f9"; }}
        onMouseLeave={e => { e.currentTarget.style.color = "#64748b"; e.currentTarget.style.background = "transparent"; }}
      >
        <Icon d={I.bell} size={18} />
        <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, borderRadius: "50%", background: "#ef4444", border: "2px solid #fff" }} />
      </button>
      {action && !isMobile && (
        <button
          style={{ background: canWrite ? "#2563eb" : "#e2e8f0", color: canWrite ? "#fff" : "#94a3b8", border: "none", borderRadius: 8, padding: "7px 16px", fontSize: 13, fontWeight: 600, cursor: canWrite ? "pointer" : "not-allowed", fontFamily: "inherit", transition: "background 0.12s", pointerEvents: canWrite ? "auto" : "none" }}
          onMouseEnter={e => { if (canWrite) e.currentTarget.style.background = "#1d4ed8"; }}
          onMouseLeave={e => { if (canWrite) e.currentTarget.style.background = "#2563eb"; }}
        >
          + {action.label}
        </button>
      )}
      {isMobile && (
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#334155,#1e293b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#94a3b8", border: "2px solid #e2e8f0", flexShrink: 0 }}>JD</div>
      )}
    </div>
  );
};
