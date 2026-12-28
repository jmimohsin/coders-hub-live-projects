import { useRef, useState, useEffect } from "react";
import { run } from "./main.mjs";
export default function App() {
  const [text, show] = useState("");
  const [prompt, write] = useState("");
  const [turn, setTurn] = useState(null);
  const sequence = useRef(0);
  useEffect(() => {
    if (!turn) return;
    let active = true;
    const events = [];
    const tokens = ["Sample ", "reply ", "to ", "your ", "message: ", turn.prompt];
    const timer = setInterval(async () => {
      events.push([turn.id, tokens.shift()]);
      if (!tokens.length) clearInterval(timer);
      const result = await run({ request: turn.id, events });
      if (active) show(result.result);
    }, 300);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [turn]);
  return (
    <main>
      <h1>Chat preview</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          show("");
          setTurn({ id: ++sequence.current, prompt });
        }}
      >
        <input
          aria-label="Message"
          required
          value={prompt}
          onChange={(e) => write(e.target.value)}
        />
        <button>Send</button>
        <button type="button" onClick={() => setTurn(null)}>
          Stop
        </button>
      </form>
      <p aria-live="polite">{text}</p>
    </main>
  );
}
