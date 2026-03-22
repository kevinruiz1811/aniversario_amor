import { AddMemoriesNote } from "./components/AddMemoriesNote";
import { MemorySection } from "./components/MemorySection";
import { memories, partnerFirstName, partnerName } from "@/lib/memories";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(ellipse_at_top,_#fff1f2_0%,_#ffe4e6_45%,_#fdf2f8_100%)] text-rose-950">
      <div
        className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2240%22%20height%3D%2240%22%3E%3Ccircle%20cx%3D%221%22%20cy%3D%221%22%20r%3D%221%22%20fill%3D%22%23fda4af%22%20opacity%3D%220.12%22%2F%3E%3C%2Fsvg%3E')] opacity-70"
        aria-hidden
      />

      <header className="relative px-6 pb-16 pt-20 sm:px-10 sm:pb-24 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-rose-600/90">
            Nuestro recorrido
          </p>
          <h1 className="font-serif text-4xl leading-[1.15] tracking-tight text-rose-950 sm:text-5xl md:text-6xl">
            Para{" "}
            <span className="bg-gradient-to-r from-rose-700 via-rose-600 to-pink-600 bg-clip-text text-transparent">
              {partnerName}
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-rose-900/88 sm:text-xl">
            Siete meses que se sienten como el comienzo de algo hermoso: cada foto,
            cada video y cada día a tu lado.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#agosto"
              className="inline-flex items-center justify-center rounded-full bg-rose-700 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-400/40 transition hover:bg-rose-800"
            >
              Ver la historia
            </a>
            <a
              href="#timeline"
              className="inline-flex items-center justify-center rounded-full border border-rose-300/90 bg-white/60 px-8 py-3 text-sm font-semibold text-rose-900 backdrop-blur-sm transition hover:bg-white"
            >
              La línea del tiempo
            </a>
          </div>
        </div>
      </header>

      <main
        id="timeline"
        className="relative mx-auto max-w-5xl space-y-20 px-6 pb-24 sm:space-y-24 sm:px-10"
      >
        <div className="relative border-l border-rose-300/80 pl-8 sm:pl-12">
          <div
            className="absolute -left-[5px] top-0 h-3 w-3 rounded-full bg-rose-500 shadow-[0_0_0_4px_rgba(251,113,133,0.35)] sm:-left-[6px]"
            aria-hidden
          />
          <p className="mb-12 font-serif text-2xl text-rose-900 sm:text-3xl">
            Mes a mes, contigo
          </p>

          <div className="space-y-20 sm:space-y-28">
            {memories.map((memory, index) => (
              <MemorySection key={memory.id} memory={memory} index={index} />
            ))}
          </div>
        </div>

        <AddMemoriesNote />

        <footer className="border-t border-rose-200/90 pt-12 text-center">
          <p className="font-serif text-xl text-rose-900 sm:text-2xl">
            Te amo, {partnerFirstName}.
          </p>
          <p className="mt-3 text-sm text-rose-700/85">
            Hecho con cariño — y con ganas de seguir llenando esta página contigo.
          </p>
        </footer>
      </main>
    </div>
  );
}
