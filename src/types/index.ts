// Placeholder for shared TypeScript types
export interface Requirement {
  id: string;
  title: string;
  description?: string;
  status: "covered" | "partial" | "missing";
}

export interface CodeFile {
  id: string;
  path: string;
  name: string;
  functions: CodeFunction[];
}

export interface CodeFunction {
  id: string;
  name: string;
  startLine: number;
  endLine: number;
  linkedRequirements: string[];
}

export interface PullRequest {
  id: string;
  number: number;
  title: string;
  url: string;
  linkedFiles: string[];
}

export interface MappingNode {
  id: string;
  type: "requirement" | "file" | "function" | "pr";
  data: Requirement | CodeFile | CodeFunction | PullRequest;
}

export interface MappingEdge {
  id: string;
  source: string;
  target: string;
  type: "requirement-file" | "file-function" | "function-pr";
}
