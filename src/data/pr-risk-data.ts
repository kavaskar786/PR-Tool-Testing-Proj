// PR Risk Heatmap Data Types and Mock Data

export interface PRRiskData {
  prId: string;
  prNumber: number;
  title: string;
  author: string;
  risks: {
    security: number; // 0-3
    performance: number;
    scope: number;
    tests: number;
    complexity: number;
  };
  details: {
    security: string[];
    performance: string[];
    scope: string[];
    tests: string[];
    complexity: string[];
  };
}

export const riskDimensions = [
  { id: "security", label: "Security" },
  { id: "performance", label: "Performance" },
  { id: "scope", label: "Scope" },
  { id: "tests", label: "Tests" },
  { id: "complexity", label: "Complexity" },
] as const;

export type RiskDimension = (typeof riskDimensions)[number]["id"];

// Risk level labels
export const riskLevels = {
  0: { label: "Safe", color: "#10b981" }, // emerald-500
  1: { label: "Low", color: "#22c55e" }, // green-500
  2: { label: "Medium", color: "#eab308" }, // yellow-500
  3: { label: "High", color: "#ef4444" }, // red-500
} as const;

// Mock PR Risk Data
export const mockPRRisks: PRRiskData[] = [
  {
    prId: "PR-124",
    prNumber: 124,
    title: "feat: add user authentication flow",
    author: "alice",
    risks: {
      security: 3,
      performance: 2,
      scope: 3,
      tests: 3,
      complexity: 2,
    },
    details: {
      security: [
        "Auth middleware modified",
        "Password hashing logic changed",
        "Session token handling updated",
      ],
      performance: ["New database query added", "Potential N+1 in user lookup"],
      scope: [
        "authMiddleware.ts not linked to REQ-123",
        "New feature added without requirement",
      ],
      tests: [
        "No tests for auth flow",
        "Coverage dropped by 6%",
        "Critical path untested",
      ],
      complexity: ["15 files changed", "Cyclomatic complexity +8"],
    },
  },
  {
    prId: "PR-125",
    prNumber: 125,
    title: "fix: button alignment on dashboard",
    author: "bob",
    risks: {
      security: 0,
      performance: 0,
      scope: 0,
      tests: 1,
      complexity: 0,
    },
    details: {
      security: [],
      performance: [],
      scope: [],
      tests: ["Minor CSS change, test optional"],
      complexity: [],
    },
  },
  {
    prId: "PR-126",
    prNumber: 126,
    title: "refactor: optimize database queries",
    author: "charlie",
    risks: {
      security: 1,
      performance: 3,
      scope: 2,
      tests: 2,
      complexity: 3,
    },
    details: {
      security: ["Database access patterns changed"],
      performance: [
        "Query optimization may break caching",
        "Index usage changed",
        "Connection pool modified",
      ],
      scope: ["Refactor touches multiple modules"],
      tests: ["Integration tests need update"],
      complexity: [
        "28 files changed",
        "Core data layer modified",
        "Cognitive complexity +15",
      ],
    },
  },
  {
    prId: "PR-127",
    prNumber: 127,
    title: "feat: add export to PDF functionality",
    author: "diana",
    risks: {
      security: 2,
      performance: 2,
      scope: 1,
      tests: 1,
      complexity: 1,
    },
    details: {
      security: ["File generation endpoint added"],
      performance: ["PDF generation may be CPU intensive"],
      scope: ["Linked to REQ-456"],
      tests: ["Unit tests added, integration pending"],
      complexity: ["8 files changed"],
    },
  },
  {
    prId: "PR-128",
    prNumber: 128,
    title: "chore: update dependencies",
    author: "eve",
    risks: {
      security: 2,
      performance: 1,
      scope: 0,
      tests: 0,
      complexity: 0,
    },
    details: {
      security: ["lodash updated (CVE patched)", "axios minor version bump"],
      performance: ["Bundle size increased by 2KB"],
      scope: [],
      tests: [],
      complexity: [],
    },
  },
  {
    prId: "PR-129",
    prNumber: 129,
    title: "feat: real-time notifications",
    author: "frank",
    risks: {
      security: 3,
      performance: 3,
      scope: 2,
      tests: 2,
      complexity: 3,
    },
    details: {
      security: [
        "WebSocket connection handling",
        "Token validation on socket",
        "User presence tracking",
      ],
      performance: [
        "Persistent connections",
        "Memory usage per connection",
        "Event broadcast scaling",
      ],
      scope: ["Feature spans multiple services"],
      tests: ["WebSocket testing complex", "E2E tests pending"],
      complexity: [
        "35 files changed",
        "New infrastructure component",
        "State management overhaul",
      ],
    },
  },
];

// Transform data for Nivo heatmap format
export function transformToHeatmapData(prRisks: PRRiskData[]) {
  return prRisks.map((pr) => ({
    id: `#${pr.prNumber}`,
    data: riskDimensions.map((dim) => ({
      x: dim.label,
      y: pr.risks[dim.id],
      prId: pr.prId,
      prNumber: pr.prNumber,
      title: pr.title,
      author: pr.author,
      dimension: dim.id,
      details: pr.details[dim.id],
    })),
  }));
}

// Calculate overall risk score with weights
export function calculateOverallRisk(risks: PRRiskData["risks"]): number {
  const weights = {
    security: 0.3,
    performance: 0.15,
    scope: 0.2,
    tests: 0.2,
    complexity: 0.15,
  };

  return Object.entries(risks).reduce((total, [key, value]) => {
    return total + weights[key as keyof typeof weights] * value;
  }, 0);
}
