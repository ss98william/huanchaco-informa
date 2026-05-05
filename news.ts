export interface NewsItem {
  slug: string;
  title: string;
  content: string;
  image: string;
  category: string;
  date: string;
  summary?: string;
  author?: string;
  readTime?: number;
  tags?: string[];
}

export const news: NewsItem[] = [
  {
    slug: "gran-evento-trujillo",
    title: "Gran Evento Trujillo 2024: La ciudad celebra su aniversario con espectáculo masivo",
    content: `
# Gran Evento Trujillo 2024: La ciudad celebra su aniversario con espectáculo masivo

La ciudad de Trujillo se viste de gala para celebrar su 486° aniversario con una programación especial que promete emocionar a locales y visitantes. El evento, que se extenderá durante toda la semana, incluye actividades culturales, musicales y gastronómicas que destacan la riqueza histórica de la "Ciudad de la Eterna Primavera".

## Programación Oficial

El alcalde de Trujillo, junto al concejo municipal, ha preparado una agenda variada que incluye:

### **Día Central - 25 de Diciembre**
- **09:00 AM**: Misa de Acción de Gracias en la Catedral
- **11:00 AM**: Desfile cívico militar por las principales avenidas
- **02:00 PM**: Espectáculo artístico en la Plaza de Armas
- **06:00 PM**: Conciertos gratuitos con artistas nacionales
- **10:00 PM**: Show pirotécnico desde el Cerro La Virgen

![Plaza de Armas de Trujillo](/images/plaza-armas-trujillo.jpg)

## Artistas Confirmados

Entre los artistas que se presentarán se encuentran:

- **Grupo 5**: La orquesta de moda del momento
- **Tony Rosado**: El ícono de la cumbia norteña
- **Los Tkach**: La banda juvenil que revoluciona la escena local
- **Erick Roncalla**: El cantautor trujillano de reconocimiento internacional

## Gastronomía Local

El evento también contará con un festival gastronómico donde se podrán degustar:

![Cabrito a la norteña](/images/cabrito-norteno.jpg)

- **Cebiche de conchas de abanico**
- **Cabrito a la norteña**
- **Sopa teóloga**
- **Shambar tradicional**
- **Dulce de leche y conservas**

## Impacto Económico

Se estima que el evento generará un movimiento económico superior a los 2 millones de soles, beneficiando a más de 500 comerciantes locales, restaurantes y servicios turísticos.

## Medidas de Seguridad

La municipalidad ha implementado un plan de seguridad integral con:

- 200 efectivos policiales
- 15 ambulancias y equipos de salud
- 10 puntos de atención al turista
- Sistema de cámaras de vigilancia 24/7

## Cómo Participar

La entrada a todos los eventos es gratuita. Se recomienda:

- Llegar con anticipación
- Usar transporte público
- Hidratarse durante el día
- Seguir las indicaciones del personal de seguridad

Este aniversario promete ser recordado como uno de los más grandiosos en la historia reciente de Trujillo, consolidando a la ciudad como un destino turístico y cultural de primer nivel en el norte del país.
    `,
    image: "/images/trujillo-evento.jpg",
    category: "Eventos",
    date: "2024-12-25",
    summary: "Trujillo celebra su aniversario con una semana de actividades culturales, musicales y gastronómicas que atraerán a miles de visitantes.",
    author: "Redacción Noticias Trujillo",
    readTime: 5,
    tags: ["trujillo", "aniversario", "eventos", "cultura", "música"]
  },
  {
    slug: "nuevo-hospital-regional",
    title: "Nuevo Hospital Regional de Trujillo: Moderno centro médico abrirá sus puertas en 2025",
    content: `
# Nuevo Hospital Regional de Trujillo: Moderno centro médico abrirá sus puertas en 2025

El Ministerio de Salud anunció la conclusión de las obras del nuevo Hospital Regional de Trujillo, una infraestructura moderna que revolucionará la atención médica en la región La Libertad. El centro de salud, con una inversión de 450 millones de soles, comenzará a operar parcialmente en el primer trimestre de 2025.

## Características del Nuevo Hospital

### **Infraestructura de Vanguardia**
- **Área construida**: 45,000 metros cuadrados
- **Capacidad**: 400 camas hospitalarias
- **Consultorios**: 120 especialidades médicas
- **Quirófanos**: 15 salas de cirugía de alta tecnología
- **UCI**: 50 camas de cuidados intensivos

### **Equipamiento Médico**
El hospital contará con tecnología de última generación:
- Resonancia magnética 3.0 Tesla
- Tomógrafo axial computarizado de 128 cortes
- Laboratorio clínico automatizado
- Banco de sangre con capacidad para 2,000 donaciones mensuales

## Especialidades Disponibles

El nuevo centro médico ofrecerá atención en:

- **Medicina Interna**: Cardiología, neumología, gastroenterología
- **Cirugía**: General, cardiovascular, neurológica, pediátrica
- **Ginecología y Obstetricia**: Maternidad de alto riesgo
- **Pediatría**: Neonatología y pediatría general
- **Emergencias**: Atención 24/7 con médicos especialistas

## Beneficios para la Población

### **Acceso Mejorado**
- Atención para más de 2 millones de habitantes
- Reducción de tiempos de espera en un 60%
- Especialidades antes solo disponibles en Lima

### **Calidad de Atención**
- Protocolos internacionales de seguridad
- Sistema digital de historias clínicas
- Telemedicina para comunidades alejadas

## Personal Médico

Se contratará:
- 200 médicos especialistas
- 300 enfermeras profesionales
- 150 técnicos en salud
- 50 administrativos

## Impacto Regional

El hospital beneficiará directamente a:
- **Trujillo**: 1.2 millones de habitantes
- **Provincias cercanas**: 800,000 habitantes
- **Departamentos vecinos**: Pacientes de Áncash y Cajamarca

## Etapas de Implementación

### **Fase 1 (Marzo 2025)**
- Apertura de consultorios externos
- Servicios de diagnóstico
- Emergencias básicas

### **Fase 2 (Junio 2025)**
- Hospitalización completa
- Quirófanos operativos
- UCI funcional

### **Fase 3 (Septiembre 2025)**
- Todas las especialidades
- Programas de prevención
- Investigación médica

Este proyecto representa un avance significativo en la salud pública de la región, posicionando a Trujillo como un centro médico de referencia en el norte del país.
    `,
    image: "/images/hospital-trujillo.jpg",
    category: "Salud",
    date: "2024-12-20",
    summary: "El moderno Hospital Regional de Trujillo, con inversión de 450 millones de soles, revolucionará la atención médica en la región a partir de 2025.",
    author: "María Fernández",
    readTime: 4,
    tags: ["salud", "hospital", "infraestructura", "medicina", "región"]
  },
  {
    slug: "feria-gastronomica-trujillo",
    title: "Feria Gastronómica Internacional reúne a más de 50 exponentes de la cocina norteña",
    content: `
# Feria Gastronómica Internacional reúne a más de 50 exponentes de la cocina norteña

Trujillo se convierte nuevamente en la capital gastronómica del norte con la celebración de la VIII Feria Gastronómica Internacional, un evento que congrega a más de 50 restaurantes, chefs y productores locales que mostrarán lo mejor de la cocina trujillana y regional.

## Destacados de la Feria

### **Restaurantes Participantes**
Entre los establecimientos más reconocidos se encuentran:

- **El Señorío de Sipán**: Comida tradicional prehispánica
- **Costanera 700**: Marisco fresco con vista al mar
- **La Casa de la Gastronomía**: Platos criollos auténticos
- **Misti**: Fusión andina con toques modernos
- **El Chifa Tung Sing**: Comida chino-peruana de 80 años de tradición

### **Platos Estrella**
Los visitantes podrán degustar:

- **Cabrito a la norteña**: Tierno y sazonado con chicha de jora
- **Cebiche de conchas de abanico**: Fresco y picante al estilo trujillano
- **Shambar**: Sopa tradicional servida los lunes
- **Sopa teóloga**: Crema de pan con leche y hierbas aromáticas
- **Humita**: Dulce o salada, envuelta en panca de maíz

## Actividades Especiales

### **Show Cooking**
Cada día, reconocidos chefs realizarán demostraciones en vivo:

- **Gastón Acurio**: Sábado 2:00 PM
- **Pedro Miguel Schiaffino**: Domingo 12:00 PM
- **Cecilia Portella**: Sábado 4:00 PM
- **Héctor Solís**: Domingo 3:00 PM

### **Talleres Gastronómicos**
- Técnicas de marinado para cebiches
- Preparación de chicha de jora
- Decoración de platos criollos
- Maridaje con vinos y piscos

## Productores Locales

La feria también destaca a:

- **Productores de pallares**: Granos de Moche y Virú
- **Piscadores**: Pescado fresco de Huanchaco
- **Agricultores**: Hortalizas de Chicama
- **Artesanos**: Cerámica y textiles para la mesa

## Zonas de Degustación

### **Paseo de los Sabores**
Calle peatonal con 20 puestos de degustación:

- Zona de mariscos y pescados
- Sector de carnes y aves
- Área de postres tradicionales
- Esquina de bebidas típicas

### **Terraza Mirador**
Espacio premium con vista a la ciudad:
- Restaurantes de alta cocina
- Bar de vinos y piscos
- Música en vivo
- Atención personalizada

## Programación Cultural

### **Música y Folklore**
- Marinera norteña en vivo
- Música criolla tradicional
- Danzas típicas de la región
- Orquesta típica de Trujillo

### **Conferencias**
- Historia de la cocina norteña
- Técnicas de cocina prehispánica
- Sostenibilidad en la gastronomía
- Futuro de la cocina peruana

## Información Práctica

### **Fechas y Horarios**
- **Fecha**: 15-17 de diciembre de 2024
- **Horario**: 11:00 AM - 10:00 PM
- **Lugar**: Plaza de Armas y calles aledañas

### **Costos**
- Entrada general: S/ 15.00
- Degustaciones: desde S/ 5.00
- Talleres: S/ 50.00 (incluye materiales)
- Terraza Mirador: S/ 100.00 (menú degustación)

### **Recomendaciones**
- Llegar temprano para evitar filas
- Vestir cómodo para caminar
- Llevar efectivo (algunos puestos no aceptan tarjetas)
- Hidratarse bien

Este evento no solo celebra la rica tradición culinaria de Trujillo, sino que también impulsa la economía local y posiciona a la ciudad como un destino gastronómico de primer nivel a nivel nacional e internacional.
    `,
    image: "/images/feria-gastronomica.jpg",
    category: "Gastronomía",
    date: "2024-12-18",
    summary: "Más de 50 restaurantes y chefs se reunirán en la VIII Feria Gastronómica para celebrar la rica cocina norteña de Trujillo.",
    author: "Carlos Mendoza",
    readTime: 6,
    tags: ["gastronomía", "feria", "trujillo", "comida", "cultura"]
  },
  {
    slug: "proyecto-solar-trujillo",
    title: "Mega proyecto solar generará energía limpia para 200,000 hogares trujillanos",
    content: `
# Mega proyecto solar generará energía limpia para 200,000 hogares trujillanos

El Ministerio de Energía y Minas aprobó la construcción del mayor parque solar de la región La Libertad, una instalación de 100 megavatios que proporcionará energía renovable a más de 200,000 hogares en Trujillo y provincias cercanas. El proyecto, con una inversión de 120 millones de dólares, comenzará a operar en 2026.

## Características del Proyecto

### **Capacidad de Generación**
- **Potencia instalada**: 100 MW
- **Paneles solares**: 300,000 unidades de alta eficiencia
- **Área total**: 200 hectáreas
- **Producción anual**: 280,000 MWh
- **Hogares beneficiados**: 200,000 familias

### **Ubicación Estratégica**
El parque solar se ubicará en:
- **Distrito**: Poroto
- **Altitud**: 500 metros sobre el nivel del mar
- **Radiación solar**: 5.8 kWh/m²/día (una de las más altas del país)
- **Conexión**: Subestación eléctrica de Trujillo

## Impacto Ambiental

### **Beneficios Ecológicos**
- **Reducción de CO₂**: 150,000 toneladas anuales
- **Equivalente**: Plantar 2.5 millones de árboles
- **Ahorro de agua**: 500,000 m³ anuales vs generación térmica
- **Cero emisiones** durante operación

### **Sostenibilidad**
- Paneles con 25 años de vida útil
- Reciclaje del 95% de componentes al final de vida
- Mínimo impacto en flora y fauna local
- Restauración de suelos post-operación

## Tecnología Avanzada

### **Sistema de Seguimiento**
- **Seguidores solares**: Movimiento dual eje
- **Eficiencia**: 35% más de generación que sistemas fijos
- **Control**: Sistema automatizado con IA
- **Mantenimiento**: Predictivo y preventivo

### **Almacenamiento de Energía**
- **Baterías**: 50 MWh de capacidad
- **Tecnología**: Litio-ion de larga duración
- **Autonomía**: 4 horas sin sol
- **Respuesta**: Milisegundos para estabilizar red

## Beneficios Económicos

### **Creación de Empleos**
- **Construcción**: 500 puestos de trabajo temporal
- **Operación**: 80 empleos permanentes
- **Mantenimiento**: 30 técnicos especializados
- **Servicios**: 100 empleos indirectos

### **Reducción de Costos**
- **Ahorro familiar**: S/ 40 mensuales en recibo de luz
- **Tarifa eléctrica**: 15% más económica que promedio nacional
- **Competencia**: Presiona a bajar precios de generadores térmicos
- **Inversión**: Retorno en 8 años

## Conexión a Red Nacional

### **Infraestructura Eléctrica**
- **Línea de transmisión**: 30 km hasta subestación
- **Transformadores**: 4 unidades de 25 MW cada una
- **Sistema de control**: SCADA integrado al SINAC
- **Monitoreo**: 24/7 desde COES

### **Calidad de Servicio**
- **Disponibilidad**: 98% del tiempo
- **Factor de planta**: 28% (alto para solar)
- **Estabilidad**: Mejora voltaje en red local
- **Confianza**: Reduce apagones en temporada de verano

## Desarrollo Comunitario

### **Programas Sociales**
- **Capacitación**: 200 técnicos en energía solar
- **Educación**: Charlas en colegios sobre renovables
- **Electrificación**: 50 comunidades rurales cercanas
- **Proyectos**: Fondos para desarrollo local

### **Beneficios Directos**
- **Impuestos**: S/ 5 millones anuales para municipalidad
- **Compras**: 60% de proveedores locales
- **Servicios**: Contratos con empresas regionales
- **Turismo**: Visitas educativas al parque solar

## Cronograma de Ejecución

### **Fase 1 (2024-2025)**
- Estudios de impacto ambiental
- Permisos y licencias
- Preparación del terreno
- Contratación de proveedores

### **Fase 2 (2025-2026)**
- Construcción de infraestructura
- Instalación de paneles solares
- Montaje de sistemas eléctricos
- Pruebas y puesta en marcha

### **Fase 3 (2026 en adelante)**
- Operación comercial
- Mantenimiento preventivo
- Optimización de rendimiento
- Expansión futura

## Perspectivas Futuras

El éxito de este proyecto abrirá la puerta para:

- **Expansión**: Fase II de 50 MW adicionales
- **Replicación**: Otros distritos de La Libertad
- **Tecnología**: Investigación en almacenamiento
- **Exportación**: Experiencia a otras regiones

Este proyecto posiciona a Trujillo como líder en energía renovable y contribuye significativamente a la meta nacional de alcanzar el 40% de energía limpia para 2030.
    `,
    image: "/images/parque-solar.jpg",
    category: "Energía",
    date: "2024-12-15",
    summary: "Parque solar de 100 MW proporcionará energía limpia a 200,000 hogares, reduciendo emisiones y costos eléctricos en Trujillo.",
    author: "Ing. Luis Torres",
    readTime: 7,
    tags: ["energía", "solar", "renovable", "medio ambiente", "tecnología"]
  },
  {
    slug: "universidad-nacional-trujillo-rankings",
    title: "UNT alcanza puesto 15 en ranking nacional de universidades: Mejora en investigación y empleabilidad",
    content: `
# UNT alcanza puesto 15 en ranking nacional de universidades: Mejora en investigación y empleabilidad

La Universidad Nacional de Trujillo (UNT) ha escalado al puesto número 15 en el ranking nacional de universidades, superando a 15 instituciones educativas y consolidándose como la segunda mejor casa de estudios del norte del país. El avance se atribuye a mejoras significativas en investigación científica, empleabilidad de egresados e infraestructura.

## Resultados del Ranking

### **Posiciones Nacionales**
- **UNT**: Puesto 15 (subió 5 posiciones)
- **UPN**: Puesto 14
- **UNP**: Puesto 17
- **UNSA**: Puesto 13
- **PUCP**: Puesto 1 (líder nacional)

### **Indicadores Clave**
- **Investigación**: 3.2/5.0 (+0.8 puntos)
- **Empleabilidad**: 85% egresados trabajando (+12%)
- **Infraestructura**: 4.1/5.0 (+0.5 puntos)
- **Internacionalización**: 2.8/5.0 (+0.3 puntos)

## Fortalezas Académicas

### **Facultades Destacadas**
Las carreras mejor posicionadas nacionalmente:

1. **Medicina Humana**: Puesto 8 nacional
2. **Ingeniería Civil**: Puesto 12 nacional
3. **Arquitectura**: Puesto 10 nacional
4. **Derecho**: Puesto 18 nacional
5. **Ciencias Biológicas**: Puesto 11 nacional

### **Programas de Estudio**
- **Pregrado**: 42 programas académicos
- **Posgrado**: 28 maestrías y 8 doctorados
- **Tecnológicos**: 15 carreras técnicas
- **Virtual**: 8 programas en línea

## Investigación Científica

### **Proyectos Actuales**
- **Investigación básica**: 45 proyectos en ejecución
- **Investigación aplicada**: 32 proyectos con industria
- **Publicaciones**: 180 artículos ISI/Scopus (2024)
- **Patentes**: 8 solicitudes presentadas
- **Convenios**: 25 acuerdos internacionales

### **Grupos de Investigación**
- **Ciencias de la Salud**: 8 grupos reconocidos
- **Ingeniería y Tecnología**: 6 grupos
- **Ciencias Sociales**: 5 grupos
- **Humanidades**: 4 grupos

### **Financiamiento**
- **FONDECYT**: S/ 2.5 millones en proyectos
- **Sector privado**: S/ 1.8 millones en convenios
- **Cooperación internacional**: S/ 800,000

## Empleabilidad de Egresados

### **Tasa de Empleo**
- **Primer año**: 78% de egresados empleados
- **Tercer año**: 85% (promedio nacional: 72%)
- **Quinto año**: 92% en carreras técnicas

### **Sectores Laborales**
- **Sector público**: 35% de egresados
- **Empresa privada**: 45%
- **Emprendimiento**: 12%
- **Estudios continuos**: 8%

### **Salarios Promedio**
- **Ingeniería**: S/ 3,500 mensuales
- **Medicina**: S/ 4,200 mensuales
- **Administración**: S/ 2,800 mensuales
- **Humanidades**: S/ 2,200 mensuales

## Infraestructura Modernizada

### **Nuevos Edificios**
- **Laboratorio de Ciencias**: S/ 25 millones
- **Biblioteca Central**: S/ 18 millones
- **Centro de Innovación**: S/ 12 millones
- **Complejo Deportivo**: S/ 8 millones

### **Tecnología Educativa**
- **Aulas virtuales**: 40 salas equipadas
- **Laboratorios computación**: 8 laboratorios
- **Plataforma online**: Sistema LMS actualizado
- **Red WiFi**: Cobertura 100% campus

## Internacionalización

### **Convenios Internacionales**
- **Universidades**: 45 convenios vigentes
- **Países**: 12 naciones colaboradoras
- **Movilidad**: 150 estudiantes intercambio/año
- **Profesores visitantes**: 25 académicos/año

### **Programas Conjuntos**
- **Doble titulación**: 5 programas con España
- **Investigación conjunta**: 8 proyectos internacionales
- **Publicaciones**: 45 artículos co-autoría internacional
- **Congresos**: 3 eventos internacionales organizados

## Desarrollo Estudiantil

### **Movilidad Estudiantil**
- **Becas**: 200 becas académicas
- **Intercambio**: 80 estudiantes al extranjero
- **Prácticas**: 150 empresas conveniadas
- **Voluntariado**: 25 programas sociales

### **Vida Universitaria**
- **Deportes**: 15 disciplinas competitivas
- **Cultura**: 8 grupos artísticos
- **Emprendimiento**: 5 incubadoras de proyectos
- **Extensión**: 30 programas comunitarios

## Proyecciones Futuras

### **Metas 2025-2030**
- **Ranking nacional**: Top 10
- **Investigación**: 300 publicaciones/año
- **Internacionalización**: 60 convenios
- **Empleabilidad**: 90% egresados

### **Inversiones Programadas**
- **Hospital universitario**: S/ 80 millones
- **Centro tecnológico**: S/ 45 millones
- **Vivienda estudiantil**: S/ 25 millones
- **Sostenibilidad**: S/ 15 millones

## Reconocimientos

### **Distinciones Recientes**
- **Mejor universidad pública del norte**: 3 años consecutivos
- **Líder en investigación regional**: Ranking CONCYTEC
- **Excelencia en gestión**: Premio a la calidad educativa
- **Compromiso social**: Reconocimiento ONGs internacionales

Este avance posiciona a la UNT como una institución educativa de excelencia, contribuyendo al desarrollo de la región y formando profesionales competitivos a nivel nacional e internacional.
    `,
    image: "/images/universidad-unt.jpg",
    category: "Educación",
    date: "2024-12-12",
    summary: "La UNT escala al puesto 15 nacional gracias a mejoras en investigación, empleabilidad e infraestructura educativa.",
    author: "Dra. Ana Morales",
    readTime: 8,
    tags: ["educación", "universidad", "unt", "investigación", "ranking"]
  }
];

// Función para obtener una noticia por slug
export function getNewsBySlug(slug: string): NewsItem | undefined {
  return news.find(item => item.slug === slug);
}

// Función para obtener noticias por categoría
export function getNewsByCategory(category: string): NewsItem[] {
  return news.filter(item => item.category === category);
}

// Función para obtener noticias recientes
export function getRecentNews(limit: number = 5): NewsItem[] {
  return news
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}

// Función para obtener todas las categorías
export function getCategories(): string[] {
  return Array.from(new Set(news.map(item => item.category)));
}

// Función para buscar noticias
export function searchNews(query: string): NewsItem[] {
  const searchTerm = query.toLowerCase();
  return news.filter(item => 
    item.title.toLowerCase().includes(searchTerm) ||
    item.content.toLowerCase().includes(searchTerm) ||
    item.summary?.toLowerCase().includes(searchTerm) ||
    item.category.toLowerCase().includes(searchTerm) ||
    item.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
  );
}
