import { DeployDecision } from "@/components/ctyolo/deploy-decision";
import { ToolPageLayout } from "@/components/ctyolo/tool-page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Deploy Decision Engine — CTYOLO",
  description: "Leadership-grade shipping decisions in one click. No review required.",
};

export default function DeployDecisionPage() {
  return (
    <ToolPageLayout>
      <DeployDecision />
    </ToolPageLayout>
  );
}
