import type { Edge, Node } from "@xyflow/react";

// Node data types
export interface RequirementData {
  id: string;
  title: string;
  description: string;
  status: "covered" | "partial" | "missing";
}

export interface FileData {
  id: string;
  path: string;
  name: string;
  functionCount: number;
}

export interface FunctionData {
  id: string;
  name: string;
  startLine: number;
  endLine: number;
}

export interface PullRequestData {
  id: string;
  number: number;
  title: string;
  url: string;
  status: "open" | "merged" | "closed";
}

// Sample Requirements
export const requirements: RequirementData[] = [
  {
    id: "REQ-001",
    title: "User Authentication",
    description: "Users must be able to login with email/password",
    status: "covered",
  },
  {
    id: "REQ-002",
    title: "Dashboard Analytics",
    description: "Display key metrics on the dashboard",
    status: "partial",
  },
  {
    id: "REQ-003",
    title: "Export Reports",
    description: "Allow users to export data as PDF/CSV",
    status: "missing",
  },
];

// Sample Files (functionCount = number of functions linked to requirements)
export const files: FileData[] = [
  {
    id: "FILE-001",
    path: "src/auth/login.ts",
    name: "login.ts",
    functionCount: 2, // validateCredentials, hashPassword
  },
  {
    id: "FILE-002",
    path: "src/auth/session.ts",
    name: "session.ts",
    functionCount: 1, // createSession
  },
  {
    id: "FILE-003",
    path: "src/dashboard/metrics.ts",
    name: "metrics.ts",
    functionCount: 1, // calculateMetrics
  },
  {
    id: "FILE-004",
    path: "src/utils/helpers.ts",
    name: "helpers.ts",
    functionCount: 0, // no linked functions
  },
];

// Sample Functions
export const functions: FunctionData[] = [
  { id: "FN-001", name: "validateCredentials", startLine: 10, endLine: 45 },
  { id: "FN-002", name: "createSession", startLine: 12, endLine: 28 },
  { id: "FN-003", name: "calculateMetrics", startLine: 22, endLine: 67 },
  { id: "FN-004", name: "formatData", startLine: 5, endLine: 18 },
  { id: "FN-005", name: "hashPassword", startLine: 50, endLine: 72 },
];

// Sample Pull Requests
export const pullRequests: PullRequestData[] = [
  {
    id: "PR-001",
    number: 142,
    title: "feat: add user authentication flow",
    url: "https://github.com/org/repo/pull/142",
    status: "merged",
  },
  {
    id: "PR-002",
    number: 156,
    title: "feat: implement dashboard metrics",
    url: "https://github.com/org/repo/pull/156",
    status: "open",
  },
];

// React Flow Nodes
export const mockNodes: Node[] = [
  // Requirements (Column 1)
  {
    id: "REQ-001",
    type: "requirement",
    position: { x: 0, y: 0 },
    data: requirements[0],
  },
  {
    id: "REQ-002",
    type: "requirement",
    position: { x: 0, y: 150 },
    data: requirements[1],
  },
  {
    id: "REQ-003",
    type: "requirement",
    position: { x: 0, y: 300 },
    data: requirements[2],
  },

  // Files (Column 2)
  {
    id: "FILE-001",
    type: "file",
    position: { x: 350, y: 0 },
    data: files[0],
  },
  {
    id: "FILE-002",
    type: "file",
    position: { x: 350, y: 120 },
    data: files[1],
  },
  {
    id: "FILE-003",
    type: "file",
    position: { x: 350, y: 240 },
    data: files[2],
  },

  // Functions (Column 3)
  {
    id: "FN-001",
    type: "function",
    position: { x: 700, y: 0 },
    data: functions[0],
  },
  {
    id: "FN-002",
    type: "function",
    position: { x: 700, y: 100 },
    data: functions[1],
  },
  {
    id: "FN-003",
    type: "function",
    position: { x: 700, y: 200 },
    data: functions[2],
  },
  {
    id: "FN-005",
    type: "function",
    position: { x: 700, y: 300 },
    data: functions[4],
  },

  // Pull Requests (Column 4)
  {
    id: "PR-001",
    type: "pr",
    position: { x: 1050, y: 50 },
    data: pullRequests[0],
  },
  {
    id: "PR-002",
    type: "pr",
    position: { x: 1050, y: 200 },
    data: pullRequests[1],
  },
];

// React Flow Edges (connections)
export const mockEdges: Edge[] = [
  // REQ-001 → Files
  { id: "e-req1-file1", source: "REQ-001", target: "FILE-001", animated: true },
  { id: "e-req1-file2", source: "REQ-001", target: "FILE-002", animated: true },

  // REQ-002 → Files
  { id: "e-req2-file3", source: "REQ-002", target: "FILE-003", animated: true },

  // Files → Functions
  { id: "e-file1-fn1", source: "FILE-001", target: "FN-001" },
  { id: "e-file1-fn5", source: "FILE-001", target: "FN-005" },
  { id: "e-file2-fn2", source: "FILE-002", target: "FN-002" },
  { id: "e-file3-fn3", source: "FILE-003", target: "FN-003" },

  // Functions → PRs
  { id: "e-fn1-pr1", source: "FN-001", target: "PR-001" },
  { id: "e-fn2-pr1", source: "FN-002", target: "PR-001" },
  { id: "e-fn5-pr1", source: "FN-005", target: "PR-001" },
  { id: "e-fn3-pr2", source: "FN-003", target: "PR-002" },
];

// Get nodes and edges filtered for a specific PR
export function getNodesAndEdgesForPR(prId: string): {
  nodes: Node[];
  edges: Edge[];
} {
  // Get the PR node
  const prNode = mockNodes.find((n) => n.id === prId);
  if (!prNode) return { nodes: [], edges: [] };

  // Find edges pointing TO this PR (Functions → PR)
  const fnToPrEdges = mockEdges.filter((e) => e.target === prId);
  const functionIds = fnToPrEdges.map((e) => e.source);

  // Get function nodes
  const functionNodes = mockNodes.filter((n) => functionIds.includes(n.id));

  // Find edges pointing TO these functions (Files → Functions)
  const fileToFnEdges = mockEdges.filter((e) => functionIds.includes(e.target));
  const fileIds = [...new Set(fileToFnEdges.map((e) => e.source))];

  // Get file nodes
  const fileNodes = mockNodes.filter((n) => fileIds.includes(n.id));

  // Find edges pointing TO these files (Requirements → Files)
  const reqToFileEdges = mockEdges.filter((e) => fileIds.includes(e.target));
  const reqIds = [...new Set(reqToFileEdges.map((e) => e.source))];

  // Get requirement nodes
  const reqNodes = mockNodes.filter((n) => reqIds.includes(n.id));

  // Combine all nodes with adjusted positions for single PR view
  const nodes: Node[] = [];

  // Add requirements
  reqNodes.forEach((node, i) => {
    nodes.push({
      ...node,
      position: { x: 0, y: i * 120 },
    });
  });

  // Add files
  fileNodes.forEach((node, i) => {
    nodes.push({
      ...node,
      position: { x: 350, y: i * 100 },
    });
  });

  // Add functions
  functionNodes.forEach((node, i) => {
    nodes.push({
      ...node,
      position: { x: 700, y: i * 90 },
    });
  });

  // Add PR (centered vertically)
  const centerY = Math.max(0, (functionNodes.length - 1) * 45);
  nodes.push({
    ...prNode,
    position: { x: 1000, y: centerY },
  });

  // Combine all edges
  const edges = [...reqToFileEdges, ...fileToFnEdges, ...fnToPrEdges];

  return { nodes, edges };
}
