'use client';

export default function PageError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="bg-bloom min-h-[70vh] py-20">
      <div className="wrap">
        <h1 className="max-w-3xl text-5xl font-extrabold tracking-tight">This page didn’t load</h1>
        <p className="mt-6 text-lg">
          Something failed while building it. Trying again often works.
        </p>
        <button
          type="button"
          onClick={reset}
          className="bg-ink text-paper mt-8 min-h-12 px-6 font-semibold"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
