import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-svh bg-parchment text-ink flex flex-col items-center justify-center p-8 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-mist mb-4">
        404 · Uncharted Habitat
      </p>
      <h1 className="font-display text-5xl md:text-6xl mb-4">
        Page not found in our field records.
      </h1>
      <p className="text-mist max-w-md mb-8">
        The route you followed does not exist or has migrated to a consolidated
        section.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center px-6 py-3 bg-forest text-paper text-sm font-medium tracking-wide hover:bg-canopy transition-colors"
      >
        Return to BirdLife Nepal
      </Link>
    </main>
  );
}
