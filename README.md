# 🐛 Gregorio Samsa (Demo) — Aprende entomología al estilo Duolingo

Prototipo web (Fase 1) de una app de aprendizaje de entomología con mecánica
tipo Duolingo. La primera unidad cubre el **Orden Diptera**, con contenido real
derivado de la presentación `Diptera.pptx` (Profs. Javier Martínez y Francisco
Serna) articulada con el libro de Borror (_cap. 34, Order Diptera — Flies_).

## ✨ Qué incluye

- **Mapa de lecciones** estilo Duolingo (todas las lecciones están desbloqueadas).
- **4 tipos de ejercicio:**
  - Opción múltiple
  - Completar el espacio (acepta variantes y tolera acentos)
  - Emparejar (familia ↔ carácter/hábito)
  - Ordenar la clasificación taxonómica
- **Gamificación:** XP, racha diaria (🔥), corazones/vidas (❤️), barra de progreso.
- **Progreso persistente** en `localStorage` (XP, racha y lecciones completadas).
- **Contenido real de Diptera**. La primera sección, _General_, tiene una lección
  sobre hábitos alimentarios (fitofagia, zoofagia, saprofagia, micetofagia y
  ambiente), fenotipo extendido y tipos de daño mecánico en plantas.
  La segunda sección, _Orden Diptera_, tiene un módulo de contexto general
  (taxonomía y mapa morfológico) y un módulo por bloque de caracteres (cabeza,
  tórax, alas, patas, abdomen, estados inmaduros y daño).
  Una tercera sección, _Familias - Diptera_, responde a la pregunta de cómo agrupar
  las familias con caracteres diagnósticos: una lección con los cuatro bloques
  (Nematocera, Brachycera basal, Acalyptratae y Calyptratae), una lección por bloque,
  una lección de Identificación (ordenar los caracteres que llevan a cada una de las 23 familias),
  una lección de Hábitos y daño basada en el material de clase
  y tres módulos sobre la importancia económica y los hábitos alimentarios de las
  familias en el agro (plagas fitófagas, benéficos y familias pecuarias o sanitarias).
  Una cuarta sección, _Heteroptera_, tiene una lección de Identificación, basada en
  `Presentación_Hemiptera.pdf` y en la clase del 17 de noviembre de 2026: ordenar los
  caracteres (infraorden, fórmula antena–probóscide, superfamilia y familia) que llevan a
  cada familia o infraorden. Otra lección, _Hábitos y daño_, repasa el hábito alimentario,
  el cultivo y el daño de cada familia, con tarjetas, emparejar y preguntas.
  Una quinta sección, _Hymenoptera_, tiene otra lección de Identificación, basada en las
  clases 39, 41 y 44: ordenar los caracteres (suborden, infraorden, grupo y familia) que llevan
  a cada familia vista, incluidas las microavispas parasitoides. Otra lección, _Hábitos y daño_, repasa el hábito
  alimentario y el daño de cada familia.
  Una sexta sección, _Coleoptera_, tiene una lección de Identificación: ordenar los caracteres
  (suborden, bloque tarsomeral y familia) que llevan a cada una de las 18 familias vistas.
  Una séptima sección, _Órdenes menores_, tiene una lección de Identificación con los
  hexápodos de los órdenes menores (no insectos, ápteros, paleópteros, hemimetábolos y
  holometábolos menores), con familias en Odonata, Dermaptera y Orthoptera.
- **Reconocimiento por foto:** en Diptera, Heteroptera, Hymenoptera, Coleoptera y Órdenes
  menores, una lección justo
  después de Identificación muestra la foto del insecto y pide escribir su nombre; al
  responder, resume sus caracteres diagnósticos. Las fotos salen en orden aleatorio en
  cada intento.
- **Galería de imágenes** (tarjeta en el mapa): todas las fotos y diagramas de la app, con
  buscador, filtro por sección y etiquetas con las lecciones donde aparece cada una. Al
  tocar una etiqueta se abre la lección en esa tarjeta. Una visita desde la galería no
  cuenta como lección completada.
