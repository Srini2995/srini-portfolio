/** The same panel closes every section, so the engineering is always in the same place. */
export function BuildNotes({ notes }: { notes: readonly { title: string; text: string }[] }) {
  return (
    <details className="group mt-10 max-w-3xl border-t-2 border-current pt-1">
      <summary className="flex min-h-12 list-none items-center gap-3 font-semibold [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="grid size-6 place-items-center border-2 border-current leading-none group-open:rotate-45"
        >
          +
        </span>
        How this was built
      </summary>
      <dl className="grid gap-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-x-8">
        {notes.map((note) => (
          <div key={note.title} className="contents">
            <dt className="font-semibold">{note.title}</dt>
            <dd className="-mt-4 sm:mt-0">{note.text}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
