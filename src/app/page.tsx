export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">
            Requirement → Code Mapping Visualizer
          </h1>
          <p className="text-muted-foreground mt-2">
            Visual graph showing Requirement → Files → Functions → PR mappings
          </p>
        </header>

        <section className="rounded-lg border border-border bg-card p-6">
          <p className="text-card-foreground">
            🚧 Project Setup Complete! The graph visualization will be added
            here.
          </p>
        </section>
      </div>
    </main>
  );
}