- **Tarjetas de repaso** al inicio de cada módulo (tipo `info`, no puntúan).
- **Glosario con buscador** (botón en el mapa y botón 📖 dentro de cada lección,
  sin perder el avance). Busca por término, alias o palabras de la definición, sin
  distinguir tildes ni mayúsculas, con filtro por categoría. Cada término indica en
  qué lecciones aparece, y cualquier palabra buscada muestra las lecciones donde se
  usa, aunque no tenga entrada propia. Los términos están en `src/data/glosario.js`.
- **Tema oscuro**, pensado para estudiar de noche.
- **Opciones en orden aleatorio** en cada intento de una lección (opción múltiple,
  emparejar y ordenar). El orden se mantiene fijo mientras dura el intento.
- **Botón "← Atrás"** en las lecciones. Al volver a un ejercicio ya respondido se
  muestra la solución (modo repaso) y no se vuelve a puntuar.
- **Imágenes opcionales** en cualquier paso: basta con agregar al ejercicio
  `image: { src, alt, caption, reveal, credit, link }`, o `images: [ … ]` con una lista
  de varias, que se muestran una debajo de otra. `caption` siempre se
  ve; `reveal` solo después de responder (útil para no dar la pista en
  ejercicios de identificación); `credit` y `link` muestran la atribución. Al
  tocar una imagen se abre ampliada, útil para leer las etiquetas de un diagrama.

## ▶️ Cómo ejecutarlo

La app usa React, ReactDOM y Babel cargados desde un CDN (unpkg) y transpila el
JSX en el navegador, así que **no requiere `npm install`**. Solo necesitas
servirla por HTTP (abrir el archivo con `file://` no funciona por las reglas de
seguridad del navegador).

Con Python (ya instalado en la mayoría de sistemas):

```bash
cd /ruta/al/proyecto
python3 -m http.server 5500
```

Con Node (alternativa):

```bash
npx serve . -l 5500
```

Luego abre: **http://localhost:5500**

> La primera carga descarga React desde un CDN (con fallback entre unpkg,
> jsDelivr y cdnjs); después queda en caché del navegador.

## 🗂️ Estructura

```
index.html              # Punto de entrada: carga React (CDN) y los scripts
build.sh                # Regenera los .js a partir de los .jsx (requiere bun)
src/
├── styles.css          # Estilos (tema verde entomológico, mobile-first)
├── data/
│   └── diptera.js       # CONTENIDO del curso (única fuente de verdad)
├── exercises.jsx        # FUENTE: componentes de ejercicios (editar aquí)
├── exercises.js         # Generado: JSX transpilado a JS plano (lo carga el navegador)
├── app.jsx              # FUENTE: pantallas y gamificación (editar aquí)
└── app.js               # Generado: JSX transpilado a JS plano (lo carga el navegador)
```

> El navegador carga los `.js` ya transpilados (no hay Babel en runtime, por eso
> funciona bien en móvil y en GitHub Pages). Si editas un `.jsx`, regenera los
> `.js` con `bash build.sh`.

## 📈 Cómo crece el contenido

Todo el contenido vive en `src/data/diptera.js`. Para añadir una lección, agrega
un objeto al array `lessons` de la unidad; para una unidad nueva (otro orden de
insectos), agrega un objeto al array `units`. Cada ejercicio declara su `type`
(`multiple-choice`, `fill-blank`, `match`, `order`) y el motor hace el resto.

## 🚀 Siguiente fase (plan acordado)

Fase 2: migrar a **React Native + Expo** (iOS, Android y web con un solo código)
y **Supabase** (PostgreSQL + Auth + Storage) para:

- Cuentas de usuario y sincronización de progreso entre dispositivos.
- Imágenes reales de insectos (ejercicios de imagen-nombre) y audios de clase.
- Modelar la taxonomía jerárquica en tablas relacionales.

La lógica de ejercicios y la estructura de datos de esta fase están pensadas
para migrar casi sin cambios: `diptera.js` se convierte en filas de base de
datos y `exercises.jsx` en componentes React Native.
