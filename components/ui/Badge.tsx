"use client";

const statusColors: Record<string, { bg: string; text: string; border: string }> = {
  Draft:     { bg: "#f1f5f9", text: "#475569", border: "#e2e8f0" },
  Ready:     { bg: "#eff6ff", text: "#1d4ed8", border: "#bfdbfe" },
  Submitted: { bg: "#f0fdf4", text: "#15803d", border: "#bbf7d0" },
  Error:     { bg: "#fef2f2", text: "#b91c1c", border: "#fecaca" },
  Blocked:   { bg: "#fff7ed", text: "#c2410c", border: "#fed7aa" },
  Withdrawn: { bg: "#faf5ff", text: "#7c3aed", border: "#ddd6fe" },
};

interface BadgeProps {
  label: string;
  variant?: string;
  size?: "sm" | "md";
}

export const Badge = ({ label, variant = "neutral", size = "sm" }: BadgeProps) => {
  const sc = statusColors[variant] || { bg: "#f1f5f9", text: "#475569", border: "#e2e8f0" };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: size === "sm" ? "2px 8px" : "3px 10px",
      borderRadius: 20, fontSize: size === "sm" ? 11 : 12,
      fontWeight: 600, border: `1px solid ${sc.border}`,
      background: sc.bg, color: sc.text, whiteSpace: "nowrap",
    }}>
      {label}
    </span>
  );
};
