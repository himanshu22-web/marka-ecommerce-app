export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-ink-soft sm:px-6">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="font-display text-lg text-ink">Marka</p>
          <p>Built with React, Tailwind CSS &amp; the Fake Store API.</p>
        </div>
      </div>
    </footer>
  );
}
