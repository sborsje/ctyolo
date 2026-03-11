interface ScoreResult {
  confidence: number;
  signals: string[];
  verdict: string;
  badges: string[];
}

const highConfidenceKeywords = [
  "fix",
  "hotfix",
  "final",
  "temp",
  "oops",
  "wip",
  "yolo",
  "whatever",
  "stuff",
  "things",
  "misc",
  "quick",
  "hack",
  "asap",
  "just",
  "idk",
  "lol",
  "plz",
  "pls",
  "brb",
  "done",
  "works",
  "try",
  "maybe",
];

const lowConfidenceKeywords = [
  "refactor",
  "test",
  "tests",
  "documentation",
  "docs",
  "cleanup",
  "lint",
  "review",
  "ticket",
  "jira",
  "issue",
  "PR",
  "pull request",
  "migration",
  "rollback",
  "revert",
  "careful",
  "safety",
];

const verdicts: Record<string, string> = {
  legendary: "This commit radiates executive energy.",
  high: "Production-grade confidence. Ship immediately.",
  medium: "Acceptable velocity. Consider removing detail.",
  low: "Suspiciously cautious. Are you okay?",
  critical: "This commit message suggests process adherence. Seek help.",
};

const allBadges = {
  short: "Brevity Leader",
  vague: "Strategic Ambiguity",
  urgent: "Production Urgency",
  emotional: "Emotionally Committed",
  noTicket: "Ticket-Free Zone",
  yolo: "YOLO Certified",
  cautious: "Suspiciously Cautious",
  detailed: "Over-Documented",
  tested: "Test-Encumbered",
  wip: "Work in Progress Forever",
  classic: "Classic Fix Energy",
};

export function scoreCommitMessage(message: string): ScoreResult {
  const lower = message.toLowerCase().trim();
  const words = lower.split(/\s+/);
  const signals: string[] = [];
  const badges: string[] = [];
  let score = 70;

  // Shorter messages = higher confidence
  if (words.length <= 1) {
    score += 25;
    signals.push("extreme brevity");
    badges.push(allBadges.short);
  } else if (words.length <= 3) {
    score += 15;
    signals.push("low specificity");
    badges.push(allBadges.vague);
  } else if (words.length > 10) {
    score -= 15;
    signals.push("excessive documentation instinct");
    badges.push(allBadges.detailed);
  }

  // High-confidence keyword matches
  const highMatches = highConfidenceKeywords.filter((kw) =>
    lower.includes(kw)
  );
  if (highMatches.length > 0) {
    score += highMatches.length * 5;
    if (lower.includes("fix")) {
      signals.push("fix energy detected");
      badges.push(allBadges.classic);
    }
    if (lower.includes("yolo") || lower.includes("whatever")) {
      signals.push("maximum deployment conviction");
      badges.push(allBadges.yolo);
    }
    if (lower.includes("wip")) {
      signals.push("permanent work-in-progress commitment");
      badges.push(allBadges.wip);
    }
    if (lower.includes("oops") || lower.includes("lol")) {
      signals.push("emotionally committed");
      badges.push(allBadges.emotional);
    }
  }

  // Low-confidence keyword matches
  const lowMatches = lowConfidenceKeywords.filter((kw) =>
    lower.includes(kw)
  );
  if (lowMatches.length > 0) {
    score -= lowMatches.length * 8;
    if (lower.includes("test")) {
      signals.push("test dependency detected");
      badges.push(allBadges.tested);
    }
    if (lower.includes("refactor") && lower.includes("test")) {
      signals.push("refactor with tests — suspiciously cautious");
      badges.push(allBadges.cautious);
    }
  }

  // No ticket reference = good
  const hasTicket = /[A-Z]+-\d+/.test(message) || lower.includes("ticket");
  if (!hasTicket) {
    score += 5;
    badges.push(allBadges.noTicket);
  }

  // Exclamation marks show urgency
  if (message.includes("!")) {
    score += 3;
    signals.push("production urgency");
    badges.push(allBadges.urgent);
  }

  // Clamp score
  score = Math.max(5, Math.min(100, score));

  // Determine verdict
  let verdict: string;
  if (score >= 95) verdict = verdicts.legendary;
  else if (score >= 80) verdict = verdicts.high;
  else if (score >= 60) verdict = verdicts.medium;
  else if (score >= 40) verdict = verdicts.low;
  else verdict = verdicts.critical;

  if (signals.length === 0) {
    signals.push("baseline confidence");
  }

  return { confidence: score, signals, verdict, badges };
}
