import { Metadata } from 'next';
import { getNewsBySlug } from '../../../lib/strapi';
import { getNewsBySlug as getNewsBySlugStatic } from '../../../news';
import Image from 'next/image';
import NewsContent from '../../../components/NewsContent';

// Marcar la página como dinámica para que se ejecute en el servidor
export const dynamic = 'force-dynamic';

type Props = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  let newsItem = null;
  
  try {
    newsItem = await getNewsBySlug(params.slug);
  } catch (error) {
    console.error(`Error fetching news by slug ${params.slug}:`, error);
    // Fallback a datos estáticos
    newsItem = getNewsBySlugStatic(params.slug);
  }
  
  if (!newsItem) {
    return {
      title: 'Noticia no encontrada',
      description: 'La noticia que buscas no existe',
    };
  }

  return {
    title: newsItem.title,
    description: newsItem.summary,
    openGraph: {
      title: newsItem.title,
      description: newsItem.summary,
      images: [newsItem.image],
      type: 'article',
      publishedTime: newsItem.date,
    },
  };
}

export default async function NoticiaPage({ params }: Props) {
  let newsItem = null;
  let usingFallback = false;
  
  try {
    newsItem = await getNewsBySlug(params.slug);
  } catch (error) {
    console.error(`Error fetching news by slug ${params.slug}:`, error);
    // Fallback a datos estáticos
    newsItem = getNewsBySlugStatic(params.slug);
    usingFallback = true;
  }

  if (!newsItem) {
    return (
      <main className="min-h-screen bg-zinc-950 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Noticia no encontrada
            </h1>
            <p className="text-xl text-zinc-400 mb-8">
              La noticia que buscas no existe o ha sido eliminada.
            </p>
            <a 
              href="/noticias" 
              className="inline-flex items-center px-6 py-3 bg-electric text-zinc-950 font-semibold rounded-lg hover:bg-[#8af0ff] transition-colors"
            >
              ← Ver todas las noticias
            </a>
          </div>
        </div>
      </main>
    );
  }

  const formattedDate = new Date(newsItem.date).toLocaleDateString('es-PE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-950 to-zinc-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <article className="max-w-4xl mx-auto">
          {/* Alerta de fallback */}
          {usingFallback && (
            <div className="mb-6 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <p className="text-yellow-400 text-sm text-center">
                ⚠️ Usando datos locales (Strapi no disponible)
              </p>
            </div>
          )}
          
          {/* Breadcrumb */}
          <nav className="mb-12">
            <ol className="flex items-center space-x-2 text-sm text-zinc-500">
              <li>
                <a href="/" className="hover:text-blue-400 transition-colors duration-200">
                  Inicio
                </a>
              </li>
              <li className="text-zinc-600">/</li>
              <li>
                <a href="/noticias" className="hover:text-blue-400 transition-colors duration-200">
                  Noticias
                </a>
              </li>
              <li className="text-zinc-600">/</li>
              <li className="text-blue-400 font-medium">{newsItem.category}</li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-12">
            <div className="mb-6">
              <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 font-mono font-medium uppercase tracking-[0.15em] text-blue-400 text-xs shadow-lg shadow-blue-500/20">
                {newsItem.category}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
              {newsItem.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-zinc-400 text-sm">
              <time className="font-mono uppercase tracking-[0.1em] text-zinc-500">
                {formattedDate}
              </time>
              {newsItem.author && (
                <>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-300">Por <span className="font-medium">{newsItem.author}</span></span>
                </>
              )}
              {newsItem.readTime && (
                <>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-300">{newsItem.readTime} min lectura</span>
                </>
              )}
            </div>
          </header>

          {/* Image */}
          <div className="mb-12">
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl">
              <Image
                src={newsItem.image}
                alt={newsItem.title}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 80vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Summary */}
          {newsItem.summary && (
            <div className="mb-12">
              <div className="bg-zinc-900/50 border-l-4 border-blue-500 p-6 rounded-r-xl">
                <p className="text-xl text-zinc-200 leading-relaxed font-light italic">
                  {newsItem.summary}
                </p>
              </div>
            </div>
          )}

          {/* Content */}
          <div className="mb-16">
            <NewsContent content={newsItem.content} />
          </div>

          {/* Tags */}
          {newsItem.tags && newsItem.tags.length > 0 && (
            <div className="mb-16 pb-8 border-t border-zinc-800">
              <h3 className="text-sm font-medium text-zinc-500 mb-6 uppercase tracking-[0.1em]">Etiquetas</h3>
              <div className="flex flex-wrap gap-3">
                {newsItem.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-900/50 px-4 py-2 text-xs text-zinc-400 hover:border-blue-500/50 hover:text-blue-400 transition-all duration-200 hover:bg-blue-500/10"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-8 border-t border-zinc-800">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40">
                  Compartir noticia
                </button>
                <a 
                  href="/noticias" 
                  className="px-8 py-3 border border-zinc-700 text-zinc-300 font-medium rounded-lg hover:border-blue-500 hover:text-blue-400 transition-all duration-200 text-center"
                >
                  ← Volver a noticias
                </a>
              </div>
              <div className="text-zinc-500 text-sm">
                Publicado el {formattedDate}
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
