// Configuración de la aplicación
export const APP_CONFIG = {
  // Cambia a true cuando tengas Strapi configurado
  USE_STRAPI: true,
  
  // URL de Strapi (solo se usa si USE_STRAPI es true)
  STRAPI_URL: process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337',
  
  // Modo desarrollo
  DEV_MODE: process.env.NODE_ENV === 'development',
};
