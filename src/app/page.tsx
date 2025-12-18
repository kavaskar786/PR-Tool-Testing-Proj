import { MappingGraph } from "@/components/flow";

export default function Home() {
  return (
    <main className="h-screen w-screen bg-slate-950 flex flex-col">
      {/* Header */}
      <header className="flex-shrink-0 border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Requirement → Code Mapping Visualizer
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Visual graph showing Requirement → Files → Functions → PR mappings
            </p>
          </div>
          <div className="flex items-center gap-4">
            {/* Legend */}
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-purple-500" />
                <span className="text-slate-300">Requirements</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-slate-300">Files</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-slate-300">Functions</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-slate-300">PRs</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Graph Canvas */}
      <div className="flex-1 min-h-0">
        <MappingGraph />
      </div>
    </main>
  );
}
