"use client";

import { ResponsiveHeatMap } from "@nivo/heatmap";
import { useState } from "react";
import {
  mockPRRisks,
  type PRRiskData,
  type RiskDimension,
  riskLevels,
  transformToHeatmapData,
} from "@/data/pr-risk-data";

interface TooltipData {
  prNumber: number;
  title: string;
  author: string;
  dimension: RiskDimension;
  riskLevel: number;
  details: string[];
}

function CustomTooltip({ data }: { data: TooltipData }) {
  const level = riskLevels[data.riskLevel as keyof typeof riskLevels];

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 shadow-xl max-w-xs">
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-white">#{data.prNumber}</span>
        <span
          className="px-2 py-0.5 rounded text-xs font-medium"
          style={{ backgroundColor: level.color, color: "white" }}
        >
          {level.label} Risk
        </span>
      </div>
      <p className="text-sm text-slate-300 mb-2 line-clamp-2">{data.title}</p>
      <p className="text-xs text-slate-500 mb-3">by {data.author}</p>

      {data.details.length > 0 && (
        <div className="border-t border-slate-700 pt-2">
          <p className="text-xs font-medium text-slate-400 mb-1 capitalize">
            {data.dimension} Issues:
          </p>
          <ul className="text-xs text-slate-300 space-y-1">
            {data.details.slice(0, 3).map((detail) => (
              <li key={detail} className="flex items-start gap-1.5">
                <span className="text-red-400">•</span>
                {detail}
              </li>
            ))}
            {data.details.length > 3 && (
              <li className="text-slate-500">
                +{data.details.length - 3} more...
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export function PRRiskHeatmap() {
  const [selectedPR, setSelectedPR] = useState<PRRiskData | null>(null);
  const heatmapData = transformToHeatmapData(mockPRRisks);

  return (
    <div className="h-full flex flex-col">
      {/* Heatmap */}
      <div className="flex-1 min-h-0 p-6">
        <ResponsiveHeatMap
          data={heatmapData}
          margin={{ top: 60, right: 60, bottom: 60, left: 90 }}
          valueFormat=">-.0f"
          axisTop={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: -45,
            legend: "",
            legendOffset: 46,
          }}
          axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            legend: "Pull Requests",
            legendPosition: "middle",
            legendOffset: -72,
          }}
          colors={(cell) => {
            const value = cell.value ?? 0;
            if (value === 0) return "#10b981";
            if (value === 1) return "#22c55e";
            if (value === 2) return "#eab308";
            return "#ef4444";
          }}
          emptyColor="#1e293b"
          borderColor="#334155"
          borderWidth={2}
          borderRadius={4}
          enableLabels={true}
          labelTextColor="#ffffff"
          legends={[
            {
              anchor: "bottom",
              translateX: 0,
              translateY: 50,
              length: 200,
              thickness: 10,
              direction: "row",
              tickPosition: "after",
              tickSize: 3,
              tickSpacing: 4,
              tickOverlap: false,
              title: "Risk Level →",
              titleAlign: "start",
              titleOffset: 4,
            },
          ]}
          annotations={[]}
          hoverTarget="cell"
          tooltip={({ cell }) => {
            const cellData = cell.data as unknown as {
              prNumber: number;
              title: string;
              author: string;
              dimension: RiskDimension;
              details: string[];
            };
            return (
              <CustomTooltip
                data={{
                  prNumber: cellData.prNumber,
                  title: cellData.title,
                  author: cellData.author,
                  dimension: cellData.dimension,
                  riskLevel: cell.value ?? 0,
                  details: cellData.details,
                }}
              />
            );
          }}
          onClick={(cell) => {
            const cellData = cell.data as unknown as { prId: string };
            const pr = mockPRRisks.find((p) => p.prId === cellData.prId);
            if (pr) setSelectedPR(pr);
          }}
          theme={{
            text: {
              fill: "#94a3b8",
            },
            axis: {
              ticks: {
                text: {
                  fill: "#94a3b8",
                },
              },
              legend: {
                text: {
                  fill: "#64748b",
                  fontSize: 12,
                },
              },
            },
            legends: {
              title: {
                text: {
                  fill: "#64748b",
                },
              },
              ticks: {
                text: {
                  fill: "#94a3b8",
                },
              },
            },
          }}
        />
      </div>

      {/* Legend */}
      <div className="flex-shrink-0 border-t border-slate-800 p-4">
        <div className="flex items-center justify-center gap-6">
          {Object.entries(riskLevels).map(([score, { label, color }]) => (
            <div key={score} className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: color }}
              />
              <span className="text-sm text-slate-400">
                {score}: {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Selected PR Details Panel */}
      {selectedPR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 max-w-lg w-full mx-4 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">
                #{selectedPR.prNumber}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedPR(null)}
                className="text-slate-400 hover:text-white"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  role="img"
                >
                  <title>Close</title>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <p className="text-slate-300 mb-2">{selectedPR.title}</p>
            <p className="text-sm text-slate-500 mb-4">
              by {selectedPR.author}
            </p>

            <div className="space-y-3">
              {Object.entries(selectedPR.risks).map(([dim, score]) => {
                const level = riskLevels[score as keyof typeof riskLevels];
                const details = selectedPR.details[dim as RiskDimension];
                return (
                  <div
                    key={dim}
                    className="border-l-2 pl-3"
                    style={{ borderColor: level.color }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-white capitalize">
                        {dim}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded text-xs"
                        style={{ backgroundColor: level.color, color: "white" }}
                      >
                        {level.label}
                      </span>
                    </div>
                    {details.length > 0 && (
                      <ul className="mt-1 text-xs text-slate-400 space-y-0.5">
                        {details.map((d) => (
                          <li key={d}>• {d}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                View Diff
              </button>
              <button
                type="button"
                onClick={() => setSelectedPR(null)}
                className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
