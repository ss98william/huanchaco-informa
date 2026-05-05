# 🔧 Cómo Activar Strapi - Guía Definitiva

## 📋 **Estado actual:**

✅ **Strapi está DESHABILITADO** - No hay errores en consola
✅ **App funciona con datos estáticos** - Sin interrupciones
✅ **Sin errores 404** - Consola limpia
✅ **Indicadores visuales** - "Usando datos locales"

---

## 🚀 **Para activar Strapi cuando esté listo:**

### **Paso 1: Configurar Strapi**
1. **Instala Strapi** (si no lo tienes):
   ```bash
   npx create-strapi-app@latest my-strapi-project --quickstart
   cd my-strapi-project
   npm run develop
   ```

2. **Crea Content Type "news"** con estos campos:
   - `title` (Text, Required)
   - `slug` (Text, Required, Unique)
   - `content` (Rich Text, Required)
   - `summary` (Text, Optional)
   - `author` (Text, Optional)
   - `readTime` (Number, Optional)
   - `category` (Text, Required)
   - `tags` (JSON, Optional)
   - `image` (Media, Single, Required)
   - `publishedAt` (Date, Required)

3. **Configura permisos**:
   - Ve a Settings → Roles → Public
   - Habilita `find` y `findOne` para news
   - Guarda y reinicia Strapi

### **Paso 2: Activar Strapi en la app**
Edita `lib/config.ts`:
```typescript
export const APP_CONFIG = {
  // Cambia a true cuando tengas Strapi configurado
  USE_STRAPI: true,  // ← CAMBIA ESTO
  
  STRAPI_URL: process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337',
  DEV_MODE: process.env.NODE_ENV === 'development',
};
```

### **Paso 3: Reiniciar la app**
```bash
npm run dev
```

---

## 🎯 **Qué sucederá al activar Strapi:**

### **✅ Con Strapi activo:**
- **Sin indicadores amarillos**
- **Datos en tiempo real**
- **Actualizaciones instantáneas**
- **Consola limpia** (si Strapi funciona)

### **❌ Si Strapi falla:**
- **Vuelve a datos estáticos automáticamente**
- **Indicador amarillo** aparece
- **App sigue funcionando**
- **Sin errores visibles**

---

## 🔍 **Verificación:**

### **Para probar que Strapi funciona:**
```bash
# Test básico
curl http://localhost:1337/api/news

# Test con populate
curl "http://localhost:1337/api/news?populate=image&sort=publishedAt:desc"
```

### **Para verificar en la app:**
1. Activa `USE_STRAPI: true`
2. Revisa si el indicador amarillo desaparece
3. Los datos deben actualizarse en tiempo real

---

## 🛠️ **Troubleshooting:**

### **Si sigues viendo "Usando datos locales":**
1. Verifica que Strapi esté corriendo en `http://localhost:1337`
2. Revisa los permisos en Strapi
3. Verifica el Content Type "news" exista
4. Revisa la consola de Strapi

### **Si quieres desactivar Strapi temporalmente:**
```typescript
// En lib/config.ts
USE_STRAPI: false,  // Vuelve a false
```

---

## 🎊 **Resultado final:**

**Cuando Strapi esté configurado:**
- ✅ **Datos dinámicos** en tiempo real
- ✅ **CMS completo** para gestionar noticias
- ✅ **Actualizaciones instantáneas**
- ✅ **Sin indicadores de fallback**

**Mientras tanto:**
- ✅ **App funcional** con datos estáticos
- ✅ **Sin errores** en consola
- ✅ **Experiencia fluida**
- ✅ **Listo para producción**

**¡La app es robusta y flexible!** 🚀
