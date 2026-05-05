import Image from "next/image";
import Link from "next/link";

export type HeroNewsProps = {
  imageSrc: string;
  imageAlt: string;
  title: string;
  category: string;
  summary: string;
  href?: string;
  className?: string;
};

export default function HeroNews({
  imageSrc,
  imageAlt,
  title,
  category,
  summary,
  href,
  className = "",
}: HeroNewsProps) {
  const isRemote = /^https?:\/\//i.test(imageSrc);

  const shellClass = [
    "group relative isolate block overflow-hidden rounded-2xl border border-white/[0.08] bg-[#040506]",
    "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04),0_24px_60px_-28px_rgba(0,0,0,0.7)]",
    "transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "hover:-translate-y-1 hover:border-electric/40 hover:shadow-[0_0_0_1px_rgba(0,220,255,0.12),0_26px_65px_-30px_rgba(0,220,255,0.22)]",
    href
      ? "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030304]"
      : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1120px"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          unoptimized={isRemote}
        />
      </div>

      <div
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30"
        aria-hidden
      />

      <div
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-electric/90 to-transparent opacity-80 shadow-glow-electric"
        aria-hidden
      />

      <div className="relative z-10 flex min-h-[340px] flex-col justify-end gap-4 p-5 sm:min-h-[420px] sm:p-8">
        <span className="inline-flex w-fit items-center rounded border border-electric/25 bg-electric/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-electric">
          {category}
        </span>

        <h1 className="max-w-3xl text-balance text-2xl font-bold leading-tight tracking-tight text-white transition-colors duration-300 group-hover:text-electric sm:text-4xl">
          {title}
        </h1>

        <p className="max-w-2xl text-sm leading-relaxed text-zinc-200/90 sm:text-base">
          {summary}
        </p>
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={shellClass}>
        {content}
      </Link>
    );
  }

  return <article className={shellClass}>{content}</article>;
}
