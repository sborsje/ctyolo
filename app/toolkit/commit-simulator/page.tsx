import { CommitSimulator } from "@/components/ctyolo/commit-simulator";
import { ToolPageLayout } from "@/components/ctyolo/tool-page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Commit to Main Simulator — CTYOLO",
  description:
    "Experience the thrill of pushing directly to production in a cinematic deployment sequence.",
};

export default function CommitSimulatorPage() {
  return (
    <ToolPageLayout>
      <CommitSimulator />
    </ToolPageLayout>
  );
}
