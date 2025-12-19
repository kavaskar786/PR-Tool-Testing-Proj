import { AppLayout } from "@/components/layout";

export default function TimelinePage() {
  return (
    <AppLayout
      title="PR Timeline"
      description="Track pull request activity over time"
    >
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-500/20 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-orange-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              role="img"
            >
              <title>Clock icon</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">
            PR Timeline Coming Soon
          </h2>
          <p className="text-slate-400 max-w-md">
            View a timeline of pull requests and how they relate to requirements
            over time.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
