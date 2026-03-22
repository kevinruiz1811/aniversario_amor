import Image from "next/image";

import type { Memory } from "@/lib/memories";

type Props = {
  memory: Memory;
  index: number;
};

export function MemorySection({ memory, index }: Props) {
  const isEven = index % 2 === 0;

  return (
    <article
      className="group relative scroll-mt-28"
      id={memory.id}
      aria-labelledby={`${memory.id}-title`}
    >
      <div
        className={`flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12 ${
          isEven ? "" : "lg:flex-row-reverse"
        }`}
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-rose-100/80 shadow-[0_25px_60px_-15px_rgba(190,24,93,0.35)] ring-1 ring-rose-200/60 lg:aspect-[3/4] lg:max-w-md">
          {memory.kind === "image" ? (
            <Image
              src={memory.src}
              alt={memory.alt ?? memory.title}
              fill
              className="object-cover transition duration-700 group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 28rem"
              priority={index < 2}
            />
          ) : (
            <video
              className="h-full w-full object-cover"
              controls
              playsInline
              preload="metadata"
              aria-label={`Video: ${memory.title}`}
            >
              <source src={memory.src} type="video/mp4" />
              Tu navegador no reproduce video embebido.
            </video>
          )}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-rose-950/25 via-transparent to-transparent opacity-60"
            aria-hidden
          />
        </div>

        <div className="flex max-w-xl flex-1 flex-col gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-600/90">
            {memory.label}
          </p>
          <h2
            id={`${memory.id}-title`}
            className="font-serif text-3xl leading-tight text-rose-950 sm:text-4xl"
          >
            {memory.title}
          </h2>
          <p className="text-lg leading-relaxed text-rose-900/85">{memory.message}</p>
        </div>
      </div>
    </article>
  );
}
