import { useState, useEffect } from "react";
import { examples, run } from "./main.mjs";
export default function App() {
  const [index, choose] = useState(0);
  const [report, show] = useState(null);
  useEffect(() => {
    let active = true;
    run(examples[index][1]).then((data) => {
      if (active) show(data);
    });
    return () => {
      active = false;
    };
  }, [index]);
  return (
    <main>
      <h1>Team seats</h1>
      {examples.map(([name], i) => (
        <button
          key={name}
          aria-pressed={index === i}
          onClick={() => {
            if (i !== index) {
              show(null);
              choose(i);
            }
          }}
        >
          {name}
        </button>
      ))}
      {report && (
        <section aria-live="polite">
          <p>
            {report.used} used · {report.result} free
          </p>
          <meter min={0} max={examples[index][1].limit} value={report.used} />
          <ul>
            {report.members.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
