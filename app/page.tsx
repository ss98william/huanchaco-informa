'use client';

import { useState, useEffect } from "react";
import HeroNews from "@/components/HeroNews";
import NewsCard, { type NewsCardProps } from "@/components/NewsCard";
import { getRecentNews } from "@/lib/strapi";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { news } from "@/news"; // Fallback a datos estáticos

export default function Home() {
  const [recentNews, setRecentNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadNews() {
      try {
        setLoading(true);
        setError(null);
        const result = await getRecentNews(3);
        setRecentNews(result.news);
      } catch (err) {
        console.error('Error loading news:', err);
        setError('Error al cargar noticias desde Strapi');
        // Fallback a datos estáticos
        setRecentNews(news.slice(0, 3));
      } finally {
        setLoading(false);
      }
    }

    loadNews();
  }, []);

  const handleRetry = () => {
    window.location.reload();
  };

  if (loading) {
    return (
      <section className="space-y-8 p-6">
        <div className="space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-600">
            Destacadas
          </p>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Noticias destacadas
          </h2>
        </div>
        <LoadingSpinner />
      </section>
    );
  }

  if (error && recentNews.length === 0) {
    return (
      <section className="space-y-8 p-6">
        <div className="space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-600">
            Destacadas
          </p>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Noticias destacadas
          </h2>
        </div>
        <ErrorMessage 
          title="Error de conexión"
          message={error}
          onRetry={handleRetry}
        />
      </section>
    );
  }
    
    if (!recentNews || recentNews.length === 0) {
      return (
        <section className="space-y-8 p-6">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-600">
              Destacadas
            </p>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Noticias destacadas
            </h2>
          </div>
          <div className="text-center py-12">
            <p className="text-zinc-400 text-lg">
              No hay noticias disponibles en este momento.
            </p>
          </div>
        </section>
      );
    }

    const mainFeatured = {
      imageSrc: recentNews[0].image,
      imageAlt: recentNews[0].imageAlt || recentNews[0].title,
      category: recentNews[0].category,
      title: recentNews[0].title,
      summary: recentNews[0].summary || "",
      slug: recentNews[0].slug,
      date: recentNews[0].date,
      href: `/noticia/${recentNews[0].slug}`,
    };

    const sideFeatured: NewsCardProps[] = recentNews.slice(1, 3).map(item => ({
      title: item.title,
      summary: item.summary || "",
      imageSrc: item.image,
      imageAlt: item.imageAlt || item.title,
      date: item.date,
      category: item.category,
      slug: item.slug,
    }));

  return (
    <section className="space-y-8 p-6">
      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-600">
          Destacadas
        </p>
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Noticias destacadas
        </h2>
        {error && (
          <div className="mt-2 p-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <p className="text-yellow-400 text-sm">
              ⚠️ Usando datos locales (Strapi no disponible)
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <HeroNews {...mainFeatured} className="h-full min-h-[380px]" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          {sideFeatured.slice(0, 2).map((item) => (
            <NewsCard key={item.slug} size="small" {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}