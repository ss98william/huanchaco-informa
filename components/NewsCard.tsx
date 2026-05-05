import Image from "next/image";
import Link from "next/link";

export type NewsCardProps = {
  /** URL en `public` (ej. `/img.jpg`) o URL absoluta remota (`unoptimized` automático). */
  imageSrc: string;
  imageAlt: string;
  title: string;
  summary: string;
  /** Cadena `YYYY-MM-DD`, ISO u objeto `Date`. */
  date: string | Date;
  /** Etiqueta de sección (Política, Deportes, etc.). */
  category: string;
  /** Slug único para la URL de la noticia */
  slug: string;
  size?: "small" | "medium" | "large";
  href?: string;
  className?: string;
};

function parseNewsDate(date: string | Date): Date | null {
  if (date instanceof Date) {
    return Number.isNaN(date.getTime()) ? null : date;
  }
  const ymd = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.trim());
  if (ymd) {
    const y = Number(ymd[1]);
    const m = Number(ymd[2]);
    const d = Number(ymd[3]);
    const local = new Date(y, m - 1, d);
    return Number.isNaN(local.getTime()) ? null : local;
  }
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function formatNewsDate(date: string | Date): string {
  const value = parseNewsDate(date);
  if (!value) return typeof date === "string" ? date : "";
  return new Intl.DateTimeFormat("es-PE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(value);
}

function dateTimeAttr(date: string | Date): string | undefined {
  if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date.trim())) {
    return date.trim();
  }
  const value = parseNewsDate(date);
  return value ? value.toISOString() : undefined;
}

export default function NewsCard({
  imageSrc,
  imageAlt,
  title,
  summary,
  date,
  category,
  slug,
  size = "medium",
  href,
  className = "",
}: NewsCardProps) {
  // Validación de props requeridos
  if (!title?.trim()) {
    console.warn('NewsCard: title is required');
    return null;
  }
  
  if (!imageSrc?.trim()) {
    console.warn('NewsCard: imageSrc is required');
    return null;
  }

  if (!slug?.trim()) {
    console.warn('NewsCard: slug is required');
    return null;
  }

  const formattedDate = formatNewsDate(date);
  const isRemote = /^https?:\/\//i.test(imageSrc);

  const sizeStyles = {
    small: {
      media: "aspect-[16/9]",
      content: "gap-2 p-3 sm:p-4",
      title: "text-sm sm:text-base",
      summary: "line-clamp-2 text-xs sm:text-sm",
      metaWrap: "pt-2.5",
      metaText: "text-[9px]",
      badgeText: "px-2 py-0.5 text-[9px]",
    },
    medium: {
      media: "aspect-[16/10]",
      content: "gap-3 p-4 sm:p-5",
      title: "text-base sm:text-[1.0625rem]",
      summary: "line-clamp-3 text-sm",
      metaWrap: "pt-3",
      metaText: "text-[10px]",
      badgeText: "px-2 py-1 text-[10px]",
    },
    large: {
      media: "aspect-[21/10]",
      content: "gap-4 p-5 sm:p-6",
      title: "text-xl sm:text-2xl",
      summary: "line-clamp-4 text-sm sm:text-base",
      metaWrap: "pt-3.5",
      metaText: "text-[11px]",
      badgeText: "px-2.5 py-1 text-[11px]",
    },
  }[size];

  const shellClass = [
    "group/card relative flex flex-col overflow-hidden rounded-xl cursor-pointer",
    "border border-white/[0.06] bg-zinc-950/35",
    "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]",
    "transition-[transform,box-shadow,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "hover:-translate-y-1 hover:border-electric/30 hover:bg-zinc-950/55",
    "hover:shadow-[0_0_0_1px_rgba(0,220,255,0.1),0_20px_50px_-24px_rgba(0,220,255,0.14),0_16px_32px_-20px_rgba(0,0,0,0.65)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030304]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const media = (
    <div
      className={`relative w-full shrink-0 overflow-hidden bg-zinc-900 ${sizeStyles.media}`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
        className="object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.045] group-hover/card:brightness-[1.05]"
        unoptimized={isRemote}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030304]/85 via-[#030304]/10 to-transparent opacity-70 transition-opacity duration-500 group-hover/card:opacity-90"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-electric/70 to-transparent opacity-0 shadow-glow-electric transition-opacity duration-500 group-hover/card:opacity-100"
        aria-hidden
      />
    </div>
  );

  const content = (
    <div className={`flex flex-1 flex-col ${sizeStyles.content}`}>
      <h2
        className={`text-balance font-bold leading-snug tracking-tight text-white transition-colors duration-300 group-hover/card:text-electric ${sizeStyles.title}`}
      >
        {title}
      </h2>
      <p
        className={`font-normal leading-relaxed text-zinc-500 transition-colors duration-300 group-hover/card:text-zinc-400 ${sizeStyles.summary}`}
      >
        {summary}
      </p>

      <div
        className={`mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/[0.06] ${sizeStyles.metaWrap}`}
      >
        <time
          dateTime={dateTimeAttr(date)}
          className={`font-mono uppercase tracking-[0.2em] text-zinc-600 transition-colors duration-300 group-hover/card:text-zinc-500 ${sizeStyles.metaText}`}
        >
          {formattedDate}
        </time>
        <span
          className={`inline-flex items-center rounded border border-electric/25 bg-electric/[0.06] font-mono font-medium uppercase tracking-[0.18em] text-electric transition-[border-color,background-color,color,box-shadow] duration-300 group-hover/card:border-electric/45 group-hover/card:bg-electric/10 group-hover/card:text-[#8af0ff] group-hover/card:shadow-[0_0_16px_-6px_rgba(0,220,255,0.45)] ${sizeStyles.badgeText}`}
        >
          {category}
        </span>
      </div>
    </div>
  );

  const newsHref = href || `/noticia/${slug}`;

  return (
    <Link 
      href={newsHref} 
      className={shellClass}
      aria-label={`Leer más sobre: ${title}`}
      title={`Leer más sobre: ${title}`}
    >
      <div className="h-full">
        {media}
        {content}
      </div>
    </Link>
  );
}

