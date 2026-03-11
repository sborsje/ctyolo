import { ReadinessCheck } from "@/components/ctyolo/readiness-check";
import { ToolPageLayout } from "@/components/ctyolo/tool-page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prod Readiness Check — CTYOLO",
  description: "A comprehensive checklist that always confirms what you already knew: ship it.",
};

export default function ReadinessCheckPage() {
  return (
    <ToolPageLayout>
      <ReadinessCheck />
    </ToolPageLayout>
  );
}
