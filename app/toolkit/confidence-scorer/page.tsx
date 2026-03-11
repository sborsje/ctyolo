import { ConfidenceScorer } from "@/components/ctyolo/confidence-scorer";
import { ToolPageLayout } from "@/components/ctyolo/tool-page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Commit Confidence Scorer — CTYOLO",
  description: "Evaluate the production-readiness of any commit message with scientific confidence.",
};

export default function ConfidenceScorerPage() {
  return (
    <ToolPageLayout>
      <ConfidenceScorer />
    </ToolPageLayout>
  );
}
