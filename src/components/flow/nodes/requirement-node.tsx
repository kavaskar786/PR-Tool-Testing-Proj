"use client";

import { Handle, type NodeProps, Position } from "@xyflow/react";
import type { RequirementData } from "@/data/mock-data";

export function RequirementNode({ data }: NodeProps) {
  const requirement = data as RequirementData;

  const statusColors = {
    covered: "bg-emerald-500",
    partial: "bg-amber-500",
    missing: "bg-red-500",
  };

  return (
    <div className="min-w-[200px] rounded-lg border-2 border-purple-500 bg-purple-950 p-4 shadow-lg shadow-purple-500/20">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-mono text-purple-400">
          {requirement.id}
        </span>
        <span
          className={`px-2 py-0.5 text-xs rounded-full text-white ${statusColors[requirement.status]}`}
        >
          {requirement.status}
        </span>
      </div>
      <h3 className="mt-2 font-semibold text-white">{requirement.title}</h3>
      <p className="mt-1 text-xs text-purple-300 line-clamp-2">
        {requirement.description}
      </p>
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-purple-500 !border-2 !border-purple-300"
      />
    </div>
  );
}
