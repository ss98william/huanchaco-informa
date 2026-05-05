# Documentación: Uso de Imágenes con Next.js Image Component

## ✅ Implementación completada

### 1. **NewsContent Component**
Se ha creado un componente `NewsContent` que procesa el contenido de las noticias y convierte automáticamente las imágenes markdown en componentes `Image` de Next.js.

### 2. **Sintaxis en el contenido**
En el archivo `news.ts`, las imágenes se pueden agregar usando sintaxis markdown:

```markdown
![Texto alternativo](/ruta/imagen.jpg)
```

### 3. **Características implementadas**

#### **Responsive Design**
- Todas las imágenes usan `aspect-[16/9]` para mantener proporción
- Responsive con `sizes` optimizados para diferentes breakpoints

#### **Optimización**
- Componente `Image` de Next.js con optimización automática
- Lazy loading por defecto
- WebP/AVIF automáticos cuando sea posible

#### **Accesibilidad**
- Atributos `alt` desde el texto alternativo markdown
- Títulos descriptivos para lectores de pantalla

#### **Rendimiento**
- `priority={true}` para imagen principal del artículo
- `fill` prop para layouts flexibles
- `sizes` para responsive loading

## 📋 Ejemplos de uso

### En news.ts:
```typescript
{
  slug: "gran-evento-trujillo",
  title: "Gran Evento Trujillo 2024",
  content: `
# Gran Evento Trujillo 2024

La ciudad celebra su aniversario con eventos especiales.

![Plaza de Armas de Trujillo](/images/plaza-armas-trujillo.jpg)

## Programación

Eventos culturales y musicales.

![Cabrito a la norteña](/images/cabrito-norteno.jpg)

La gastronomía local será protagonista.
  `,
  image: "/images/trujillo-evento.jpg", // Imagen principal
  // ... otras props
}
```

### En la página dinámica:
```tsx
import NewsContent from '../../../components/NewsContent';

// En el componente
<NewsContent content={newsItem.content} />
```

## 🎯 Resultado

El sistema ahora:
1. **Detecta automáticamente** imágenes markdown en el contenido
2. **Convierte** a componentes `Image` de Next.js
3. **Mantiene** el texto y formato del contenido
4. **Optimiza** la carga de imágenes
5. **Es responsive** y accesible

## 📁 Estructura de imágenes recomendada

```
public/
├── images/
│   ├── trujillo-evento.jpg
│   ├── plaza-armas-trujillo.jpg
│   ├── cabrito-norteno.jpg
│   ├── hospital-trujillo.jpg
│   ├── feria-gastronomica.jpg
│   ├── parque-solar.jpg
│   └── universidad-unt.jpg
```

## 🔧 Configuración de Next.js

El componente `Image` está configurado para:
- Dominios externos si es necesario (en `next.config.mjs`)
- Optimización automática de formatos
- Placeholder blur si se desea
- Tamaños responsive

## ✨ Beneficios

- **SEO mejorado** con imágenes optimizadas
- **Rendimiento superior** con lazy loading
- **Accesibilidad** completa
- **Responsive automático**
- **Mantenimiento fácil** con sintaxis markdown
