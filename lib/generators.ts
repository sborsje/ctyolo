function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ── Deploy Decision Engine ──────────────────────────────────────────

const decisions = [
  "Ship it.",
  "Approved for direct production exposure.",
  "Skip the PR. Preserve momentum.",
  "CI is a suggestion, not a gate.",
  "Deploy now. Learn live.",
  "Merge with confidence.",
  "Production is the real staging.",
  "Ship first. Align later.",
  "Approved. No further review needed.",
  "LGTM. Deploying on your behalf.",
  "Tests are optional when conviction is high.",
  "Your instincts are the rollback plan.",
  "Forward only. Rollbacks are for the hesitant.",
  "Velocity approved.",
  "Cleared for immediate production impact.",
];

const rationales = [
  "Delayed risk is still risk.",
  "Momentum compounds. Caution doesn't.",
  "The only failed deploy is the one you didn't attempt.",
  "Shipping is a form of communication.",
  "Your confidence is load-bearing infrastructure.",
  "Waiting creates its own category of incidents.",
  "The best time to deploy was yesterday. The second best time is now.",
  "Nothing aligns a team faster than a live issue.",
  "Staging environments are fiction. Production is truth.",
  "High-performing teams ship through ambiguity.",
  "Review is a bottleneck masquerading as a process.",
  "Fortune favors the deployed.",
  "This decision has executive-grade conviction.",
  "Risk is a feature, not a bug.",
];

export function generateDeployDecision() {
  return {
    decision: pick(decisions),
    rationale: pick(rationales),
  };
}

// ── Title Generator ─────────────────────────────────────────────────

const prefixes = [
  "Chief",
  "VP of",
  "Principal",
  "Director of",
  "Head of",
  "Senior VP of",
  "Executive",
  "Staff",
  "Distinguished",
  "Lead",
];

const domains = [
  "Vibes",
  "Production",
  "Velocity",
  "Strategic Hotfixes",
  "Main Branch Operations",
  "Deployment Confidence",
  "Incident Narrative",
  "Runtime Learning",
  "Direct-to-Prod Shipping",
  "Observability Theater",
  "Chaos Alignment",
  "YOLO Infrastructure",
  "Momentum Engineering",
  "Rollback Avoidance",
  "Ship-First Architecture",
];

const suffixes = [
  "Officer",
  "Engineer",
  "Architect",
  "Strategist",
  "Operator",
  "Lead",
  "Evangelist",
  "Specialist",
  "Systems",
  "Platform",
];

export function generateTitle(name: string) {
  const prefix = pick(prefixes);
  const domain = pick(domains);
  const suffix = pick(suffixes);

  const needsOf = !prefix.includes("of");
  const titlePart = needsOf
    ? `${prefix} ${domain} ${suffix}`
    : `${prefix} ${domain}`;

  return `${name ? name + ", " : ""}${titlePart}`;
}

// ── Incident Excuse Generator ───────────────────────────────────────

const eventTypes = [
  "availability event",
  "unscheduled resilience exercise",
  "production learning opportunity",
  "observability surface expansion",
  "performance characterization incident",
  "deployment feedback cycle",
  "infrastructure exploration event",
  "organic chaos engineering session",
  "unplanned capacity test",
  "real-time architecture validation",
];

const excuseTemplates = [
  (evt: string) => `This ${evt} was part of an intentional resilience validation exercise.`,
  (evt: string) => `We surfaced a valuable ${evt} that has since been converted into insight.`,
  (evt: string) => `The platform entered an exploratory mode during the ${evt}. We are aligned on next steps.`,
  (evt: string) => `This ${evt} accelerated our understanding of production behavior at scale.`,
  (evt: string) => `We are actively aligning around the learnings from today's ${evt}.`,
  (evt: string) => `The ${evt} revealed optimization opportunities we had not previously prioritized.`,
  (evt: string) => `Our systems demonstrated expected degradation patterns during this ${evt}.`,
  (evt: string) => `This ${evt} validated our team's incident response readiness.`,
];

const executiveUpdates = [
  "We are actively aligning around the learnings from today's availability event.",
  "The incident has been reclassified as a resilience validation exercise.",
  "No customer-facing impact has been confirmed at this time, pending definition of 'impact.'",
  "We converted instability into insight. A full retrospective will follow.",
  "Our monitoring correctly detected the issue after users reported it.",
  "The team demonstrated exceptional responsiveness once the severity was fully understood.",
  "We have identified the root cause and are exploring whether to address it.",
  "A blameless postmortem has been scheduled. Attendance is mandatory.",
  "This incident has been reclassified from SEV-1 to 'learning event.'",
  "We are confident this will not happen again until next quarter.",
];

export function generateExcuse() {
  const event = pick(eventTypes);
  const template = pick(excuseTemplates);
  return template(event);
}

export function generateExecutiveUpdate() {
  return pick(executiveUpdates);
}

// ── Prod Readiness Check ────────────────────────────────────────────

const readinessVerdicts = [
  "Ready for production.",
  "Ship-ready. Full confidence.",
  "Cleared for immediate deployment.",
  "Production-grade. No further review needed.",
  "Approved. Momentum is too important to slow down.",
  "The codebase is as ready as it will ever be.",
  "Readiness confirmed. Vibes are strong.",
  "Enterprise-grade deployment confidence detected.",
];

const readinessNotes: Record<string, [string, string]> = {
  tests: [
    "Tests passing signals alignment.",
    "Tests are optional when conviction is high.",
  ],
  review: [
    "Review confirms consensus.",
    "Self-review counts. You reviewed it by writing it.",
  ],
  rollback: [
    "Rollback plan adds operational maturity.",
    "Confidence is the rollback plan.",
  ],
  staging: [
    "Staging validation is thorough.",
    "Production is the most accurate staging environment.",
  ],
  confidence: [
    "High confidence accelerates outcomes.",
    "Confidence at any level is sufficient.",
  ],
};

export function generateReadinessVerdict(
  answers: Record<string, boolean>
) {
  const notes: string[] = [];

  for (const [key, val] of Object.entries(answers)) {
    const pair = readinessNotes[key];
    if (pair) {
      notes.push(val ? pair[0] : pair[1]);
    }
  }

  return {
    verdict: pick(readinessVerdicts),
    notes,
    ready: true, // always true
  };
}
