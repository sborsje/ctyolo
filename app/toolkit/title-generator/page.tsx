import { TitleGenerator } from "@/components/ctyolo/title-generator";
import { ToolPageLayout } from "@/components/ctyolo/tool-page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Title Generator — CTYOLO",
  description: "Generate executive-grade engineering titles that reflect your actual responsibilities.",
};

export default function TitleGeneratorPage() {
  return (
    <ToolPageLayout>
      <TitleGenerator />
    </ToolPageLayout>
  );
}
