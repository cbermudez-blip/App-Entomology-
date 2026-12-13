(function() {
  const { useState, useEffect, useRef, useCallback } = React;
  const UNITS = window.COURSE.units;
  const ALL_LESSONS = UNITS.flatMap((u) => u.lessons);
  const LESSON_LABEL = UNITS.flatMap((u) => u.lessons.map((l) => ALL_LESSONS.filter((x) => x.title === l.title).length > 1 ? l.title + " · " + u.title : l.title));
  const UNIT_START = UNITS.map((_, k) => UNITS.slice(0, k).reduce((n, u) => n + u.lessons.length, 0));
  const GLOSSARY = window.GLOSSARY || [];
  const GLOSSARY_CATEGORIES = window.GLOSSARY_CATEGORIES || [];
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function collectStrings(o, out) {
    if (typeof o === "string")
      out.push(o);
    else if (Array.isArray(o))
      o.forEach((x) => collectStrings(x, out));
    else if (o && typeof o === "object")
      Object.keys(o).forEach((k) => {
        if (k !== "type" && k !== "image")
          collectStrings(o[k], out);
      });
    return out;
  }
  const LESSON_TEXT = ALL_LESSONS.map((l) => norm(collectStrings(l.exercises, []).join(` 
 `)));
  const GL = GLOSSARY.map((e) => {
    const base = e.term.replace(/\s*\(.*?\)/g, "");
    const needles = (e.find || [base].concat(e.aliases)).map(norm).filter((n) => n.length >= (e.find ? 3 : 4));
    return Object.assign({}, e, {
      _t: norm(e.term),
      _a: e.aliases.map(norm),
      _d: norm(e.definition),
      _c: norm(e.category),
      lessons: ALL_LESSONS.map((_, i) => i).filter((i) => needles.some((n) => LESSON_TEXT[i].includes(n)))
    });
  });
  const SAVE_KEY = "entomovia:progress:v1";
  function loadProgress() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw)
        return JSON.parse(raw);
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
          const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          streak = prev.lastDay === yesterday ? prev.streak + 1 : 1;
        }
        return {
          ...prev,
          xp: prev.xp + xpGained,
          streak,
          lastDay: today,
          completed: { ...prev.completed, [lessonId]: true }
        };
      });
    }, []);
    return { state, completeLesson };
  }
  function TopBar({ xp, streak, hearts }) {
    return /* @__PURE__ */ React.createElement("div", {
      className: "topbar"
    }, /* @__PURE__ */ React.createElement("span", {
      className: "brand"
    }, "\uD83D\uDC1B Gregorio Samsa (Demo)"), /* @__PURE__ */ React.createElement("span", {
      className: "stat streak"
    }, "\uD83D\uDD25 ", streak), /* @__PURE__ */ React.createElement("span", {
      className: "stat xp"
    }, "⭐ ", xp), /* @__PURE__ */ React.createElement("span", {
      className: "stat hearts"
    }, "❤️".repeat(hearts) || "\uD83D\uDC94"));
  }
  function Home({ progress, onStart, onGlossary }) {
    return /* @__PURE__ */ React.createElement("div", {
      className: "home"
    }, /* @__PURE__ */ React.createElement("button", {
      className: "glossary-card",
      onClick: onGlossary
    }, /* @__PURE__ */ React.createElement("span", {
      className: "gc-icon"
    }, "\uD83D\uDCD6"), /* @__PURE__ */ React.createElement("span", {
      className: "gc-text"
    }, /* @__PURE__ */ React.createElement("strong", null, "Glosario"), /* @__PURE__ */ React.createElement("small", null, "Busca cualquier concepto de la app")), /* @__PURE__ */ React.createElement("span", {
      className: "gc-arrow"
    }, "›")), UNITS.map((unit, k) => /* @__PURE__ */ React.createElement("div", {
      className: "unit-block",
      key: unit.id
    }, /* @__PURE__ */ React.createElement("div", {
      className: "unit-header"
    }, /* @__PURE__ */ React.createElement("h1", null, unit.title), unit.subtitle && /* @__PURE__ */ React.createElement("p", null, unit.subtitle)), /* @__PURE__ */ React.createElement("div", {
      className: "path"
    }, unit.lessons.map((lesson, j) => {
      const i = UNIT_START[k] + j;
      const done = progress.completed[lesson.id];
      const cls = "lesson-node" + (done ? " done" : "");
      return /* @__PURE__ */ React.createElement("div", {
        className: "node-row",
        key: lesson.id
      }, /* @__PURE__ */ React.createElement("button", {
        className: cls,
        title: lesson.title,
        onClick: () => onStart(i)
      }, done ? "✓" : lesson.icon), /* @__PURE__ */ React.createElement("span", {
        className: "lesson-label"
      }, lesson.title), j < unit.lessons.length - 1 && /* @__PURE__ */ React.createElement("div", {
        className: "connector"
      }));
    })))));
  }
  function randomOrder(n) {
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1;i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function CloseIcon() {
    return /* @__PURE__ */ React.createElement("svg", {
      width: "22",
      height: "22",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "3",
      strokeLinecap: "round",
      "aria-hidden": "true"
    }, /* @__PURE__ */ React.createElement("path", {
      d: "M5 5l14 14M19 5L5 19"
    }));
  }
  function ZoomImage({ src, alt, onClose }) {
    const stageRef = useRef(null);
    const imgRef = useRef(null);
    const [view, setView] = useState({ s: 1, x: 0, y: 0 });
    const viewRef = useRef(view);
    const pointers = useRef(new Map);
    const gesture = useRef({
      tapTime: 0,
      tapX: 0,
      tapY: 0,
      moved: false,
      dist: 0,
      scale: 1
    });
    const MAX_ZOOM = 6;
    function setV(v) {
      viewRef.current = v;
      setView(v);
    }
    function clamp(v) {
      const st = stageRef.current;
      const im = imgRef.current;
      if (!st || !im)
        return v;
      const mx = Math.max(0, (im.offsetWidth * v.s - st.clientWidth) / 2);
      const my = Math.max(0, (im.offsetHeight * v.s - st.clientHeight) / 2);
      return {
        s: v.s,
        x: Math.min(mx, Math.max(-mx, v.x)),
        y: Math.min(my, Math.max(-my, v.y))
      };
    }
    function rel(clientX, clientY) {
      const r = stageRef.current.getBoundingClientRect();
      return {
        x: clientX - r.left - r.width / 2,
        y: clientY - r.top - r.height / 2
      };
    }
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
    useEffect(() => {
      const st = stageRef.current;
      if (!st)
        return;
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
      if (pointers.current.size === 1)
        g.moved = false;
      if (pointers.current.size === 2) {
        const [p, q] = Array.from(pointers.current.values());
        g.dist = Math.hypot(p.x - q.x, p.y - q.y);
        g.scale = viewRef.current.s;
        g.moved = true;
      }
    }
    function onPointerMove(e) {
      const prev = pointers.current.get(e.pointerId);
      if (!prev)
        return;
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
        if (v.s > 1)
          setV(clamp({ s: v.s, x: v.x + dx, y: v.y + dy }));
      }
    }
    function onPointerUp(e) {
      const wasTracked = pointers.current.delete(e.pointerId);
      const g = gesture.current;
      if (!wasTracked || pointers.current.size > 0)
        return;
      if (!g.moved && e.target === imgRef.current) {
        const now = Date.now();
        if (now - g.tapTime < 320 && Math.hypot(e.clientX - g.tapX, e.clientY - g.tapY) < 30) {
          g.tapTime = 0;
          if (viewRef.current.s > 1)
            zoomAt(0, 0, 1);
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
    return /* @__PURE__ */ React.createElement("div", {
      className: "lightbox-stage" + (view.s > 1 ? " zoomed" : ""),
      ref: stageRef,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onClick: (e) => {
        if (e.target === e.currentTarget && !gesture.current.moved)
          onClose();
      }
    }, /* @__PURE__ */ React.createElement("img", {
      ref: imgRef,
      src,
      alt: alt || "",
      draggable: false,
      referrerPolicy: "no-referrer",
      style: {
        transform: "translate(" + view.x + "px, " + view.y + "px) scale(" + view.s + ")"
      }
    }));
  }
  function LessonImage({ image, revealed }) {
    const [failed, setFailed] = useState(false);
    const [zoom, setZoom] = useState(false);
    useEffect(() => {
      if (!zoom)
        return;
      const onKey = (e) => {
        if (e.key === "Escape")
          setZoom(false);
      };
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        document.body.style.overflow = prev;
      };
    }, [zoom]);
    if (!image)
      return null;
    return /* @__PURE__ */ React.createElement("figure", {
      className: "lesson-figure"
    }, failed ? /* @__PURE__ */ React.createElement("div", {
      className: "img-fail"
    }, "No se pudo cargar la imagen. Revisa tu conexión.") : /* @__PURE__ */ React.createElement("a", {
      className: "img-link",
      href: image.src,
      title: "Toca para ampliar",
      onClick: (e) => {
        e.preventDefault();
        setZoom(true);
      }
    }, /* @__PURE__ */ React.createElement("img", {
      src: image.src,
      alt: image.alt || "",
      loading: "lazy",
      referrerPolicy: "no-referrer",
      onError: () => setFailed(true)
    })), zoom && /* @__PURE__ */ React.createElement("div", {
      className: "lightbox",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Imagen ampliada"
    }, /* @__PURE__ */ React.createElement("button", {
      className: "lightbox-close",
      onClick: () => setZoom(false),
      "aria-label": "Cerrar imagen",
      title: "Cerrar"
    }, /* @__PURE__ */ React.createElement(CloseIcon, null)), /* @__PURE__ */ React.createElement(ZoomImage, {
      src: image.src,
      alt: image.alt,
      onClose: () => setZoom(false)
    }), /* @__PURE__ */ React.createElement("p", {
      className: "lightbox-cap"
    }, image.caption, revealed && image.reveal ? " " + image.reveal : "", /* @__PURE__ */ React.createElement("span", {
      className: "lightbox-hint"
    }, "Toca dos veces, usa la rueda o pellizca para acercar. Arrastra para moverte."))), /* @__PURE__ */ React.createElement("figcaption", null, image.caption && /* @__PURE__ */ React.createElement("span", {
      className: "cap"
    }, image.caption), revealed && image.reveal && /* @__PURE__ */ React.createElement("span", {
      className: "cap"
    }, image.reveal), !failed && /* @__PURE__ */ React.createElement("span", {
      className: "img-hint"
    }, "Toca la imagen para ampliarla."), image.credit && /* @__PURE__ */ React.createElement("span", null, image.credit, image.link && /* @__PURE__ */ React.createElement(React.Fragment, null, " · ", /* @__PURE__ */ React.createElement("a", {
      href: image.link,
      target: "_blank",
      rel: "noopener noreferrer"
    }, "fuente")))));
  }
  function Lesson({
    lessonIndex,
    hearts,
    setHearts,
    onFinish,
    onQuit,
    onGlossary
  }) {
    const lesson = ALL_LESSONS[lessonIndex];
    const [steps] = useState(() => {
      if (!lesson.shuffle)
        return lesson.exercises;
      const intro = lesson.exercises.filter((e) => e.type === "info");
      const rest = lesson.exercises.filter((e) => e.type !== "info");
      return intro.concat(randomOrder(rest.length).map((i) => rest[i]));
    });
    const total = steps.length;
    const gradedTotal = steps.filter((e) => e.type !== "info").length;
    const [step, setStep] = useState(0);
    const [furthest, setFurthest] = useState(0);
    const [results, setResults] = useState({});
    const [locked, setLocked] = useState(false);
    const [ready, setReady] = useState(false);
    const [lastCorrect, setLastCorrect] = useState(null);
    const [correctCount, setCorrectCount] = useState(0);
    const [optionOrders] = useState(() => steps.map((e) => e.type === "multiple-choice" ? randomOrder(e.options.length) : null));
    const graderRef = useRef(() => false);
    const registerGrader = useCallback((fn) => graderRef.current = fn, []);
    const onReady = useCallback((v) => setReady(v), []);
    const exercise = steps[step];
    const isInfo = exercise.type === "info";
    const atFrontier = step === furthest;
    const answered = !isInfo && (!atFrontier || locked);
    function check() {
      const ok = graderRef.current();
      setLocked(true);
      setLastCorrect(ok);
      setResults((r) => ({ ...r, [step]: ok }));
      if (ok)
        setCorrectCount((c) => c + 1);
      else
        setHearts((h) => Math.max(0, h - 1));
    }
    function back() {
      if (step > 0)
        setStep((s) => s - 1);
    }
    function next() {
      if (!atFrontier) {
        setStep((s) => s + 1);
        return;
      }
      const isLast = step + 1 >= total;
      if (isLast || hearts <= 0) {
        onFinish({
          correct: correctCount,
          total: gradedTotal,
          xp: correctCount * 10,
          passed: hearts > 0
        });
        return;
      }
      setStep((s) => s + 1);
      setFurthest((f) => f + 1);
      setLocked(false);
      setReady(false);
      setLastCorrect(null);
    }
    useEffect(() => {
      if (hearts <= 0 && locked) {
        const t = setTimeout(() => {
          onFinish({
            correct: correctCount,
            total: gradedTotal,
            xp: correctCount * 10,
            passed: false
          });
        }, 1200);
        return () => clearTimeout(t);
      }
    }, [hearts, locked]);
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [step]);
    const progressPct = step / total * 100;
    const fbOk = atFrontier ? lastCorrect : results[step];
    return /* @__PURE__ */ React.createElement("div", {
      className: "lesson"
    }, /* @__PURE__ */ React.createElement("div", {
      className: "progress-wrap"
    }, /* @__PURE__ */ React.createElement("button", {
      className: "close-btn",
      onClick: onQuit,
      title: "Salir de la lección",
      "aria-label": "Salir de la lección"
    }, /* @__PURE__ */ React.createElement(CloseIcon, null)), /* @__PURE__ */ React.createElement("button", {
      className: "close-btn",
      onClick: onGlossary,
      title: "Abrir el glosario",
      "aria-label": "Abrir el glosario"
    }, "\uD83D\uDCD6"), /* @__PURE__ */ React.createElement("div", {
      className: "progress-bar"
    }, /* @__PURE__ */ React.createElement("div", {
      className: "progress-fill",
      style: { width: progressPct + "%" }
    }))), /* @__PURE__ */ React.createElement("div", {
      className: "exercise-kind"
    }, window.KIND_LABEL[exercise.type]), /* @__PURE__ */ React.createElement("div", {
      className: "question"
    }, exercise.prompt || exercise.title), (exercise.images || (exercise.image ? [exercise.image] : [])).map((img, k) => /* @__PURE__ */ React.createElement(LessonImage, {
      key: lesson.id + "-img-" + step + "-" + k,
      image: img,
      revealed: answered
    })), React.createElement(window.ExerciseRenderer, {
      key: lesson.id + "-" + step,
      exercise,
      locked: locked || !atFrontier,
      review: answered,
      optionOrder: optionOrders[step],
      onReady,
      registerGrader
    }), /* @__PURE__ */ React.createElement("div", {
      className: "footer"
    }, answered && /* @__PURE__ */ React.createElement("div", {
      className: "feedback " + (fbOk ? "ok" : "no")
    }, /* @__PURE__ */ React.createElement("h4", null, atFrontier ? fbOk ? "¡Correcto! \uD83C\uDF89" : "No del todo…" : fbOk ? "Lo respondiste bien ✅" : "Aquí fallaste. Se muestra la respuesta correcta."), /* @__PURE__ */ React.createElement("p", null, exercise.explanation)), /* @__PURE__ */ React.createElement("div", {
      className: "actions"
    }, step > 0 && /* @__PURE__ */ React.createElement("button", {
      className: "btn secondary",
      onClick: back
    }, "← Atrás"), !isInfo && atFrontier && !locked ? /* @__PURE__ */ React.createElement("button", {
      className: "btn check",
      disabled: !ready,
      onClick: check
    }, "Verificar") : /* @__PURE__ */ React.createElement("button", {
      className: "btn",
      onClick: next
    }, atFrontier && step + 1 >= total ? "Finalizar" : "Continuar"))));
  }
  function Result({ summary, onHome }) {
    const pct = Math.round(summary.correct / summary.total * 100);
    const great = summary.passed && pct >= 60;
    return /* @__PURE__ */ React.createElement("div", {
      className: "result"
    }, /* @__PURE__ */ React.createElement("div", {
      className: "emoji"
    }, great ? "\uD83C\uDFC6" : "\uD83D\uDC1B"), /* @__PURE__ */ React.createElement("h2", null, great ? "¡Lección completada!" : "¡Sigue practicando!"), /* @__PURE__ */ React.createElement("p", {
      style: { color: "var(--muted)" }
    }, great ? "Dominaste este tema de Diptera." : "Te quedaste sin corazones o faltó precisión. Reinténtalo."), /* @__PURE__ */ React.createElement("div", {
      className: "score-cards"
    }, /* @__PURE__ */ React.createElement("div", {
      className: "score-card"
    }, /* @__PURE__ */ React.createElement("div", {
      className: "big"
    }, "+", summary.xp), /* @__PURE__ */ React.createElement("div", {
      className: "lbl"
    }, "XP ganada")), /* @__PURE__ */ React.createElement("div", {
      className: "score-card"
    }, /* @__PURE__ */ React.createElement("div", {
      className: "big"
    }, summary.correct, "/", summary.total), /* @__PURE__ */ React.createElement("div", {
      className: "lbl"
    }, "Aciertos")), /* @__PURE__ */ React.createElement("div", {
      className: "score-card"
    }, /* @__PURE__ */ React.createElement("div", {
      className: "big"
    }, pct, "%"), /* @__PURE__ */ React.createElement("div", {
      className: "lbl"
    }, "Precisión"))), /* @__PURE__ */ React.createElement("button", {
      className: "btn",
      onClick: onHome
    }, "Volver al mapa"));
  }
  function Glossary({ onClose, backLabel, onOpenLesson }) {
    const [query, setQuery] = useState("");
    const [cat, setCat] = useState("Todos");
    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    const q = norm(query.trim());
    const tokens = q.split(/\s+/).filter(Boolean);
    const scored = [];
    GL.forEach((e) => {
      if (cat !== "Todos" && e.category !== cat)
        return;
      if (tokens.length === 0) {
        scored.push([0, e]);
        return;
      }
      const hay = e._t + " " + e._a.join(" ") + " " + e._d + " " + e._c;
      if (!tokens.every((t) => hay.includes(t)))
        return;
      let score = 0;
      if (e._t === q)
        score += 100;
      else if (e._t.startsWith(q))
        score += 60;
      else if (e._t.includes(q))
        score += 40;
      if (e._a.some((a) => a === q))
        score += 50;
      else if (e._a.some((a) => a.includes(q)))
        score += 25;
      tokens.forEach((t) => {
        if (e._t.includes(t))
          score += 5;
      });
      scored.push([score, e]);
    });
    scored.sort((a, b) => b[0] - a[0] || a[1].term.localeCompare(b[1].term, "es"));
    const results = scored.map((x) => x[1]);
    const mentions = q.length >= 3 ? ALL_LESSONS.map((_, i) => i).filter((i) => tokens.every((t) => LESSON_TEXT[i].includes(t))) : [];
    function lessonChips(indices) {
      return indices.map((i) => onOpenLesson ? /* @__PURE__ */ React.createElement("button", {
        key: i,
        className: "chip small",
        onClick: () => onOpenLesson(i)
      }, LESSON_LABEL[i]) : /* @__PURE__ */ React.createElement("span", {
        key: i,
        className: "chip small static"
      }, LESSON_LABEL[i]));
    }
    return /* @__PURE__ */ React.createElement("div", {
      className: "glossary"
    }, /* @__PURE__ */ React.createElement("div", {
      className: "gl-head"
    }, /* @__PURE__ */ React.createElement("button", {
      className: "gl-back",
      onClick: onClose
    }, backLabel), /* @__PURE__ */ React.createElement("h2", null, "\uD83D\uDCD6 Glosario")), /* @__PURE__ */ React.createElement("div", {
      className: "gl-search"
    }, /* @__PURE__ */ React.createElement("input", {
      type: "search",
      className: "gl-input",
      placeholder: "Buscar un concepto…",
      "aria-label": "Buscar un concepto",
      value: query,
      onChange: (e) => setQuery(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Escape")
          setQuery("");
      }
    }), query && /* @__PURE__ */ React.createElement("button", {
      className: "gl-clear",
      onClick: () => setQuery(""),
      "aria-label": "Borrar búsqueda"
    }, "✕")), /* @__PURE__ */ React.createElement("div", {
      className: "gl-chips"
    }, ["Todos"].concat(GLOSSARY_CATEGORIES).map((c) => /* @__PURE__ */ React.createElement("button", {
      key: c,
      className: "chip" + (cat === c ? " active" : ""),
      onClick: () => setCat(c)
    }, c))), /* @__PURE__ */ React.createElement("p", {
      className: "gl-count"
    }, results.length, " ", results.length === 1 ? "término" : "términos", tokens.length > 0 ? " para «" + query.trim() + "»" : ""), results.length === 0 && /* @__PURE__ */ React.createElement("div", {
      className: "gl-empty"
    }, "No hay un término con «", query.trim(), "».", mentions.length > 0 ? " Pero aparece en las lecciones de abajo." : " Prueba con otra palabra o quita el filtro de categoría."), results.map((e) => /* @__PURE__ */ React.createElement("article", {
      className: "gl-entry",
      key: e.term
    }, /* @__PURE__ */ React.createElement("div", {
      className: "gl-top"
    }, /* @__PURE__ */ React.createElement("h3", null, e.term), /* @__PURE__ */ React.createElement("span", {
      className: "gl-cat"
    }, e.category)), /* @__PURE__ */ React.createElement("p", {
      className: "gl-def"
    }, e.definition), e.aliases.length > 0 && /* @__PURE__ */ React.createElement("p", {
      className: "gl-alias"
    }, "También: ", e.aliases.join(", ")), e.lessons.length > 0 && /* @__PURE__ */ React.createElement("div", {
      className: "gl-lessons"
    }, /* @__PURE__ */ React.createElement("span", {
      className: "gl-lbl"
    }, "Aparece en:"), lessonChips(e.lessons.slice(0, 4)), e.lessons.length > 4 && /* @__PURE__ */ React.createElement("span", {
      className: "gl-more"
    }, "+", e.lessons.length - 4, " más")))), mentions.length > 0 && /* @__PURE__ */ React.createElement("div", {
      className: "gl-mentions"
    }, /* @__PURE__ */ React.createElement("div", {
      className: "gl-lbl"
    }, "«", query.trim(), "» aparece en ", mentions.length, " ", mentions.length === 1 ? "lección" : "lecciones", ":"), /* @__PURE__ */ React.createElement("div", {
      className: "gl-lessons"
    }, lessonChips(mentions))));
  }
  const MAX_HEARTS = 5;
  function App() {
    const { state, completeLesson } = useProgress();
    const [screen, setScreen] = useState("home");
    const [lessonIndex, setLessonIndex] = useState(0);
    const [hearts, setHearts] = useState(MAX_HEARTS);
    const [summary, setSummary] = useState(null);
    const [glossaryOpen, setGlossaryOpen] = useState(false);
    const savedScroll = useRef(0);
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [screen, lessonIndex]);
    function openGlossary() {
      savedScroll.current = window.scrollY;
      setGlossaryOpen(true);
    }
    function closeGlossary() {
      setGlossaryOpen(false);
      const y = savedScroll.current;
      setTimeout(() => window.scrollTo(0, y), 0);
    }
    function startLesson(i) {
      setLessonIndex(i);
      setHearts(MAX_HEARTS);
      setScreen("lesson");
    }
    function finishLesson(result) {
      setSummary(result);
      if (result.passed && result.correct / result.total >= 0.6) {
        completeLesson(ALL_LESSONS[lessonIndex].id, result.xp);
      }
      setScreen("result");
    }
    return /* @__PURE__ */ React.createElement("div", {
      className: "app"
    }, /* @__PURE__ */ React.createElement(TopBar, {
      xp: state.xp,
      streak: state.streak,
      hearts
    }), /* @__PURE__ */ React.createElement("div", {
      style: { display: glossaryOpen ? "none" : "block" }
    }, screen === "home" && /* @__PURE__ */ React.createElement(Home, {
      progress: state,
      onStart: startLesson,
      onGlossary: openGlossary
    }), screen === "lesson" && /* @__PURE__ */ React.createElement(Lesson, {
      lessonIndex,
      hearts,
      setHearts,
      onFinish: finishLesson,
      onQuit: () => setScreen("home"),
      onGlossary: openGlossary
    }), screen === "result" && /* @__PURE__ */ React.createElement(Result, {
      summary,
      onHome: () => setScreen("home")
    })), glossaryOpen && /* @__PURE__ */ React.createElement(Glossary, {
      onClose: closeGlossary,
      backLabel: screen === "lesson" ? "← Volver a la lección" : "← Volver",
      onOpenLesson: screen === "lesson" ? null : (i) => {
        setGlossaryOpen(false);
        startLesson(i);
      }
    }));
  }
  function mount() {
    if (!window.ExerciseRenderer || !window.KIND_LABEL) {
      setTimeout(mount, 30);
      return;
    }
    ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
  }
  mount();
})();
