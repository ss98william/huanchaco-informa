import NewsCard, { type NewsCardProps } from "./NewsCard";

export type FeaturedNewsGridProps = {
  items: NewsCardProps[];
  title?: string;
  description?: string;
  className?: string;
};

export default function FeaturedNewsGrid({
  items,
  title = "Noticias destacadas",
  description,
  className = "",
}: FeaturedNewsGridProps) {
  return (
    <section
      aria-labelledby="featured-news-heading"
      className={`space-y-6 ${className}`}
    >
      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-600">
          Destacados
        </p>
        <h2
          id="featured-news-heading"
          className="text-balance text-xl font-semibold tracking-tight text-white sm:text-2xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-500">
            {description}
          </p>
        ) : null}
      </div>

      <ul className="grid list-none grid-cols-1 gap-6 p-0 lg:grid-cols-3">
        {items.map((item, index) => (
          <li key={`destacada-${index}-${item.title}`} className="min-w-0">
            <NewsCard {...item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
