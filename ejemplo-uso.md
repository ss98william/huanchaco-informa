# Ejemplo de uso correcto de NewsCard con slugs

## Problema resuelto
Antes el componente NewsCard generaba slugs dinámicamente desde el título, lo que causaba inconsistencias con los slugs predefinidos en `news.ts`.

## Solución implementada

### 1. NewsCardProps actualizado
```typescript
export type NewsCardProps = {
  // ... otras props
  slug: string; // Campo slug ahora es requerido
  // ... otras props
};
```

### 2. Uso correcto del componente
```typescript
import { news } from '@/news';
import NewsCard from '@/components/NewsCard';

// Mapear correctamente las noticias
const newsCards = news.map(item => (
  <NewsCard
    key={item.slug}
    title={item.title}
    summary={item.summary || ''}
    imageSrc={item.image}
    imageAlt={item.title}
    date={item.date}
    category={item.category}
    slug={item.slug} // ← Importante: pasar el slug real
  />
));
```

### 3. Rutas generadas correctamente
- `/noticia/gran-evento-trujillo` ✅
- `/noticia/nuevo-hospital-regional` ✅
- `/noticia/feria-gastronomica-trujillo` ✅
- `/noticia/proyecto-solar-trujillo` ✅
- `/noticia/universidad-nacional-trujillo-rankings` ✅

### 4. Página dinámica funcionando
La página `/app/noticia/[slug]/page.tsx` ahora:
- Busca correctamente usando `getNewsBySlug(params.slug)`
- Muestra el contenido real de la noticia
- Maneja 404 cuando el slug no existe

## Flujo completo
1. Usuario hace clic en NewsCard
2. Link navega a `/noticia/${slug}` con el slug correcto
3. Página dinámica busca la noticia usando el slug
4. Muestra el contenido completo o error 404

## Validaciones agregadas
- NewsCard valida que `slug` sea proporcionado
- Si falta el slug, muestra advertencia en consola
- Previene navegación incorrecta

## Resultado
✅ No más errores "Noticia no encontrada"
✅ Navegación consistente y predecible
✅ TypeScript correctamente tipado
✅ Código mantenible y escalable
