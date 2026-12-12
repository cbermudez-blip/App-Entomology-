(function() {
  const { useState, useEffect, useRef } = React;
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1;i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function MultipleChoice({
    exercise,
    locked,
    review,
    optionOrder,
    onReady,
    registerGrader
  }) {
    const [selected, setSelected] = useState(review ? exercise.answer : null);
    useEffect(() => {
      registerGrader(() => selected === exercise.answer);
      onReady(selected !== null);
    }, [selected]);
    const order = optionOrder || exercise.options.map((_, i) => i);
    return /* @__PURE__ */ React.createElement("div", {
      className: "options"
    }, order.map((i) => {
      const opt = exercise.options[i];
      let cls = "option";
      if (locked) {
        if (i === exercise.answer)
          cls += " correct";
        else if (i === selected)
          cls += " wrong";
      } else if (i === selected) {
        cls += " selected";
      }
      return /* @__PURE__ */ React.createElement("button", {
        key: i,
        className: cls,
        disabled: locked,
        onClick: () => setSelected(i)
      }, opt);
    }));
  }
  function FillBlank({ exercise, locked, review, onReady, registerGrader }) {
    const [value, setValue] = useState(review ? exercise.answer : "");
    const normalize = (s) => s.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    function distance(a, b) {
      const d = [];
      for (let i = 0;i <= a.length; i++) {
        d[i] = [i];
        for (let j = 1;j <= b.length; j++) {
          if (i === 0) {
            d[i][j] = j;
            continue;
          }
          d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
          if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
            d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
          }
        }
      }
      return d[a.length][b.length];
    }
    useEffect(() => {
      const accepted = (exercise.accepted || [exercise.answer]).map(normalize);
      registerGrader(() => {
        const v = normalize(value);
        return accepted.some((a) => a === v || a.length >= 7 && distance(a, v) <= 1);
      });
      onReady(value.trim().length > 0);
    }, [value]);
    return /* @__PURE__ */ React.createElement("input", {
      className: "blank-input",
      placeholder: "Escribe tu respuesta…",
      value,
      disabled: locked,
      autoFocus: !review,
      onChange: (e) => setValue(e.target.value)
    });
  }
  function Match({ exercise, locked, review, onReady, registerGrader }) {
    const [isReview] = useState(!!review);
    const lefts = useRef(exercise.pairs.map((p) => p.left)).current;
    const rights = useRef(shuffle(exercise.pairs.map((p) => p.right))).current;
    const [activeLeft, setActiveLeft] = useState(null);
    const [links, setLinks] = useState({});
    const correctMap = {};
    exercise.pairs.forEach((p) => correctMap[p.left] = p.right);
    useEffect(() => {
      registerGrader(() => exercise.pairs.every((p) => links[p.left] === p.right));
      onReady(Object.keys(links).length === exercise.pairs.length);
    }, [links]);
    const chosenRights = Object.values(links);
    const PALETTE = [
      "#4fc3f7",
      "#ffb74d",
      "#ba68c8",
      "#81c784",
      "#f06292",
      "#fff176",
      "#90a4ae"
    ];
    const leftIndex = (l) => lefts.indexOf(l);
    const leftOfRight = (r) => Object.keys(links).find((k) => links[k] === r);
    const pairStyle = (idx) => ({
      borderColor: PALETTE[idx % PALETTE.length],
      background: PALETTE[idx % PALETTE.length] + "26"
    });
    const badge = (idx) => /* @__PURE__ */ React.createElement("span", {
      className: "pair-badge",
      style: { background: PALETTE[idx % PALETTE.length] }
    }, idx + 1);
    function pickLeft(l) {
      if (locked)
        return;
      setActiveLeft(activeLeft === l ? null : l);
    }
    function pickRight(r) {
      if (locked || activeLeft === null)
        return;
      setLinks((prev) => {
        const next = {};
        for (const [k, v] of Object.entries(prev)) {
          if (k === activeLeft)
            continue;
          if (v === r)
            continue;
          next[k] = v;
        }
        next[activeLeft] = r;
        return next;
      });
      setActiveLeft(null);
    }
    if (isReview) {
      return /* @__PURE__ */ React.createElement("div", {
        className: "pair-review"
      }, exercise.pairs.map((p) => /* @__PURE__ */ React.createElement("div", {
        className: "pair-row",
        key: p.left
      }, /* @__PURE__ */ React.createElement("strong", null, p.left), p.right)));
    }
    return /* @__PURE__ */ React.createElement("div", {
      className: "match-grid"
    }, /* @__PURE__ */ React.createElement("div", {
      className: "match-col"
    }, lefts.map((l) => {
      let cls = "match-item";
      if (activeLeft === l)
        cls += " selected";
      else if (links[l])
        cls += " matched";
      return /* @__PURE__ */ React.createElement("button", {
        key: l,
        className: cls,
        style: links[l] ? pairStyle(leftIndex(l)) : undefined,
        disabled: locked,
        onClick: () => pickLeft(l)
      }, links[l] && badge(leftIndex(l)), l);
    })), /* @__PURE__ */ React.createElement("div", {
      className: "match-col"
    }, rights.map((r) => {
      let cls = "match-item";
      const owner = chosenRights.includes(r) ? leftOfRight(r) : null;
      if (owner)
        cls += " matched";
      return /* @__PURE__ */ React.createElement("button", {
        key: r,
        className: cls,
        style: owner ? pairStyle(leftIndex(owner)) : undefined,
        disabled: locked,
        onClick: () => pickRight(r)
      }, owner && badge(leftIndex(owner)), r);
    })));
  }
  function OrderExercise({
    exercise,
    locked,
    review,
    onReady,
    registerGrader
  }) {
    const [items, setItems] = useState(() => {
      if (review)
        return [...exercise.items];
      let s = shuffle(exercise.items);
      if (JSON.stringify(s) === JSON.stringify(exercise.items))
        s = shuffle(exercise.items);
      return s;
    });
    useEffect(() => {
      registerGrader(() => JSON.stringify(items) === JSON.stringify(exercise.items));
      onReady(true);
    }, [items]);
    function move(index, dir) {
      if (locked)
        return;
      const target = index + dir;
      if (target < 0 || target >= items.length)
        return;
      setItems((prev) => {
        const next = [...prev];
        [next[index], next[target]] = [next[target], next[index]];
        return next;
      });
    }
    return /* @__PURE__ */ React.createElement("div", {
      className: "order-list"
    }, items.map((it, i) => {
      let style = {};
      if (locked) {
        const ok = exercise.items[i] === it;
        style = { borderColor: ok ? "var(--green-text)" : "var(--red)" };
      }
      return /* @__PURE__ */ React.createElement("div", {
        key: it,
        className: "order-item",
        style
      }, /* @__PURE__ */ React.createElement("span", {
        className: "rank"
      }, i + 1), /* @__PURE__ */ React.createElement("span", null, it), /* @__PURE__ */ React.createElement("div", {
        className: "order-controls"
      }, /* @__PURE__ */ React.createElement("button", {
        disabled: locked || i === 0,
        onClick: () => move(i, -1)
      }, "↑"), /* @__PURE__ */ React.createElement("button", {
        disabled: locked || i === items.length - 1,
        onClick: () => move(i, 1)
      }, "↓")));
    }));
  }
  function Info({ exercise, onReady, registerGrader }) {
    useEffect(() => {
      registerGrader(() => true);
      onReady(true);
    }, []);
    return /* @__PURE__ */ React.createElement("div", {
      className: "info-card"
    }, /* @__PURE__ */ React.createElement("ul", null, exercise.bullets.map((b, i) => /* @__PURE__ */ React.createElement("li", {
      key: i
    }, b))));
  }
  const KIND_LABEL = {
    info: "Repaso",
    "multiple-choice": "Opción múltiple",
    "fill-blank": "Completa el espacio",
    match: "Empareja",
    order: "Ordena la secuencia"
  };
  function ExerciseRenderer(props) {
    switch (props.exercise.type) {
      case "info":
        return /* @__PURE__ */ React.createElement(Info, {
          ...props
        });
      case "multiple-choice":
        return /* @__PURE__ */ React.createElement(MultipleChoice, {
          ...props
        });
      case "fill-blank":
        return /* @__PURE__ */ React.createElement(FillBlank, {
          ...props
        });
      case "match":
        return /* @__PURE__ */ React.createElement(Match, {
          ...props
        });
      case "order":
        return /* @__PURE__ */ React.createElement(OrderExercise, {
          ...props
        });
      default:
        return /* @__PURE__ */ React.createElement("p", null, "Tipo de ejercicio no soportado: ", props.exercise.type);
    }
  }
  window.ExerciseRenderer = ExerciseRenderer;
  window.KIND_LABEL = KIND_LABEL;
})();
