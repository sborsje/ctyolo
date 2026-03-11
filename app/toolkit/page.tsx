import { DeployDecision } from "@/components/ctyolo/deploy-decision";
import { ConfidenceScorer } from "@/components/ctyolo/confidence-scorer";
import { TitleGenerator } from "@/components/ctyolo/title-generator";
import { IncidentExcuse } from "@/components/ctyolo/incident-excuse";
import { ReadinessCheck } from "@/components/ctyolo/readiness-check";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Toolkit — CTYOLO",
  description:
    "Executive-grade vibecoding infrastructure for modern engineering leadership.",
};

export default function ToolkitPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-12 text-center">
        <div className="mb-4 inline-block rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs text-muted">
          Production-first validation workflows
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          CTYOLO Toolkit
        </h1>
        <p className="mt-3 text-muted">
          Executive-grade vibecoding infrastructure for modern engineering
          leadership.
        </p>
      </div>

      <div className="space-y-6">
        <DeployDecision />
        <ConfidenceScorer />
        <TitleGenerator />
        <IncidentExcuse />
        <ReadinessCheck />
      </div>
    </div>
  );
}
