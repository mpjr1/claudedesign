"use client";

import { Icon, I } from "@/components/ui/Icon";
import type { Role } from "@/lib/types";

interface AssumedOrgBannerProps {
  role: Role;
  orgName: string;
  onRelease: () => void;
}

export const AssumedOrgBanner = ({ role, orgName, onRelease }: AssumedOrgBannerProps) => {
  const isSupport = role === "SUPPORT_AGENT";
  return (
    <div style={{ background: isSupport ? "#0c4a6e" : "#2e1065", borderBottom: `1px solid ${isSupport ? "#0284c7" : "#7c3aed"}`, padding: "8px 16px", display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 500, color: isSupport ? "#bae6fd" : "#ddd6fe", flexShrink: 0 }}>
      <Icon d={I.alert} size={14} style={{ color: isSupport ? "#38bdf8" : "#a78bfa", flexShrink: 0 }} />
      <span style={{ flex: 1 }}>
        {isSupport ? "Support session" : "Assumed context"} — viewing as <strong style={{ color: "#fff" }}>{orgName}</strong>
        {isSupport && <span style={{ marginLeft: 6, opacity: 0.7 }}>(read-only)</span>}
      </span>
      <button
        onClick={onRelease}
        style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "inherit", borderRadius: 5, padding: "2px 10px", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}
      >
        Release
      </button>
    </div>
  );
};
