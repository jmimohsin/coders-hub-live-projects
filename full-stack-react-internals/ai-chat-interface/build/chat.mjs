import { player, reply } from "./stream.mjs";
const { createElement: h, useState, useRef, useEffect } = window.React;
function Chat() {
  const [turns, setTurns] = useState([]),
    [text, setText] = useState("What is a cache?");
  const stream = useRef(player());
  useEffect(() => () => stream.current.stop(), []);
  function stop() {
    stream.current.stop();
    setTurns((rows) =>
      rows.map((row) => (row.status === "Streaming" ? { ...row, status: "Stopped" } : row)),
    );
  }
  function send(event) {
    event.preventDefault();
    const prompt = text.trim();
    if (!prompt) return;
    stop();
    setTurns((rows) => [...rows.slice(-19), { prompt, answer: "", status: "Streaming" }]);
    setText("");
    stream.current.play(reply(prompt), (chunk, done) =>
      setTurns((rows) =>
        rows.map((row, i) =>
          i === rows.length - 1
            ? { ...row, answer: row.answer + chunk, status: done ? "Complete" : "Streaming" }
            : row,
        ),
      ),
    );
  }
  return h(
    "main",
    null,
    h("h1", null, "Streaming replies"),
    h(
      "p",
      null,
      "Recorded replies · Ask about cache or retry. The last 20 turns stay in this tab until reload.",
    ),
    h(
      "form",
      { onSubmit: send },
      h("input", {
        "aria-label": "Message",
        placeholder: "Ask about cache or retry",
        maxLength: 240,
        required: true,
        value: text,
        onChange: (e) => setText(e.target.value),
      }),
      h("button", { disabled: !text.trim() }, "Send"),
      h(
        "button",
        { type: "button", onClick: stop, disabled: turns.at(-1)?.status !== "Streaming" },
        "Stop",
      ),
      h(
        "button",
        {
          type: "button",
          onClick: () => {
            stop();
            setTurns([]);
          },
        },
        "Clear",
      ),
    ),
    h("p", { role: "status" }, turns.at(-1)?.status ?? "Ready"),
    [...turns]
      .reverse()
      .map(({ prompt, answer, status }, i) =>
        h(
          "article",
          { key: turns.length - i },
          h("strong", null, prompt),
          h("p", null, answer || "…"),
          h("small", null, status),
        ),
      ),
  );
}
window.ReactDOM.createRoot(document.querySelector("#chat")).render(h(Chat));
