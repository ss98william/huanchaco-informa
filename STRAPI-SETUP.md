# 🛠️ Configuración Rápida de Strapi

## ⚠️ **Errores comunes y soluciones**

### **Error 404 en API**
Si ves este error:
```
Error: Strapi API error: 404 Not Found
```

**Solución:** Asegúrate de que:
1. Strapi esté corriendo en `http://localhost:1337`
2. El Content Type "news" exista en tu Strapi
3. Los campos coincidan con los tipos esperados

---

## 📋 **Estructura requerida en Strapi**

### **Content Type: news**
Debes crear este Content Type en tu panel de Strapi con estos campos:

| Campo | Tipo | Requerido |
|-------|------|-----------|
| title | Text | ✅ |
| slug | Text | ✅ (único) |
| content | Rich Text | ✅ |
| summary | Text | ❌ |
| author | Text | ❌ |
| readTime | Number | ❌ |
| category | Text | ✅ |
| tags | JSON | ❌ |
| image | Media (single) | ✅ |
| publishedAt | Date | ✅ |

---

## 🔧 **Configuración en Strapi**

### **1. Crear Content Type**
1. Ve a Content-Type Builder
2. Crea nuevo Content Type llamado "news"
3. Agrega los campos según la tabla arriba
4. Configura el campo `slug` como Unique Field
5. Guarda y reinicia el servidor

### **2. Configurar permisos**
1. Ve a Settings → Roles → Public
2. Habilita permisos para:
   - `find` en news
   - `findOne` en news
3. Ve a Settings → Users → API Token
4. Crea un token con permisos adecuados

### **3. Probar la API**
```bash
# Test básico
curl http://localhost:1337/api/news

# Test con parámetros
curl "http://localhost:1337/api/news?populate=image&sort=publishedAt:desc"
```

---

## 🚀 **Endpoints que funcionan**

### **Obtener noticias**
```
GET /api/news?populate=image&sort=publishedAt:desc&pagination[pageSize]=10
```

### **Buscar por slug**
```
GET /api/news?filters[slug][$eq]=tu-slug&populate=image
```

### **Filtrar por categoría**
```
GET /api/news?filters[category][$eq]=Eventos&populate=image
```

---

## 🔍 **Debugging**

### **Verificar estructura de datos**
Visita `http://localhost:1337/api/news` en tu navegador para ver la estructura real que devuelve Strapi.

### **Logs del servidor**
Revisa los logs de Strapi para ver errores:
```bash
cd tu-proyecto-strapi
npm run develop
```

---

## ⚡ **Si todo falla - Modo fallback**

Descomenta temporalmente la importación de Strapi y usa los datos estáticos:

```typescript
// import { getRecentNews } from '@/lib/strapi';
import { getRecentNews } from '@/news'; // Temporal
```

Esto te permitirá continuar desarrollando mientras configuras Strapi.

---

## 📞 **Soporte**

Si aún tienes problemas:
1. Verifica que `http://localhost:1337/api/news` devuelva datos
2. Revisa los logs de Strapi y Next.js
3. Compara la estructura de datos con los tipos TypeScript
4. Asegúrate de que los permisos estén configurados

Una vez que la API funcione, descomenta la línea de importación de Strapi.
