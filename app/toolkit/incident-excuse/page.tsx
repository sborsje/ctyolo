import { IncidentExcuse } from "@/components/ctyolo/incident-excuse";
import { ToolPageLayout } from "@/components/ctyolo/tool-page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Incident Excuse Generator — CTYOLO",
  description: "Transform outages into resilience validation events with postmortem-ready language.",
};

export default function IncidentExcusePage() {
  return (
    <ToolPageLayout>
      <IncidentExcuse />
    </ToolPageLayout>
  );
}
