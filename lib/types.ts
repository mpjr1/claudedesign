export type Role =
  | "GLOBAL_ADMIN"
  | "SUPPORT_AGENT"
  | "ORG_OWNER"
  | "ORG_ADMIN"
  | "ORG_MEMBER"
  | "ORG_VIEWER";

export type OrgState = "active" | "billing-blocked" | "restricted" | "onboarding";

export interface RoleMeta {
  label: string;
  color: string;
  bg: string;
  isPlatform: boolean;
  readOnly?: boolean;
}

export interface NavBadgeData {
  label: string;
  variant: "urgent" | "warn" | "draft";
}

export interface NavChild {
  id: string;
  label: string;
  badge?: NavBadgeData;
  locked?: boolean;
}

export interface NavItemData {
  id: string;
  label: string;
  icon: string;
  badge?: NavBadgeData | null;
  children?: NavChild[];
  special?: string;
  locked?: boolean;
}

export interface TweakValues {
  role: Role;
  orgState: OrgState;
  assumedOrg: boolean;
  sidebarCollapsed: boolean;
  activePage: string;
  forceViewport: "auto" | "desktop" | "mobile";
}

export interface PageProps {
  role: Role;
  orgState: OrgState;
  assumedOrg: boolean;
  isMobile: boolean;
}
