import { AppLayout } from "@/components/layout";

export default function ScopePage() {
  return (
    <AppLayout
      title="Scope Analysis"
      description="Detect scope creep and unlinked code changes"
    >
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-500/20 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              role="img"
            >
              <title>Search icon</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">
            Scope Analysis Coming Soon
          </h2>
          <p className="text-slate-400 max-w-md">
            Identify code changes that aren&apos;t linked to any requirements,
            helping detect potential scope creep.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
