"use client";

import { Handle, type NodeProps, Position } from "@xyflow/react";
import type { PullRequestData } from "@/data/mock-data";

export function PullRequestNode({ data }: NodeProps) {
  const pr = data as PullRequestData;

  const statusColors = {
    open: "bg-green-500",
    merged: "bg-purple-500",
    closed: "bg-red-500",
  };

  return (
    <div className="min-w-[200px] rounded-lg border-2 border-orange-500 bg-orange-950 p-4 shadow-lg shadow-orange-500/20">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-orange-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            role="img"
          >
            <title>Pull request icon</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
          <span className="font-semibold text-white">#{pr.number}</span>
        </div>
        <span
          className={`px-2 py-0.5 text-xs rounded-full text-white ${statusColors[pr.status]}`}
        >
          {pr.status}
        </span>
      </div>
      <p className="mt-2 text-sm text-orange-200 line-clamp-2">{pr.title}</p>
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-orange-500 !border-2 !border-orange-300"
      />
    </div>
  );
}
