// =============================================================================
// APP PRINCIPAL — Gregorio Samsa (Demo)
// Pantallas: Home (mapa de lecciones) · Lesson (ejercicios) · Result
// Gamificación: XP, racha diaria, corazones. Persistencia en localStorage.
// =============================================================================

// Envuelto en IIFE para aislar el scope (ver nota en exercises.jsx).
(function () {
  const { useState, useEffect, useRef, useCallback } = React;
  const UNITS = window.COURSE.units;
  // Lista plana de lecciones, en el orden del mapa.
  const ALL_LESSONS = UNITS.flatMap((u) => u.lessons);
  // Nombre de cada lección para los chips del glosario. Si dos lecciones tienen
  // el mismo título (p. ej. «Identificación»), se añade el nombre de la sección.
  const LESSON_LABEL = UNITS.flatMap((u) =>
    u.lessons.map((l) =>
      ALL_LESSONS.filter((x) => x.title === l.title).length > 1
        ? l.title + " · " + u.title
        : l.title,
    ),
  );
  // Índice global de la primera lección de cada sección.
  const UNIT_START = UNITS.map((_, k) =>
    UNITS.slice(0, k).reduce((n, u) => n + u.lessons.length, 0),
  );

  // ----------------------------------------------------------------- glosario (datos)
  const GLOSSARY = window.GLOSSARY || [];
  const GLOSSARY_CATEGORIES = window.GLOSSARY_CATEGORIES || [];
  // Minúsculas y sin tildes, para que "vertex" encuentre "Vértex".
  const norm = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  // Todos los textos de una lección (preguntas, opciones, tarjetas, explicaciones).
  function collectStrings(o, out) {
    if (typeof o === "string") out.push(o);
    else if (Array.isArray(o)) o.forEach((x) => collectStrings(x, out));
    else if (o && typeof o === "object")
      Object.keys(o).forEach((k) => {
        if (k !== "type" && k !== "image") collectStrings(o[k], out);
      });
    return out;
  }
  const LESSON_TEXT = ALL_LESSONS.map((l) =>
    norm(collectStrings(l.exercises, []).join(" \n ")),
  );
  // Cada entrada con textos normalizados para buscar y las lecciones donde aparece.
  const GL = GLOSSARY.map((e) => {
    const base = e.term.replace(/\s*\(.*?\)/g, "");
    const needles = (e.find || [base].concat(e.aliases))
      .map(norm)
      .filter((n) => n.length >= (e.find ? 3 : 4));
    return Object.assign({}, e, {
      _t: norm(e.term),
      _a: e.aliases.map(norm),
      _d: norm(e.definition),
      _c: norm(e.category),
      lessons: ALL_LESSONS.map((_, i) => i).filter((i) =>
        needles.some((n) => LESSON_TEXT[i].includes(n)),
      ),
    });
  });

  // ----------------------------------------------------------------- persistencia
  const SAVE_KEY = "entomovia:progress:v1";

  function loadProgress() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { xp: 0, streak: 0, lastDay: null, completed: {} };
  }

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function useProgress() {
    const [state, setState] = useState(loadProgress);

    useEffect(() => {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    }, [state]);

    const completeLesson = useCallback((lessonId, xpGained) => {
      setState((prev) => {
        const today = todayStr();
        let streak = prev.streak;
        if (prev.lastDay !== today) {
          const yesterday = new Date(Date.now() - 86400000)
            .toISOString()
            .slice(0, 10);
          streak = prev.lastDay === yesterday ? prev.streak + 1 : 1;
        }
        return {
          ...prev,
          xp: prev.xp + xpGained,
          streak,
          lastDay: today,
          completed: { ...prev.completed, [lessonId]: true },
        };
      });
    }, []);

    return { state, completeLesson };
  }

  // ----------------------------------------------------------------- Top bar
  function TopBar({ xp, streak, hearts }) {
    return (
      <div className="topbar">
        <span className="brand">🐛 Gregorio Samsa (Demo)</span>
        <span className="stat streak">🔥 {streak}</span>
        <span className="stat xp">⭐ {xp}</span>
        <span className="stat hearts">{"❤️".repeat(hearts) || "💔"}</span>
      </div>
    );
  }

  // ----------------------------------------------------------------- Home
  function Home({ progress, onStart, onGlossary, onGallery }) {
    return (
      <div className="home">
        <div className="home-tools">
          <button className="glossary-card" onClick={onGlossary}>
            <span className="gc-icon">📖</span>
            <span className="gc-text">
              <strong>Glosario</strong>
              <small>Busca cualquier concepto de la app</small>
            </span>
            <span className="gc-arrow">›</span>
          </button>
          <button className="glossary-card" onClick={onGallery}>
            <span className="gc-icon">🖼️</span>
            <span className="gc-text">
              <strong>Galería de imágenes</strong>
              <small>Mira todas las fotos y ve a su tarjeta</small>
            </span>
            <span className="gc-arrow">›</span>
          </button>
        </div>
        {UNITS.map((unit, k) => (
          <div className="unit-block" key={unit.id}>
            <div className="unit-header">
              <h1>{unit.title}</h1>
              {unit.subtitle && <p>{unit.subtitle}</p>}
            </div>
            <div className="path">
              {unit.lessons.map((lesson, j) => {
                const i = UNIT_START[k] + j; // índice global de la lección
                const done = progress.completed[lesson.id];
                // Todas las lecciones están desbloqueadas: se puede estudiar en cualquier orden.
                const cls = "lesson-node" + (done ? " done" : "");
                return (
                  <div className="node-row" key={lesson.id}>
                    <button
                      className={cls}
                      title={lesson.title}
                      onClick={() => onStart(i)}
                    >
                      {done ? "✓" : lesson.icon}
                    </button>
                    <span className="lesson-label">{lesson.title}</span>
                    {j < unit.lessons.length - 1 && (
                      <div className="connector" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Devuelve una permutación aleatoria de los índices 0..n-1 (Fisher-Yates).
  function randomOrder(n) {
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Icono ✕ dibujado en SVG: algunos sistemas no tienen el glifo en su fuente.
  function CloseIcon() {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M5 5l14 14M19 5L5 19" />
      </svg>
    );
  }

  // Imagen ampliada con zoom: doble toque (o doble clic), rueda del ratón,
  // pellizco con dos dedos y arrastre para moverse cuando está acercada.
  function ZoomImage({ src, alt, onClose }) {
    const stageRef = useRef(null);
    const imgRef = useRef(null);
    const [view, setView] = useState({ s: 1, x: 0, y: 0 });
    const viewRef = useRef(view);
    const pointers = useRef(new Map());
    const gesture = useRef({
      tapTime: 0,
      tapX: 0,
      tapY: 0,
      moved: false,
      dist: 0,
      scale: 1,
    });
    const MAX_ZOOM = 6;

    function setV(v) {
      viewRef.current = v;
      setView(v);
    }
    // Mantiene la imagen dentro del recuadro al moverla.
    function clamp(v) {
      const st = stageRef.current;
      const im = imgRef.current;
      if (!st || !im) return v;
      const mx = Math.max(0, (im.offsetWidth * v.s - st.clientWidth) / 2);
      const my = Math.max(0, (im.offsetHeight * v.s - st.clientHeight) / 2);
      return {
        s: v.s,
        x: Math.min(mx, Math.max(-mx, v.x)),
        y: Math.min(my, Math.max(-my, v.y)),
      };
    }
    // Posición relativa al centro del recuadro.
    function rel(clientX, clientY) {
      const r = stageRef.current.getBoundingClientRect();
      return {
        x: clientX - r.left - r.width / 2,
        y: clientY - r.top - r.height / 2,
      };
    }
    // Acerca o aleja manteniendo fijo el punto (cx, cy).
    function zoomAt(cx, cy, scale) {
      const v = viewRef.current;
      const ns = Math.min(MAX_ZOOM, Math.max(1, scale));
      if (ns <= 1.01) {
        setV({ s: 1, x: 0, y: 0 });
        return;
      }
      const k = ns / v.s;
      setV(clamp({ s: ns, x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k }));
    }

    // La rueda del ratón (o el gesto de pellizco del trackpad) acerca la imagen.
    // Se registra a mano porque React reparte `wheel` como pasivo y no deja
    // evitar el desplazamiento de la página.
    useEffect(() => {
      const st = stageRef.current;
      if (!st) return;
      const onWheel = (e) => {
        e.preventDefault();
        const p = rel(e.clientX, e.clientY);
        zoomAt(p.x, p.y, viewRef.current.s * Math.exp(-e.deltaY * 0.0015));
      };
      st.addEventListener("wheel", onWheel, { passive: false });
      return () => st.removeEventListener("wheel", onWheel);
    }, []);

    function onPointerDown(e) {
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const g = gesture.current;
      if (pointers.current.size === 1) g.moved = false;
      if (pointers.current.size === 2) {
        const [p, q] = Array.from(pointers.current.values());
        g.dist = Math.hypot(p.x - q.x, p.y - q.y);
        g.scale = viewRef.current.s;
        g.moved = true;
      }
    }
    function onPointerMove(e) {
      const prev = pointers.current.get(e.pointerId);
      if (!prev) return;
      const g = gesture.current;
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.current.size === 2) {
        const [p, q] = Array.from(pointers.current.values());
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (g.dist > 0) {
          const c = rel((p.x + q.x) / 2, (p.y + q.y) / 2);
          zoomAt(c.x, c.y, g.scale * (d / g.dist));
        }
      } else if (pointers.current.size === 1) {
        const dx = e.clientX - prev.x;
        const dy = e.clientY - prev.y;
        if (Math.abs(dx) + Math.abs(dy) > 0)
          g.moved = g.moved || Math.abs(dx) + Math.abs(dy) > 3;
        const v = viewRef.current;
        if (v.s > 1) setV(clamp({ s: v.s, x: v.x + dx, y: v.y + dy }));
      }
    }
    function onPointerUp(e) {
      const wasTracked = pointers.current.delete(e.pointerId);
      const g = gesture.current;
      if (!wasTracked || pointers.current.size > 0) return;
      // Doble toque (o doble clic) sobre la imagen: alterna entre ajustada y acercada.
      if (!g.moved && e.target === imgRef.current) {
        const now = Date.now();
        if (
          now - g.tapTime < 320 &&
          Math.hypot(e.clientX - g.tapX, e.clientY - g.tapY) < 30
        ) {
          g.tapTime = 0;
          if (viewRef.current.s > 1) zoomAt(0, 0, 1);
          else {
            const p = rel(e.clientX, e.clientY);
            zoomAt(p.x, p.y, 2.5);
          }
        } else {
          g.tapTime = now;
          g.tapX = e.clientX;
          g.tapY = e.clientY;
        }
      }
    }
    function onPointerCancel(e) {
      pointers.current.delete(e.pointerId);
    }

    return (
      <div
        className={"lightbox-stage" + (view.s > 1 ? " zoomed" : "")}
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onClick={(e) => {
          // Tocar el fondo (fuera de la imagen) cierra la vista ampliada.
          if (e.target === e.currentTarget && !gesture.current.moved) onClose();
        }}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt || ""}
          draggable={false}
          referrerPolicy="no-referrer"
          style={{
            transform:
              "translate(" +
              view.x +
              "px, " +
              view.y +
              "px) scale(" +
              view.s +
              ")",
          }}
        />
      </div>
    );
  }

  // ----------------------------------------------------------------- Imagen
  // Figura de una lección. `image` = { src, alt, caption, reveal, credit, link }.
  //  - caption: texto siempre visible.
  //  - reveal:  texto que solo aparece una vez respondido (para no dar la pista
  //             en ejercicios de identificación).
  // Vista ampliada de una imagen, con zoom. Se cierra con ✕, Escape o tocando el fondo.
  function Lightbox({ src, alt, caption, onClose }) {
    useEffect(() => {
      const onKey = (e) => {
        if (e.key === "Escape") onClose();
      };
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        document.body.style.overflow = prev;
      };
    }, []);
    return (
      <div
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Imagen ampliada"
      >
        <button
          className="lightbox-close"
          onClick={onClose}
          aria-label="Cerrar imagen"
          title="Cerrar"
        >
          <CloseIcon />
        </button>
        <ZoomImage src={src} alt={alt} onClose={onClose} />
        <p className="lightbox-cap">
          {caption}
          <span className="lightbox-hint">
            Toca dos veces, usa la rueda o pellizca para acercar. Arrastra para
            moverte.
          </span>
        </p>
      </div>
    );
  }

  function LessonImage({ image, revealed }) {
    const [failed, setFailed] = useState(false);
    const [zoom, setZoom] = useState(false);
    if (!image) return null;
    return (
      <figure className="lesson-figure">
        {failed ? (
          <div className="img-fail">
            No se pudo cargar la imagen. Revisa tu conexión.
          </div>
        ) : (
          <a
            className="img-link"
            href={image.src}
            title="Toca para ampliar"
            onClick={(e) => {
              // La ampliación ocurre dentro de la app, sin salir de la lección.
              e.preventDefault();
              setZoom(true);
            }}
          >
            <img
              src={image.src}
              alt={image.alt || ""}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
            />
          </a>
        )}
        {zoom && (
          <Lightbox
            src={image.src}
            alt={image.alt}
            caption={[image.caption, revealed ? image.reveal : ""]
              .filter(Boolean)
              .join(" ")}
            onClose={() => setZoom(false)}
          />
        )}
        <figcaption>
          {image.caption && <span className="cap">{image.caption}</span>}
          {revealed && image.reveal && (
            <span className="cap">{image.reveal}</span>
          )}
          {!failed && (
            <span className="img-hint">Toca la imagen para ampliarla.</span>
          )}
          {image.credit && (
            <span>
              {image.credit}
              {image.link && (
                <>
                  {" · "}
                  <a
                    href={image.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    fuente
                  </a>
                </>
              )}
            </span>
          )}
        </figcaption>
      </figure>
    );
  }

  // ----------------------------------------------------------------- Galería
  // Índice de todas las imágenes de la app: cada imagen con las lecciones y
  // tarjetas donde aparece (para ir directo a ellas).
  function labelFromSrc(src) {
    let name = decodeURIComponent(src.split("/").pop()).replace(/\.[^.]+$/, "");
    name = name.replace(/[_-]+/g, " ");
    let extra = "";
    const m = /^(.*[A-Za-z])(\d)$/.exec(name);
    if (m && !/^image/i.test(name)) {
      name = m[1];
      extra = " · imagen " + (Number(m[2]) + 1);
    }
    name = name.charAt(0).toUpperCase() + name.slice(1);
    return name + extra;
  }
  function stepLabel(e) {
    if (e.type === "info") return e.title;
    const p = e.prompt || "";
    if (e.type === "order") {
      const x = /llevan a (.*?), del primero/.exec(p);
      return x ? "Caracteres hasta " + x[1] : p;
    }
    if (e.type === "fill-blank" && /Escribe su nombre/.test(p))
      return "Reconocer la foto";
    return p.length > 70 ? p.slice(0, 69) + "…" : p;
  }
  const GALLERY = (() => {
    const map = new Map();
    let g = 0;
    UNITS.forEach((u) =>
      u.lessons.forEach((l) => {
        l.exercises.forEach((e, idx) => {
          (e.images || (e.image ? [e.image] : [])).forEach((img) => {
            if (!map.has(img.src))
              map.set(img.src, {
                src: img.src,
                label: img.caption ? img.caption : labelFromSrc(img.src),
                uses: [],
              });
            map.get(img.src).uses.push({
              lessonIndex: g,
              step: idx,
              lesson: l.title,
              unit: u.title,
              stepTitle: stepLabel(e),
            });
          });
        });
        g++;
      }),
    );
    return Array.from(map.values()).map((im) => ({
      ...im,
      _t: norm(
        im.label +
          " " +
          im.src +
          " " +
          im.uses
            .map((x) => x.unit + " " + x.lesson + " " + x.stepTitle)
            .join(" "),
      ),
    }));
  })();

  function Gallery({ onClose, onOpenCard }) {
    const PAGE = 24;
    const [query, setQuery] = useState("");
    const [unit, setUnit] = useState("Todas");
    const [shown, setShown] = useState(PAGE);
    const [zoom, setZoom] = useState(null);

    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    useEffect(() => {
      setShown(PAGE);
    }, [query, unit]);

    const tokens = norm(query.trim()).split(/\s+/).filter(Boolean);
    const results = GALLERY.filter(
      (im) =>
        (unit === "Todas" || im.uses.some((x) => x.unit === unit)) &&
        tokens.every((tk) => im._t.includes(tk)),
    );

    return (
      <div className="glossary gallery">
        <div className="gl-head">
          <button className="gl-back" onClick={onClose}>
            ← Volver
          </button>
          <h2>🖼️ Galería</h2>
        </div>

        <div className="gl-search">
          <input
            type="search"
            className="gl-input"
            placeholder="Buscar una imagen, lección o familia…"
            aria-label="Buscar una imagen"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery("");
            }}
          />
          {query && (
            <button
              className="gl-clear"
              onClick={() => setQuery("")}
              aria-label="Borrar búsqueda"
            >
              ✕
            </button>
          )}
        </div>

        <div className="gl-chips">
          {["Todas"].concat(UNITS.map((u) => u.title)).map((c) => (
            <button
              key={c}
              className={"chip" + (unit === c ? " active" : "")}
              onClick={() => setUnit(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="gl-count">
          {results.length} {results.length === 1 ? "imagen" : "imágenes"}
          {tokens.length > 0 ? " para «" + query.trim() + "»" : ""}
        </p>

        {results.length === 0 && (
          <div className="gl-empty">
            No hay imágenes con «{query.trim()}». Prueba con otra palabra o
            quita el filtro de sección.
          </div>
        )}

        <div className="ga-grid">
          {results.slice(0, shown).map((im) => (
            <article className="ga-card" key={im.src}>
              <button
                className="ga-thumb"
                onClick={() => setZoom(im)}
                title="Toca para ampliar"
                aria-label={"Ampliar " + im.label}
              >
                <img
                  src={im.src}
                  alt={im.label}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </button>
              <h3 className="ga-label">{im.label}</h3>
              <div className="ga-uses">
                {im.uses.map((x) => (
                  <button
                    key={x.lessonIndex + "-" + x.step}
                    className="ga-use"
                    onClick={() => onOpenCard(x.lessonIndex, x.step)}
                    title="Ir a la tarjeta donde aparece esta imagen"
                  >
                    <span className="ga-use-main">
                      {x.unit} · {x.lesson}
                    </span>
                    <span className="ga-use-sub">{x.stepTitle} ›</span>
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>

        {results.length > shown && (
          <button
            className="btn secondary ga-more"
            onClick={() => setShown((n) => n + PAGE)}
          >
            Mostrar más ({results.length - shown} restantes)
          </button>
        )}

        {zoom && (
          <Lightbox
            src={zoom.src}
            alt={zoom.label}
            caption={zoom.label}
            onClose={() => setZoom(null)}
          />
        )}
      </div>
    );
  }

  // ----------------------------------------------------------------- Lesson
  function Lesson({
    lessonIndex,
    hearts,
    setHearts,
    onFinish,
    onQuit,
    onGlossary,
    startAt,
    onBackToGallery,
  }) {
    const lesson = ALL_LESSONS[lessonIndex];
    // Pasos de la lección en el orden en que se verán. En las lecciones con
    // `shuffle: true` (reconocimiento por foto) las fotos salen en orden
    // aleatorio en cada intento; las tarjetas de repaso se quedan al inicio.
    // Se sortea una sola vez por intento, para que "Atrás" muestre lo mismo.
    const [steps] = useState(() => {
      if (!lesson.shuffle) return lesson.exercises;
      const intro = lesson.exercises.filter((e) => e.type === "info");
      const rest = lesson.exercises.filter((e) => e.type !== "info");
      return intro.concat(randomOrder(rest.length).map((i) => rest[i]));
    });
    // Si se llega desde la galería, la lección empieza en la tarjeta elegida
    // (`startAt` es su posición en el orden original de la lección).
    const startStep =
      startAt != null
        ? Math.max(0, steps.indexOf(lesson.exercises[startAt]))
        : 0;
    const partial = startStep > 0;
    // `total` cuenta todos los pasos (para la barra de progreso);
    // `gradedTotal` solo los ejercicios calificables desde el paso inicial.
    const total = steps.length;
    const gradedTotal = steps
      .slice(startStep)
      .filter((e) => e.type !== "info").length;

    // `step` es el paso que se ve; `furthest` es el más avanzado alcanzado.
    // Al volver atrás (step < furthest) los ejercicios ya respondidos se
    // muestran en modo repaso: con la solución y sin volver a puntuar.
    const [step, setStep] = useState(startStep);
    const [furthest, setFurthest] = useState(startStep);
    const [results, setResults] = useState({}); // paso -> true/false
    const [locked, setLocked] = useState(false);
    const [ready, setReady] = useState(false);
    const [lastCorrect, setLastCorrect] = useState(null);
    const [correctCount, setCorrectCount] = useState(0);
    // Orden aleatorio de las opciones de cada pregunta de opción múltiple.
    // Se sortea al empezar cada intento (Lesson se monta de nuevo en cada intento)
    // y se mantiene fijo mientras dura, para que "Atrás" muestre el mismo orden.
    const [optionOrders] = useState(() =>
      steps.map((e) =>
        e.type === "multiple-choice" ? randomOrder(e.options.length) : null,
      ),
    );

    const graderRef = useRef(() => false);
    const registerGrader = useCallback((fn) => (graderRef.current = fn), []);
    const onReady = useCallback((v) => setReady(v), []);

    const exercise = steps[step];
    const isInfo = exercise.type === "info";
    const atFrontier = step === furthest;
    // Ejercicio ya respondido: pasos anteriores, o el actual si ya se verificó.
    const answered = !isInfo && (!atFrontier || locked);

    function check() {
      const ok = graderRef.current();
      setLocked(true);
      setLastCorrect(ok);
      setResults((r) => ({ ...r, [step]: ok }));
      if (ok) setCorrectCount((c) => c + 1);
      else setHearts((h) => Math.max(0, h - 1));
    }

    function back() {
      if (step > 0) setStep((s) => s - 1);
    }

    function next() {
      // Navegando por pasos ya vistos: solo avanzar la vista.
      if (!atFrontier) {
        setStep((s) => s + 1);
        return;
      }
      const isLast = step + 1 >= total;
      if (isLast || hearts <= 0) {
        onFinish({
          correct: correctCount,
          total: gradedTotal,
          xp: partial ? 0 : correctCount * 10,
          passed: hearts > 0,
          partial,
        });
        return;
      }
      setStep((s) => s + 1);
      setFurthest((f) => f + 1);
      setLocked(false);
      setReady(false);
      setLastCorrect(null);
    }

    // Sin corazones → termina la lección como fallida
    useEffect(() => {
      if (hearts <= 0 && locked) {
        const t = setTimeout(() => {
          onFinish({
            correct: correctCount,
            total: gradedTotal,
            xp: partial ? 0 : correctCount * 10,
            passed: false,
            partial,
          });
        }, 1200);
        return () => clearTimeout(t);
      }
    }, [hearts, locked]);

    // Cada paso empieza arriba: así se ven la barra de progreso y la imagen.
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [step]);

    const progressPct = (step / total) * 100;
    const fbOk = atFrontier ? lastCorrect : results[step];

    return (
      <div className="lesson">
        {onBackToGallery && (
          <button className="back-gallery" onClick={onBackToGallery}>
            ← Volver a la galería
          </button>
        )}
        <div className="progress-wrap">
          <button
            className="close-btn"
            onClick={onQuit}
            title="Salir de la lección"
            aria-label="Salir de la lección"
          >
            <CloseIcon />
          </button>
          <button
            className="close-btn"
            onClick={onGlossary}
            title="Abrir el glosario"
            aria-label="Abrir el glosario"
          >
            📖
          </button>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: progressPct + "%" }}
            />
          </div>
        </div>

        <div className="exercise-kind">{window.KIND_LABEL[exercise.type]}</div>
        <div className="question">{exercise.prompt || exercise.title}</div>

        {/* Un paso puede llevar una imagen (`image`) o varias (`images`). */}
        {(exercise.images || (exercise.image ? [exercise.image] : [])).map(
          (img, k) => (
            <LessonImage
              key={lesson.id + "-img-" + step + "-" + k}
              image={img}
              revealed={answered}
            />
          ),
        )}

        {React.createElement(window.ExerciseRenderer, {
          key: lesson.id + "-" + step,
          exercise: exercise,
          locked: locked || !atFrontier,
          review: answered,
          optionOrder: optionOrders[step],
          onReady: onReady,
          registerGrader: registerGrader,
        })}

        <div className="footer">
          {answered && (
            <div className={"feedback " + (fbOk ? "ok" : "no")}>
              <h4>
                {atFrontier
                  ? fbOk
                    ? "¡Correcto! 🎉"
                    : "No del todo…"
                  : fbOk
                    ? "Lo respondiste bien ✅"
                    : results[step] === undefined
                      ? "Paso anterior a la tarjeta elegida. Se muestra la respuesta."
                      : "Aquí fallaste. Se muestra la respuesta correcta."}
              </h4>
              <p>{exercise.explanation}</p>
            </div>
          )}
          <div className="actions">
            {step > 0 && (
              <button className="btn secondary" onClick={back}>
                ← Atrás
              </button>
            )}
            {!isInfo && atFrontier && !locked ? (
              <button className="btn check" disabled={!ready} onClick={check}>
                Verificar
              </button>
            ) : (
              <button className="btn" onClick={next}>
                {atFrontier && step + 1 >= total ? "Finalizar" : "Continuar"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------------------- Result
  function Result({ summary, onHome, onGallery }) {
    const pct = summary.total
      ? Math.round((summary.correct / summary.total) * 100)
      : 100;
    const great = summary.passed && pct >= 60 && !summary.partial;
    return (
      <div className="result">
        <div className="emoji">
          {summary.partial ? "🖼️" : great ? "🏆" : "🐛"}
        </div>
        <h2>
          {summary.partial
            ? "¡Fin de la lección!"
            : great
              ? "¡Lección completada!"
              : "¡Sigue practicando!"}
        </h2>
        <p style={{ color: "var(--muted)" }}>
          {summary.partial
            ? "Empezaste desde la galería, así que esta vez no cuenta como lección completada ni suma XP."
            : great
              ? "Dominaste este tema de Diptera."
              : "Te quedaste sin corazones o faltó precisión. Reinténtalo."}
        </p>
        <div className="score-cards">
          <div className="score-card">
            <div className="big">+{summary.xp}</div>
            <div className="lbl">XP ganada</div>
          </div>
          <div className="score-card">
            <div className="big">
              {summary.correct}/{summary.total}
            </div>
            <div className="lbl">Aciertos</div>
          </div>
          <div className="score-card">
            <div className="big">{pct}%</div>
            <div className="lbl">Precisión</div>
          </div>
        </div>
        {onGallery && (
          <button className="btn" onClick={onGallery}>
            Volver a la galería
          </button>
        )}
        <button
          className={onGallery ? "btn secondary" : "btn"}
          onClick={onHome}
        >
          Volver al mapa
        </button>
      </div>
    );
  }

  // ----------------------------------------------------------------- Glosario
  function Glossary({ onClose, backLabel, onOpenLesson }) {
    const [query, setQuery] = useState("");
    const [cat, setCat] = useState("Todos");

    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

    const q = norm(query.trim());
    const tokens = q.split(/\s+/).filter(Boolean);

    // Coincidencias: cada palabra buscada debe aparecer en el término, sus alias,
    // la definición o la categoría. Se ordenan por relevancia del término.
    const scored = [];
    GL.forEach((e) => {
      if (cat !== "Todos" && e.category !== cat) return;
      if (tokens.length === 0) {
        scored.push([0, e]);
        return;
      }
      const hay = e._t + " " + e._a.join(" ") + " " + e._d + " " + e._c;
      if (!tokens.every((t) => hay.includes(t))) return;
      let score = 0;
      if (e._t === q) score += 100;
      else if (e._t.startsWith(q)) score += 60;
      else if (e._t.includes(q)) score += 40;
      if (e._a.some((a) => a === q)) score += 50;
      else if (e._a.some((a) => a.includes(q))) score += 25;
      tokens.forEach((t) => {
        if (e._t.includes(t)) score += 5;
      });
      scored.push([score, e]);
    });
    scored.sort(
      (a, b) => b[0] - a[0] || a[1].term.localeCompare(b[1].term, "es"),
    );
    const results = scored.map((x) => x[1]);

    // Lecciones donde aparece lo buscado (sirve para cualquier palabra de la app,
    // aunque no tenga entrada propia en el glosario).
    const mentions =
      q.length >= 3
        ? ALL_LESSONS.map((_, i) => i).filter((i) =>
            tokens.every((t) => LESSON_TEXT[i].includes(t)),
          )
        : [];

    function lessonChips(indices) {
      return indices.map((i) =>
        onOpenLesson ? (
          <button
            key={i}
            className="chip small"
            onClick={() => onOpenLesson(i)}
          >
            {LESSON_LABEL[i]}
          </button>
        ) : (
          <span key={i} className="chip small static">
            {LESSON_LABEL[i]}
          </span>
        ),
      );
    }

    return (
      <div className="glossary">
        <div className="gl-head">
          <button className="gl-back" onClick={onClose}>
            {backLabel}
          </button>
          <h2>📖 Glosario</h2>
        </div>

        <div className="gl-search">
          <input
            type="search"
            className="gl-input"
            placeholder="Buscar un concepto…"
            aria-label="Buscar un concepto"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery("");
            }}
          />
          {query && (
            <button
              className="gl-clear"
              onClick={() => setQuery("")}
              aria-label="Borrar búsqueda"
            >
              ✕
            </button>
          )}
        </div>

        <div className="gl-chips">
          {["Todos"].concat(GLOSSARY_CATEGORIES).map((c) => (
            <button
              key={c}
              className={"chip" + (cat === c ? " active" : "")}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="gl-count">
          {results.length} {results.length === 1 ? "término" : "términos"}
          {tokens.length > 0 ? " para «" + query.trim() + "»" : ""}
        </p>

        {results.length === 0 && (
          <div className="gl-empty">
            No hay un término con «{query.trim()}».
            {mentions.length > 0
              ? " Pero aparece en las lecciones de abajo."
              : " Prueba con otra palabra o quita el filtro de categoría."}
          </div>
        )}

        {results.map((e) => (
          <article className="gl-entry" key={e.term}>
            <div className="gl-top">
              <h3>{e.term}</h3>
              <span className="gl-cat">{e.category}</span>
            </div>
            <p className="gl-def">{e.definition}</p>
            {e.aliases.length > 0 && (
              <p className="gl-alias">También: {e.aliases.join(", ")}</p>
            )}
            {e.lessons.length > 0 && (
              <div className="gl-lessons">
                <span className="gl-lbl">Aparece en:</span>
                {lessonChips(e.lessons.slice(0, 4))}
                {e.lessons.length > 4 && (
                  <span className="gl-more">+{e.lessons.length - 4} más</span>
                )}
              </div>
            )}
          </article>
        ))}

        {mentions.length > 0 && (
          <div className="gl-mentions">
            <div className="gl-lbl">
              «{query.trim()}» aparece en {mentions.length}{" "}
              {mentions.length === 1 ? "lección" : "lecciones"}:
            </div>
            <div className="gl-lessons">{lessonChips(mentions)}</div>
          </div>
        )}
      </div>
    );
  }

  // ----------------------------------------------------------------- Root
  const MAX_HEARTS = 5;

  function App() {
    const { state, completeLesson } = useProgress();
    const [screen, setScreen] = useState("home"); // home | lesson | result
    const [lessonIndex, setLessonIndex] = useState(0);
    const [hearts, setHearts] = useState(MAX_HEARTS);
    const [summary, setSummary] = useState(null);
    const [glossaryOpen, setGlossaryOpen] = useState(false);
    const [galleryOpen, setGalleryOpen] = useState(false);
    const [startAt, setStartAt] = useState(null); // paso inicial (desde la galería)
    const [fromGallery, setFromGallery] = useState(false); // la lección se abrió desde la galería
    // La galería se queda montada (oculta) al abrir una lección, para conservar
    // su búsqueda, su filtro y los resultados ya mostrados.
    const [galleryEver, setGalleryEver] = useState(false);
    const galleryScroll = useRef(null);
    // Posición del scroll antes de abrir el glosario, para volver al mismo punto.
    const savedScroll = useRef(0);

    // Al cambiar de pantalla (mapa, lección, resultado) se vuelve al inicio.
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [screen, lessonIndex]);

    // Al volver a la galería desde una lección, recupera la posición donde estaba.
    useEffect(() => {
      if (galleryOpen && galleryScroll.current != null) {
        window.scrollTo(0, galleryScroll.current);
        galleryScroll.current = null;
      }
    }, [galleryOpen]);

    function openGlossary() {
      savedScroll.current = window.scrollY;
      setGlossaryOpen(true);
    }
    function openGallery() {
      savedScroll.current = window.scrollY;
      galleryScroll.current = 0; // la galería se abre desde arriba
      setGalleryEver(true);
      setGalleryOpen(true);
    }
    function closeGallery() {
      setGalleryOpen(false);
      const y = savedScroll.current;
      setTimeout(() => window.scrollTo(0, y), 0);
    }
    // Desde la galería: abre la lección en la tarjeta donde aparece la imagen.
    function openCard(i, step) {
      galleryScroll.current = window.scrollY;
      setGalleryOpen(false);
      startLesson(i, step, true);
    }
    // De la lección (o de su resultado) de vuelta a la galería, en el mismo punto.
    function backToGallery() {
      setScreen("home");
      setGalleryOpen(true);
    }
    function closeGlossary() {
      setGlossaryOpen(false);
      const y = savedScroll.current;
      setTimeout(() => window.scrollTo(0, y), 0);
    }

    function startLesson(i, step = null, viaGallery = false) {
      setStartAt(step);
      setFromGallery(viaGallery);
      setLessonIndex(i);
      setHearts(MAX_HEARTS);
      setScreen("lesson");
    }

    function finishLesson(result) {
      setSummary(result);
      if (
        result.passed &&
        !result.partial &&
        result.correct / result.total >= 0.6
      ) {
        completeLesson(ALL_LESSONS[lessonIndex].id, result.xp);
      }
      setScreen("result");
    }

    return (
      <div className="app">
        <TopBar xp={state.xp} streak={state.streak} hearts={hearts} />
        {/* La pantalla actual se oculta (no se desmonta) mientras el glosario
            está abierto, para no perder el avance de una lección en curso. */}
        <div
          style={{ display: glossaryOpen || galleryOpen ? "none" : "block" }}
        >
          {screen === "home" && (
            <Home
              progress={state}
              onStart={startLesson}
              onGlossary={openGlossary}
              onGallery={openGallery}
            />
          )}
          {screen === "lesson" && (
            <Lesson
              key={lessonIndex + "-" + startAt}
              lessonIndex={lessonIndex}
              startAt={startAt}
              hearts={hearts}
              setHearts={setHearts}
              onFinish={finishLesson}
              onQuit={() => setScreen("home")}
              onGlossary={openGlossary}
              onBackToGallery={fromGallery ? backToGallery : null}
            />
          )}
          {screen === "result" && (
            <Result
              summary={summary}
              onHome={() => setScreen("home")}
              onGallery={fromGallery ? backToGallery : null}
            />
          )}
        </div>
        {galleryEver && (
          <div style={{ display: galleryOpen ? "block" : "none" }}>
            <Gallery onClose={closeGallery} onOpenCard={openCard} />
          </div>
        )}
        {glossaryOpen && (
          <Glossary
            onClose={closeGlossary}
            backLabel={
              screen === "lesson" ? "← Volver a la lección" : "← Volver"
            }
            onOpenLesson={
              screen === "lesson"
                ? null
                : (i) => {
                    setGlossaryOpen(false);
                    startLesson(i);
                  }
            }
          />
        )}
      </div>
    );
  }

  // Espera a que exercises.jsx haya definido ExerciseRenderer (Babel transpila
  // los scripts de forma asíncrona, sin garantía de orden) y luego monta la app.
  function mount() {
    if (!window.ExerciseRenderer || !window.KIND_LABEL) {
      setTimeout(mount, 30);
      return;
    }
    ReactDOM.createRoot(document.getElementById("root")).render(<App />);
  }
  mount();
})();
