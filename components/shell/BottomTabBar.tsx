"use client";

import { Icon, I } from "@/components/ui/Icon";

const tabs = [
  { id: "executive",      label: "Dashboard", icon: "dashboard" },
  { id: "manifests",      label: "Manifests", icon: "manifests", badge: "12" },
  { id: "queue",          label: "Queue",     icon: "queue",     badge: "3", urgent: true },
  { id: "compliance",     label: "Comply",    icon: "compliance" },
  { id: "analytics-risk", label: "Risk",      icon: "analytics" },
];

interface BottomTabBarProps {
  activePage: string;
  onSelect: (id: string) => void;
}

export const BottomTabBar = ({ activePage, onSelect }: BottomTabBarProps) => (
  <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: "1px solid #e2e8f0", display: "flex", zIndex: 30, paddingBottom: "env(safe-area-inset-bottom,0px)" }}>
    {tabs.map(tab => {
      const isActive = activePage === tab.id || activePage.startsWith(tab.id.split("-")[0]);
      return (
        <button
          key={tab.id}
          className={`tab-bar-item ${isActive ? "active" : ""}`}
          onClick={() => onSelect(tab.id)}
          style={{ flex: 1, background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "8px 4px", gap: 3, color: isActive ? "#2563eb" : "#94a3b8", fontFamily: "inherit", position: "relative" }}
        >
          {tab.badge && (
            <span style={{ position: "absolute", top: 6, left: "calc(50% + 6px)", minWidth: 15, height: 15, borderRadius: 20, fontSize: 9, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 3px", background: (tab as { urgent?: boolean }).urgent ? "#ef4444" : "#2563eb", color: "#fff" }}>
              {tab.badge}
            </span>
          )}
          <Icon d={I[tab.icon] || ""} size={20} sw={isActive ? 2.2 : 1.75} />
          <span style={{ fontSize: 10, fontWeight: isActive ? 700 : 500 }}>{tab.label}</span>
        </button>
      );
    })}
  </div>
);
