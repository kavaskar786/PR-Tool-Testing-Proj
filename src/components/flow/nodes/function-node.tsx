"use client";

import { Handle, type NodeProps, Position } from "@xyflow/react";
import type { FunctionData } from "@/data/mock-data";

export function FunctionNode({ data }: NodeProps) {
  const fn = data as FunctionData;

  return (
    <div className="min-w-[180px] rounded-lg border-2 border-emerald-500 bg-emerald-950 p-4 shadow-lg shadow-emerald-500/20">
      <div className="flex items-center gap-2">
        <svg
          className="w-4 h-4 text-emerald-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          role="img"
        >
          <title>Function icon</title>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
        <span className="font-semibold text-white font-mono">{fn.name}()</span>
      </div>
      <div className="mt-2 flex items-center gap-2 text-xs text-emerald-400">
        <span>
          Lines {fn.startLine} - {fn.endLine}
        </span>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-emerald-500 !border-2 !border-emerald-300"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-emerald-500 !border-2 !border-emerald-300"
      />
    </div>
  );
}
