import { createFileRoute } from "@tanstack/react-router";
import { CrmHero } from "@/components/crm/CrmHero";
import { CrmPainPoints } from "@/components/crm/CrmPainPoints";
import { CrmPlatformOverview } from "@/components/crm/CrmPlatformOverview";
import { CrmAutomationScenarios } from "@/components/crm/CrmAutomationScenarios";
import { CrmWhoItsFor } from "@/components/crm/CrmWhoItsFor";
import { CrmClosingCta } from "@/components/crm/CrmClosingCta";

export const Route = createFileRoute("/crm")({
  head: () => ({
    meta: [
      { title: "AutomateMe CRM | Marketing, Sales & Automation in One Place" },
      {
        name: "description",
        content:
          "Manage your leads, marketing, sales, and customer communication in one place. AutomateMe CRM simplifies the day-to-day work of running a service-based business.",
      },
      {
        property: "og:title",
        content: "AutomateMe CRM | Marketing, Sales & Automation in One Place",
      },
      {
        property: "og:description",
        content:
          "Bring your leads, marketing, sales, and customer management together in one platform. Automate follow-up, scheduling, and communication without juggling software.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CrmPage,
});

function CrmPage() {
  return (
    <div className="page-aura relative">
      <CrmHero />
      <CrmPainPoints />
      <CrmPlatformOverview />
      <CrmAutomationScenarios />
      <CrmWhoItsFor />
      <CrmClosingCta />
    </div>
  );
}
