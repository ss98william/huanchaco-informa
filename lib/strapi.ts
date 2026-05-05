import { StrapiNewsItem, StrapiResponse, StrapiSingleResponse } from '@/types/strapi';
import { APP_CONFIG } from './config';

const STRAPI_URL = APP_CONFIG.STRAPI_URL;

// Función genérica para hacer peticiones a Strapi
async function fetchFromStrapi<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`${STRAPI_URL}/api/${endpoint}`);
  
  // Agregar parámetros de query
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  try {
    const response = await fetch(url.toString(), {
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store', // Para obtener datos frescos
    });

    if (!response.ok) {
      throw new Error(`Strapi API error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    // No mostrar error en consola para evitar ruido cuando usamos fallback
    throw error;
  }
}

// Obtener todas las noticias
export async function getNews(params: {
  page?: number;
  pageSize?: number;
  category?: string;
  sort?: string;
} = {}) {
  // Si Strapi está deshabilitado, lanzar error para usar fallback
  if (!APP_CONFIG.USE_STRAPI) {
    throw new Error('Strapi is disabled');
  }

  const { page = 1, pageSize = 10, category, sort = 'publishedAt:desc' } = params;
  
  const queryParams: Record<string, string> = {
    'pagination[page]': page.toString(),
    'pagination[pageSize]': pageSize.toString(),
    'sort': sort,
    'populate': 'image',
  };

  // Filtrar por categoría si se proporciona
  if (category) {
    queryParams['filters[category][$eq]'] = category;
  }

  const response = await fetchFromStrapi<StrapiResponse<StrapiNewsItem>>('news', queryParams);
  
  // Transformar los datos al formato que espera la aplicación
  const transformedNews = response.data.map((item) => ({
    id: item.id,
    slug: item.attributes.slug,
    title: item.attributes.title,
    content: item.attributes.content,
    summary: item.attributes.summary,
    author: item.attributes.author,
    readTime: item.attributes.readTime,
    category: item.attributes.category,
    tags: item.attributes.tags,
    image: item.attributes.image.data?.attributes?.url || '/images/default-news.jpg',
    imageAlt: item.attributes.image.data?.attributes?.alternativeText || item.attributes.title,
    date: item.attributes.publishedAt,
  }));

  return {
    news: transformedNews,
    pagination: response.meta.pagination,
  };
}

// Obtener una noticia por slug
export async function getNewsBySlug(slug: string) {
  // Si Strapi está deshabilitado, lanzar error para usar fallback
  if (!APP_CONFIG.USE_STRAPI) {
    throw new Error('Strapi is disabled');
  }

  try {
    const response = await fetchFromStrapi<StrapiResponse<StrapiNewsItem>>('news', {
      'filters[slug][$eq]': slug,
      'populate': 'image',
    });

    if (!response.data || response.data.length === 0) {
      return null;
    }

    const item = response.data[0];
    
    // Transformar al formato que espera la aplicación
    return {
      id: item.id,
      slug: item.attributes.slug,
      title: item.attributes.title,
      content: item.attributes.content,
      summary: item.attributes.summary,
      author: item.attributes.author,
      readTime: item.attributes.readTime,
      category: item.attributes.category,
      tags: item.attributes.tags,
      image: item.attributes.image.data?.attributes?.url || '/images/default-news.jpg',
      imageAlt: item.attributes.image.data?.attributes?.alternativeText || item.attributes.title,
      date: item.attributes.publishedAt,
    };
  } catch (error) {
    console.error(`Error fetching news by slug ${slug}:`, error);
    return null;
  }
}

// Obtener noticias recientes
export async function getRecentNews(limit: number = 5) {
  return getNews({
    pageSize: limit,
    sort: 'publishedAt:desc',
  });
}

// Obtener noticias por categoría
export async function getNewsByCategory(category: string, limit: number = 10) {
  return getNews({
    category,
    pageSize: limit,
    sort: 'publishedAt:desc',
  });
}

// Obtener todas las categorías
export async function getCategories(): Promise<string[]> {
  // Si Strapi está deshabilitado, lanzar error para usar fallback
  if (!APP_CONFIG.USE_STRAPI) {
    throw new Error('Strapi is disabled');
  }

  try {
    // Obtener todas las noticias y extraer categorías únicas
    const response = await fetchFromStrapi<StrapiResponse<StrapiNewsItem>>('news', {
      'fields[0]': 'category',
      'pagination[pageSize]': '100', // Obtener muchas para extraer todas las categorías
    });
    
    // Extraer categorías únicas
    const categories = Array.from(new Set(response.data.map(item => item.attributes.category)));
    return categories.filter(Boolean);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

// Buscar noticias
export async function searchNews(query: string, limit: number = 10) {
  return getNews({
    pageSize: limit,
    sort: 'publishedAt:desc',
  }).then(result => ({
    ...result,
    news: result.news.filter(news => 
      news.title.toLowerCase().includes(query.toLowerCase()) ||
      news.content.toLowerCase().includes(query.toLowerCase()) ||
      news.summary?.toLowerCase().includes(query.toLowerCase()) ||
      news.category.toLowerCase().includes(query.toLowerCase()) ||
      news.tags?.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    ),
  }));
}
