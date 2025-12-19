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
import { useMemo, useState } from "react";
import "@xyflow/react/dist/style.css";

import { getNodesAndEdgesForPR, pullRequests } from "@/data/mock-data";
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
  const [selectedPRId, setSelectedPRId] = useState<string>(
    pullRequests[0]?.id || "",
  );

  // Get filtered nodes and edges for selected PR
  const { nodes: filteredNodes, edges: filteredEdges } = useMemo(
    () => getNodesAndEdgesForPR(selectedPRId),
    [selectedPRId],
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(filteredNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(filteredEdges);

  // Update nodes/edges when PR changes
  useMemo(() => {
    setNodes(filteredNodes);
    setEdges(filteredEdges);
  }, [filteredNodes, filteredEdges, setNodes, setEdges]);

  const selectedPR = pullRequests.find((pr) => pr.id === selectedPRId);

  return (
    <div className="w-full h-full relative">
      {/* PR Selector */}
      <div className="absolute top-4 left-4 z-10 bg-slate-900/95 backdrop-blur-sm border border-slate-700 rounded-lg p-4 shadow-xl">
        <label
          htmlFor="pr-selector"
          className="block text-xs font-medium text-slate-400 mb-2"
        >
          Select Pull Request
        </label>
        <select
          id="pr-selector"
          value={selectedPRId}
          onChange={(e) => setSelectedPRId(e.target.value)}
          className="w-64 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        >
          {pullRequests.map((pr) => (
            <option key={pr.id} value={pr.id}>
              #{pr.number} - {pr.title.slice(0, 40)}...
            </option>
          ))}
        </select>
        {selectedPR && (
          <div className="mt-3 pt-3 border-t border-slate-700">
            <p className="text-sm text-white font-medium">{selectedPR.title}</p>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={`px-2 py-0.5 text-xs rounded-full ${
                  selectedPR.status === "merged"
                    ? "bg-purple-500 text-white"
                    : selectedPR.status === "open"
                      ? "bg-green-500 text-white"
                      : "bg-red-500 text-white"
                }`}
              >
                {selectedPR.status}
              </span>
              <span className="text-xs text-slate-400">
                Showing {nodes.length - 1} connected items
              </span>
            </div>
          </div>
        )}
      </div>

      {/* React Flow Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.3 }}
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
