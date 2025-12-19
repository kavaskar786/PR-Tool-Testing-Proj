"use client";

import { Handle, type NodeProps, Position } from "@xyflow/react";
import type { FileData } from "@/data/mock-data";

export function FileNode({ data }: NodeProps) {
  const file = data as FileData;

  return (
    <div className="min-w-[180px] rounded-lg border-2 border-blue-500 bg-blue-950 p-4 shadow-lg shadow-blue-500/20">
      <div className="flex items-center gap-2">
        <svg
          className="w-4 h-4 text-blue-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          role="img"
        >
          <title>File icon</title>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <span className="font-semibold text-white">{file.name}</span>
      </div>
      <p className="mt-1 text-xs text-blue-300 font-mono truncate">
        {file.path}
      </p>
      <div className="mt-2 text-xs text-blue-400">
        {file.functionCount} functions
      </div>
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-blue-500 !border-2 !border-blue-300"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-blue-500 !border-2 !border-blue-300"
      />
    </div>
  );
}
