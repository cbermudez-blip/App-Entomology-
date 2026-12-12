// =============================================================================
// COMPONENTES DE EJERCICIOS
// Cada componente recibe:
//   - exercise: el objeto del ejercicio (de data/diptera.js)
//   - locked:   true cuando ya se verificó la respuesta (deshabilita la edición)
//   - onReady(isComplete): informa al padre si hay una respuesta lista para verificar
//   - registerGrader(fn): registra una función que devuelve true/false al verificar
//   - review:   true si se vuelve a un ejercicio ya respondido: se muestra la solución
//               (se lee solo al montar el componente; no cambia después)
//
// Todo va dentro de una IIFE para no contaminar el scope global: estos archivos
// se cargan como <script> normales (mismo scope), así que sin la IIFE las
// declaraciones `const { useState } = React` de cada archivo colisionarían.
// =============================================================================

(function () {
  const { useState, useEffect, useRef } = React;

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------------------------------------------------------------- Opción múltiple
  function MultipleChoice({
    exercise,
    locked,
    review,
    optionOrder,
    onReady,
    registerGrader,
  }) {
    const [selected, setSelected] = useState(review ? exercise.answer : null);

    useEffect(() => {
      registerGrader(() => selected === exercise.answer);
      onReady(selected !== null);
    }, [selected]);

    // `selected` y `exercise.answer` usan siempre el índice ORIGINAL de la opción;
    // `optionOrder` solo cambia el orden en que se muestran.
    const order = optionOrder || exercise.options.map((_, i) => i);

    return (
      <div className="options">
        {order.map((i) => {
          const opt = exercise.options[i];
          let cls = "option";
          if (locked) {
            if (i === exercise.answer) cls += " correct";
            else if (i === selected) cls += " wrong";
          } else if (i === selected) {
            cls += " selected";
          }
          return (
            <button
              key={i}
              className={cls}
              disabled={locked}
              onClick={() => setSelected(i)}
            >
              {opt}
            </button>
          );
        })}
      </div>
    );
  }

  // ---------------------------------------------------------------- Completar espacio
  function FillBlank({ exercise, locked, review, onReady, registerGrader }) {
    const [value, setValue] = useState(review ? exercise.answer : "");

    const normalize = (s) =>
      s
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    // Distancia de edición (Levenshtein con intercambio de letras contiguas):
    // cuántas letras hay que cambiar, añadir, quitar o intercambiar para pasar
    // de una palabra a otra.
    function distance(a, b) {
      const d = [];
      for (let i = 0; i <= a.length; i++) {
        d[i] = [i];
        for (let j = 1; j <= b.length; j++) {
          if (i === 0) {
            d[i][j] = j;
            continue;
          }
          d[i][j] = Math.min(
            d[i - 1][j] + 1,
            d[i][j - 1] + 1,
            d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
          );
          if (
            i > 1 &&
            j > 1 &&
            a[i - 1] === b[j - 2] &&
            a[i - 2] === b[j - 1]
          ) {
            d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
          }
        }
      }
      return d[a.length][b.length];
    }

    useEffect(() => {
      const accepted = (exercise.accepted || [exercise.answer]).map(normalize);
      // Tolera 1 letra de diferencia en respuestas largas (7 letras o más), como
      // los nombres de familias: un descuido al escribir no cuesta un corazón.
      registerGrader(() => {
        const v = normalize(value);
        return accepted.some(
          (a) => a === v || (a.length >= 7 && distance(a, v) <= 1),
        );
      });
      onReady(value.trim().length > 0);
    }, [value]);

    return (
      <input
        className="blank-input"
        placeholder="Escribe tu respuesta…"
        value={value}
        disabled={locked}
        autoFocus={!review}
        onChange={(e) => setValue(e.target.value)}
      />
    );
  }

  // ---------------------------------------------------------------- Emparejar
  function Match({ exercise, locked, review, onReady, registerGrader }) {
    const [isReview] = useState(!!review);
    const lefts = useRef(exercise.pairs.map((p) => p.left)).current;
    const rights = useRef(shuffle(exercise.pairs.map((p) => p.right))).current;

    const [activeLeft, setActiveLeft] = useState(null);
    const [links, setLinks] = useState({}); // left -> right

    const correctMap = {};
    exercise.pairs.forEach((p) => (correctMap[p.left] = p.right));

    useEffect(() => {
      registerGrader(() =>
        exercise.pairs.every((p) => links[p.left] === p.right),
      );
      onReady(Object.keys(links).length === exercise.pairs.length);
    }, [links]);

    const chosenRights = Object.values(links);
    // Cada elemento de la izquierda tiene su color y su número; al unirlo, el
    // elemento de la derecha toma el mismo color y número.
    const PALETTE = [
      "#4fc3f7",
      "#ffb74d",
      "#ba68c8",
      "#81c784",
      "#f06292",
      "#fff176",
      "#90a4ae",
    ];
    const leftIndex = (l) => lefts.indexOf(l);
    const leftOfRight = (r) => Object.keys(links).find((k) => links[k] === r);
    const pairStyle = (idx) => ({
      borderColor: PALETTE[idx % PALETTE.length],
      background: PALETTE[idx % PALETTE.length] + "26",
    });
    const badge = (idx) => (
      <span
        className="pair-badge"
        style={{ background: PALETTE[idx % PALETTE.length] }}
      >
        {idx + 1}
      </span>
    );

    function pickLeft(l) {
      if (locked) return;
      setActiveLeft(activeLeft === l ? null : l);
    }
    function pickRight(r) {
      if (locked || activeLeft === null) return;
      setLinks((prev) => {
        const next = {};
        // quita cualquier vínculo previo a este right o este left
        for (const [k, v] of Object.entries(prev)) {
          if (k === activeLeft) continue;
          if (v === r) continue;
          next[k] = v;
        }
        next[activeLeft] = r;
        return next;
      });
      setActiveLeft(null);
    }

    // Repaso: se muestran los pares correctos en lugar del juego.
    if (isReview) {
      return (
        <div className="pair-review">
          {exercise.pairs.map((p) => (
            <div className="pair-row" key={p.left}>
              <strong>{p.left}</strong>
              {p.right}
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="match-grid">
        <div className="match-col">
          {lefts.map((l) => {
            let cls = "match-item";
            if (activeLeft === l) cls += " selected";
            else if (links[l]) cls += " matched";
            return (
              <button
                key={l}
                className={cls}
                style={links[l] ? pairStyle(leftIndex(l)) : undefined}
                disabled={locked}
                onClick={() => pickLeft(l)}
              >
                {links[l] && badge(leftIndex(l))}
                {l}
              </button>
            );
          })}
        </div>
        <div className="match-col">
          {rights.map((r) => {
            let cls = "match-item";
            const owner = chosenRights.includes(r) ? leftOfRight(r) : null;
            if (owner) cls += " matched";
            return (
              <button
                key={r}
                className={cls}
                style={owner ? pairStyle(leftIndex(owner)) : undefined}
                disabled={locked}
                onClick={() => pickRight(r)}
              >
                {owner && badge(leftIndex(owner))}
                {r}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  // ---------------------------------------------------------------- Ordenar
  function OrderExercise({
    exercise,
    locked,
    review,
    onReady,
    registerGrader,
  }) {
    const [items, setItems] = useState(() => {
      if (review) return [...exercise.items]; // repaso: orden correcto
      let s = shuffle(exercise.items);
      // garantiza que no empiece ya ordenado
      if (JSON.stringify(s) === JSON.stringify(exercise.items))
        s = shuffle(exercise.items);
      return s;
    });

    useEffect(() => {
      registerGrader(
        () => JSON.stringify(items) === JSON.stringify(exercise.items),
      );
      onReady(true);
    }, [items]);

    function move(index, dir) {
      if (locked) return;
      const target = index + dir;
      if (target < 0 || target >= items.length) return;
      setItems((prev) => {
        const next = [...prev];
        [next[index], next[target]] = [next[target], next[index]];
        return next;
      });
    }

    return (
      <div className="order-list">
        {items.map((it, i) => {
          let style = {};
          if (locked) {
            const ok = exercise.items[i] === it;
            style = { borderColor: ok ? "var(--green-text)" : "var(--red)" };
          }
          return (
            <div key={it} className="order-item" style={style}>
              <span className="rank">{i + 1}</span>
              <span>{it}</span>
              <div className="order-controls">
                <button
                  disabled={locked || i === 0}
                  onClick={() => move(i, -1)}
                >
                  ↑
                </button>
                <button
                  disabled={locked || i === items.length - 1}
                  onClick={() => move(i, 1)}
                >
                  ↓
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // ---------------------------------------------------------------- Tarjeta de repaso
  // No se califica: solo muestra contenido. Siempre está "lista" para continuar.
  function Info({ exercise, onReady, registerGrader }) {
    useEffect(() => {
      registerGrader(() => true);
      onReady(true);
    }, []);

    return (
      <div className="info-card">
        <ul>
          {exercise.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    );
  }

  const KIND_LABEL = {
    info: "Repaso",
    "multiple-choice": "Opción múltiple",
    "fill-blank": "Completa el espacio",
    match: "Empareja",
    order: "Ordena la secuencia",
  };

  // Dispatcher: elige el componente según el tipo
  function ExerciseRenderer(props) {
    switch (props.exercise.type) {
      case "info":
        return <Info {...props} />;
      case "multiple-choice":
        return <MultipleChoice {...props} />;
      case "fill-blank":
        return <FillBlank {...props} />;
      case "match":
        return <Match {...props} />;
      case "order":
        return <OrderExercise {...props} />;
      default:
        return <p>Tipo de ejercicio no soportado: {props.exercise.type}</p>;
    }
  }

  window.ExerciseRenderer = ExerciseRenderer;
  window.KIND_LABEL = KIND_LABEL;
})();
