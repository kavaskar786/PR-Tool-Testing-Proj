"use client";

import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  type NodeTypes,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { mockEdges, mockNodes } from "@/data/mock-data";
import {
  FileNode,
  FunctionNode,
  PullRequestNode,
  RequirementNode,
} from "./nodes";

// Register custom node types
const nodeTypes: NodeTypes = {
  requirement: RequirementNode,
  file: FileNode,
  function: FunctionNode,
  pr: PullRequestNode,
};

// Color mapping for minimap
const nodeColor = (node: { type?: string }) => {
  switch (node.type) {
    case "requirement":
      return "#a855f7"; // purple-500
    case "file":
      return "#3b82f6"; // blue-500
    case "function":
      return "#10b981"; // emerald-500
    case "pr":
      return "#f97316"; // orange-500
    default:
      return "#6b7280"; // gray-500
  }
};

export function MappingGraph() {
  const [nodes, , onNodesChange] = useNodesState(mockNodes);
  const [edges, , onEdgesChange] = useEdgesState(mockEdges);

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        defaultEdgeOptions={{
          style: { stroke: "#64748b", strokeWidth: 2 },
          type: "smoothstep",
        }}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#334155"
        />
        <Controls className="!bg-slate-800 !border-slate-700 !rounded-lg [&>button]:!bg-slate-700 [&>button]:!border-slate-600 [&>button]:!text-white [&>button:hover]:!bg-slate-600" />
        <MiniMap
          nodeColor={nodeColor}
          className="!bg-slate-900 !border-slate-700 !rounded-lg"
          maskColor="rgba(0, 0, 0, 0.7)"
        />
      </ReactFlow>
    </div>
  );
}
