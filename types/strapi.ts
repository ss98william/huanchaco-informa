// Tipos para la API de Strapi

export interface StrapiAttributes {
  id: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface StrapiImage {
  data: {
    id: number;
    attributes: {
      name: string;
      alternativeText?: string;
      caption?: string;
      width: number;
      height: number;
      formats?: {
        thumbnail?: {
          name: string;
          hash: string;
          ext: string;
          mime: string;
          path?: string;
          width: number;
          height: number;
          size: number;
          url: string;
        };
        small?: {
          name: string;
          hash: string;
          ext: string;
          mime: string;
          path?: string;
          width: number;
          height: number;
          size: number;
          url: string;
        };
        medium?: {
          name: string;
          hash: string;
          ext: string;
          mime: string;
          path?: string;
          width: number;
          height: number;
          size: number;
          url: string;
        };
        large?: {
          name: string;
          hash: string;
          ext: string;
          mime: string;
          path?: string;
          width: number;
          height: number;
          size: number;
          url: string;
        };
      };
      url: string;
      previewUrl?: string;
      provider: string;
      provider_metadata?: any;
      size: number;
      mime: string;
      hash: string;
      ext: string;
    };
  };
}

export interface StrapiNewsItem {
  id: number;
  attributes: {
    title: string;
    slug: string;
    content: string;
    summary?: string;
    author?: string;
    readTime?: number;
    category: string;
    tags?: string[];
    image: StrapiImage;
    publishedAt: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface StrapiResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiSingleResponse<T> {
  data: T;
  meta: {};
}
