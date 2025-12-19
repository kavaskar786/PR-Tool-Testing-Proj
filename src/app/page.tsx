import { MappingGraph } from "@/components/flow";
import { AppLayout } from "@/components/layout";

export default function Home() {
  return (
    <AppLayout
      title="PR Scope Mapping"
      description="Visual graph showing the scope of a single PR: Requirement → Files → Functions"
    >
      {/* Legend */}
      <div className="absolute top-20 right-6 z-10 flex items-center gap-4 bg-slate-900/90 backdrop-blur-sm px-4 py-2 rounded-lg border border-slate-800">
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
            <span className="text-slate-300">PR</span>
          </div>
        </div>
      </div>
      <MappingGraph />
    </AppLayout>
  );
}
