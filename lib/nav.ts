import type { Role, RoleMeta, NavItemData } from "./types";

export const ROLE_META: Record<Role, RoleMeta> = {
  GLOBAL_ADMIN:  { label: "Global Admin",  color: "#7c3aed", bg: "rgba(124,58,237,0.12)", isPlatform: true  },
  SUPPORT_AGENT: { label: "Support Agent", color: "#0891b2", bg: "rgba(8,145,178,0.12)",  isPlatform: true, readOnly: true },
  ORG_OWNER:     { label: "Org Owner",     color: "#0d9488", bg: "rgba(13,148,136,0.12)", isPlatform: false },
  ORG_ADMIN:     { label: "Org Admin",     color: "#2563eb", bg: "rgba(37,99,235,0.12)",  isPlatform: false },
  ORG_MEMBER:    { label: "Member",        color: "#475569", bg: "rgba(71,85,105,0.12)",  isPlatform: false },
  ORG_VIEWER:    { label: "Viewer",        color: "#475569", bg: "rgba(71,85,105,0.08)",  isPlatform: false },
};

export const buildNav = (role: Role, assumedOrg: boolean) => {
  const isPlatform = ROLE_META[role]?.isPlatform;
  const canManageOrg = ["ORG_OWNER", "ORG_ADMIN"].includes(role);

  const core: NavItemData[] = [
    { id: "executive",  label: "Executive",    icon: "dashboard",  badge: null },
    { id: "manifests",  label: "Manifests",    icon: "manifests",  badge: { label: "12", variant: "draft" } },
    { id: "queue",      label: "Action Queue", icon: "queue",      badge: { label: "3",  variant: "urgent" } },
    { id: "compliance", label: "Compliance",   icon: "compliance", badge: null },
    {
      id: "analytics", label: "Analytics", icon: "analytics", badge: null,
      children: [
        { id: "analytics-overview", label: "Overview" },
        { id: "analytics-trends",   label: "Trends" },
        { id: "analytics-risk",     label: "Manifests at Risk", badge: { label: "4", variant: "warn" } },
      ],
    },
    { id: "activity", label: "Activity", icon: "activity", badge: null },
    { id: "docs",     label: "Docs",     icon: "docs",     badge: null },
  ];

  const org: NavItemData[] = canManageOrg ? [
    {
      id: "org-settings", label: "Org Settings", icon: "settings", badge: null,
      children: [
        { id: "settings-members",  label: "Members" },
        { id: "settings-billing",  label: "Billing" },
        { id: "settings-rulesets", label: "Rulesets" },
        { id: "settings-security", label: "Security", locked: role !== "ORG_OWNER" },
      ],
    },
    { id: "org-users", label: "Users", icon: "users", badge: null },
  ] : [];

  const platform: NavItemData[] = isPlatform ? [
    { id: "organizations",  label: "Organizations",  icon: "building",  badge: null },
    { id: "platform-users", label: "Platform Users", icon: "userCog",   badge: null },
    ...(!assumedOrg ? [{ id: "assume-org", label: "Assume Org…", icon: "assume", badge: null, special: "assume" }] : []),
  ] : [];

  return { core, org, platform };
};

export const PAGE_META: Record<string, string> = {
  executive: "Executive Dashboard",
  manifests: "Manifests",
  queue: "Action Queue",
  compliance: "Compliance",
  "analytics-overview": "Overview",
  "analytics-trends": "Trends",
  "analytics-risk": "Manifests at Risk",
  activity: "Activity",
  docs: "Documentation",
  "org-settings": "Org Settings",
  "settings-members": "Members",
  "settings-billing": "Billing",
  "settings-rulesets": "Rulesets",
  "settings-security": "Security",
  "org-users": "Users",
  organizations: "Organizations",
  "platform-users": "Platform Users",
  "assume-org": "Assume Organization",
};

export const PAGE_CRUMBS: Record<string, string[]> = {
  "analytics-overview": ["Analytics"],
  "analytics-trends": ["Analytics"],
  "analytics-risk": ["Analytics"],
  "settings-members": ["Org Settings"],
  "settings-billing": ["Org Settings"],
  "settings-rulesets": ["Org Settings"],
  "settings-security": ["Org Settings"],
  organizations: ["Platform"],
  "platform-users": ["Platform"],
  "assume-org": ["Platform"],
};

export const PAGE_ACTION: Record<string, { label: string; primary: boolean }> = {
  manifests: { label: "New manifest", primary: true },
  "org-users": { label: "Invite user", primary: true },
  organizations: { label: "New org", primary: true },
};
