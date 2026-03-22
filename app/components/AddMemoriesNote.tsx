export function AddMemoriesNote() {
  return (
    <section
      className="rounded-3xl border border-rose-200/80 bg-white/70 p-8 shadow-inner backdrop-blur-sm"
      aria-labelledby="add-memories-heading"
    >
      <h2
        id="add-memories-heading"
        className="font-serif text-2xl text-rose-950"
      >
        Seguir sumando recuerdos
      </h2>
      <p className="mt-3 max-w-2xl text-rose-900/85">
        Cuando quieras guardar un nuevo momento, solo coloca el archivo en{" "}
        <code className="rounded-md bg-rose-100 px-1.5 py-0.5 text-sm text-rose-900">
          public/images/2026/
        </code>{" "}
        y añade una entrada en{" "}
        <code className="rounded-md bg-rose-100 px-1.5 py-0.5 text-sm text-rose-900">
          lib/memories.ts
        </code>
        . La página se actualizará sola al guardar.
      </p>
    </section>
  );
}
