// =============================================================================
// APP PRINCIPAL — Gregorio Samsa (Demo)
// Pantallas: Home (mapa de lecciones) · Lesson (ejercicios) · Result
// Gamificación: XP, racha diaria, corazones. Persistencia en localStorage.
// =============================================================================

// Envuelto en IIFE para aislar el scope (ver nota en exercises.jsx).
(function () {
  const { useState, useEffect, useRef, useCallback } = React;
  const UNITS = window.COURSE.units;
  // Lista plana de lecciones (en orden) para el desbloqueo secuencial entre secciones.
  const ALL_LESSONS = UNITS.flatMap((u) => u.lessons);
  // Índice global de la primera lección de cada sección.
  const UNIT_START = UNITS.map((_, k) =>
    UNITS.slice(0, k).reduce((n, u) => n + u.lessons.length, 0),
  );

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
  function Home({ progress, onStart }) {
    return (
      <div className="home">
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

  // ----------------------------------------------------------------- Imagen
  // Figura de una lección. `image` = { src, alt, caption, reveal, credit, link }.
  //  - caption: texto siempre visible.
  //  - reveal:  texto que solo aparece una vez respondido (para no dar la pista
  //             en ejercicios de identificación).
  function LessonImage({ image, revealed }) {
    const [failed, setFailed] = useState(false);
    if (!image) return null;
    return (
      <figure className="lesson-figure">
        {failed ? (
          <div className="img-fail">
            No se pudo cargar la imagen. Revisa tu conexión.
          </div>
        ) : (
          <img
            src={image.src}
            alt={image.alt || ""}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        )}
        <figcaption>
          {image.caption && <span className="cap">{image.caption}</span>}
          {revealed && image.reveal && (
            <span className="cap">{image.reveal}</span>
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

  // ----------------------------------------------------------------- Lesson
  function Lesson({ lessonIndex, hearts, setHearts, onFinish, onQuit }) {
    const lesson = ALL_LESSONS[lessonIndex];
    // `total` cuenta todos los pasos (para la barra de progreso);
    // `gradedTotal` solo los ejercicios calificables (excluye tarjetas de repaso).
    const total = lesson.exercises.length;
    const gradedTotal = lesson.exercises.filter(
      (e) => e.type !== "info",
    ).length;

    // `step` es el paso que se ve; `furthest` es el más avanzado alcanzado.
    // Al volver atrás (step < furthest) los ejercicios ya respondidos se
    // muestran en modo repaso: con la solución y sin volver a puntuar.
    const [step, setStep] = useState(0);
    const [furthest, setFurthest] = useState(0);
    const [results, setResults] = useState({}); // paso -> true/false
    const [locked, setLocked] = useState(false);
    const [ready, setReady] = useState(false);
    const [lastCorrect, setLastCorrect] = useState(null);
    const [correctCount, setCorrectCount] = useState(0);
    // Orden aleatorio de las opciones de cada pregunta de opción múltiple.
    // Se sortea al empezar cada intento (Lesson se monta de nuevo en cada intento)
    // y se mantiene fijo mientras dura, para que "Atrás" muestre el mismo orden.
    const [optionOrders] = useState(() =>
      lesson.exercises.map((e) =>
        e.type === "multiple-choice" ? randomOrder(e.options.length) : null,
      ),
    );

    const graderRef = useRef(() => false);
    const registerGrader = useCallback((fn) => (graderRef.current = fn), []);
    const onReady = useCallback((v) => setReady(v), []);

    const exercise = lesson.exercises[step];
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
          xp: correctCount * 10,
          passed: hearts > 0,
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
            xp: correctCount * 10,
            passed: false,
          });
        }, 1200);
        return () => clearTimeout(t);
      }
    }, [hearts, locked]);

    const progressPct = (step / total) * 100;
    const fbOk = atFrontier ? lastCorrect : results[step];

    return (
      <div className="lesson">
        <div className="progress-wrap">
          <button className="close-btn" onClick={onQuit} title="Salir">
            ✕
          </button>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: progressPct + "%" }}
            />
          </div>
          <span className="stat hearts">{"❤️".repeat(hearts) || "💔"}</span>
        </div>

        <div className="exercise-kind">{window.KIND_LABEL[exercise.type]}</div>
        <div className="question">{exercise.prompt || exercise.title}</div>

        <LessonImage
          key={lesson.id + "-img-" + step}
          image={exercise.image}
          revealed={answered}
        />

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
  function Result({ summary, onHome }) {
    const pct = Math.round((summary.correct / summary.total) * 100);
    const great = summary.passed && pct >= 60;
    return (
      <div className="result">
        <div className="emoji">{great ? "🏆" : "🐛"}</div>
        <h2>{great ? "¡Lección completada!" : "¡Sigue practicando!"}</h2>
        <p style={{ color: "var(--muted)" }}>
          {great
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
        <button className="btn" onClick={onHome}>
          Volver al mapa
        </button>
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

    return (
      <div className="app">
        <TopBar xp={state.xp} streak={state.streak} hearts={hearts} />
        {screen === "home" && <Home progress={state} onStart={startLesson} />}
        {screen === "lesson" && (
          <Lesson
            lessonIndex={lessonIndex}
            hearts={hearts}
            setHearts={setHearts}
            onFinish={finishLesson}
            onQuit={() => setScreen("home")}
          />
        )}
        {screen === "result" && (
          <Result summary={summary} onHome={() => setScreen("home")} />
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
