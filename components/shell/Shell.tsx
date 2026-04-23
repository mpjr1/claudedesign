"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { MobileDrawer } from "./MobileDrawer";
import { TopHeader } from "./TopHeader";
import { BottomTabBar } from "./BottomTabBar";
import { AssumedOrgBanner } from "./AssumedOrgBanner";
import { TweaksPanel } from "./TweaksPanel";
import { ExecutivePage } from "@/components/pages/ExecutivePage";
import { ManifestsPage } from "@/components/pages/ManifestsPage";
import { AnalyticsRiskPage } from "@/components/pages/AnalyticsRiskPage";
import { MembersPage } from "@/components/pages/MembersPage";
import { QueuePage } from "@/components/pages/QueuePage";
import { BillingPage } from "@/components/pages/BillingPage";
import { AssumeOrgPage } from "@/components/pages/AssumeOrgPage";
import { ROLE_META, PAGE_META, PAGE_CRUMBS } from "@/lib/nav";
import type { TweakValues, PageProps } from "@/lib/types";

const TWEAK_DEFAULTS: TweakValues = {
  role: "ORG_ADMIN",
  orgState: "active",
  assumedOrg: false,
  sidebarCollapsed: false,
  activePage: "settings-members",
  forceViewport: "auto",
};

const PageContent = ({ activePage, ...props }: { activePage: string } & PageProps) => {
  if (activePage === "executive")        return <ExecutivePage {...props} />;
  if (activePage === "manifests")        return <ManifestsPage {...props} />;
  if (activePage === "analytics-risk")   return <AnalyticsRiskPage {...props} />;
  if (activePage === "settings-members") return <MembersPage {...props} />;
  if (activePage === "queue")            return <QueuePage {...props} />;
  if (activePage === "settings-billing") return <BillingPage {...props} />;
  if (activePage === "assume-org")       return <AssumeOrgPage {...props} />;

  const title = PAGE_META[activePage] || activePage;
  return (
    <div style={{ padding: props.isMobile ? "16px 16px 80px" : "24px", color: "#94a3b8", fontSize: 13 }}>
      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "40px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#374151", marginBottom: 6 }}>{title}</div>
        <div style={{ fontSize: 12, color: "#94a3b8" }}>This surface is not yet detailed in this prototype.</div>
      </div>
    </div>
  );
};

export const Shell = () => {
  const [values, setValues] = useState<TweakValues>(() => {
    if (typeof window === "undefined") return TWEAK_DEFAULTS;
    try {
      const saved = JSON.parse(localStorage.getItem("portusgate_shell_v2") || "{}");
      return { ...TWEAK_DEFAULTS, ...saved };
    } catch { return TWEAK_DEFAULTS; }
  });
  const [tweaksVisible, setTweaksVisible] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(1280);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const fn = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === "__activate_edit_mode")   setTweaksVisible(true);
      if (e.data?.type === "__deactivate_edit_mode") setTweaksVisible(false);
    };
    window.addEventListener("message", handler);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", handler);
  }, []);

  const onChange = (key: keyof TweakValues, val: TweakValues[keyof TweakValues]) => {
    setValues(v => {
      const next = { ...v, [key]: val };
      localStorage.setItem("portusgate_shell_v2", JSON.stringify(next));
      window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { [key]: val } }, "*");
      return next;
    });
  };

  const isMobile = values.forceViewport === "mobile" || (values.forceViewport === "auto" && windowWidth < 768);
  const orgName  = values.assumedOrg ? "Acme Logistics" : "Harbor Freight Co.";
  const roleMeta = ROLE_META[values.role];
  const isPlatform = roleMeta?.isPlatform;
  const isReadOnly = roleMeta?.readOnly;
  const canWrite = !isReadOnly && values.orgState !== "billing-blocked";

  const pageProps: PageProps = {
    role: values.role,
    orgState: values.orgState,
    assumedOrg: values.assumedOrg,
    isMobile,
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {values.assumedOrg && isPlatform && (
        <AssumedOrgBanner role={values.role} orgName={orgName} onRelease={() => onChange("assumedOrg", false)} />
      )}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {!isMobile && (
          <Sidebar
            role={values.role}
            activePage={values.activePage}
            onSelect={id => onChange("activePage", id)}
            collapsed={values.sidebarCollapsed}
            onToggleCollapse={() => onChange("sidebarCollapsed", !values.sidebarCollapsed)}
            assumedOrg={values.assumedOrg}
            orgName={orgName}
          />
        )}
        {isMobile && (
          <MobileDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            role={values.role}
            activePage={values.activePage}
            onSelect={id => onChange("activePage", id)}
            orgName={orgName}
            assumedOrg={values.assumedOrg}
          />
        )}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <TopHeader
            activePage={values.activePage}
            onMenuOpen={() => setDrawerOpen(true)}
            isMobile={isMobile}
            canWrite={canWrite}
          />
          {/* Page title strip (desktop) */}
          {!isMobile && (
            <div style={{ padding: "16px 24px 0", background: "#f8fafc", borderBottom: "1px solid #e8ecf0", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12, paddingBottom: 14 }}>
                <h1 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", letterSpacing: "-0.04em", lineHeight: 1, flex: 1 }}>
                  {PAGE_META[values.activePage] || values.activePage}
                </h1>
                {values.assumedOrg && <span style={{ fontSize: 12, color: "#94a3b8" }}>Org context: <strong style={{ color: "#64748b" }}>{orgName}</strong></span>}
                {isReadOnly && <span style={{ fontSize: 11, fontWeight: 600, color: "#0891b2", background: "rgba(8,145,178,0.08)", border: "1px solid rgba(8,145,178,0.2)", padding: "2px 10px", borderRadius: 20 }}>Read-only session</span>}
              </div>
            </div>
          )}
          <div style={{ flex: 1, overflowY: "auto" }}>
            <PageContent activePage={values.activePage} {...pageProps} />
          </div>
        </div>
      </div>
      {isMobile && <BottomTabBar activePage={values.activePage} onSelect={id => onChange("activePage", id)} />}

      {/* Tweaks toggle button */}
      <button
        onClick={() => setTweaksVisible(v => !v)}
        style={{ position: "fixed", bottom: isMobile ? 72 : 20, left: 20, zIndex: 999, background: "#0f172a", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}
      >
        {tweaksVisible ? "Hide tweaks" : "Tweaks"}
      </button>

      <TweaksPanel visible={tweaksVisible} values={values} onChange={onChange} />
    </div>
  );
};
