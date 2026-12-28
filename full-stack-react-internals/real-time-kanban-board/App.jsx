import { useEffect, useRef, useState } from "react";
import { run } from "./main.mjs";
export default function App() {
  const channel = useRef(null);
  const [moves, update] = useState([]);
  const [board, show] = useState({});
  useEffect(() => {
    const bus = new BroadcastChannel("demo-kanban");
    channel.current = bus;
    bus.onmessage = ({ data }) => {
      if (
        Array.isArray(data) &&
        data[0] === "T1" &&
        ["To do", "Doing", "Done"].includes(data[1]) &&
        Number.isSafeInteger(data[2])
      )
        update((prev) => [...prev, data]);
    };
    return () => bus.close();
  }, []);
  useEffect(() => {
    let active = true;
    run({ moves }).then((r) => {
      if (active) show(r.board);
    });
    return () => {
      active = false;
    };
  }, [moves]);
  function move(column) {
    const event = ["T1", column, (board.T1?.version ?? 0) + 1];
    update((prev) => [...prev, event]);
    channel.current.postMessage(event);
  }
  return (
    <main>
      <h1>Release board</h1>
      {["To do", "Doing", "Done"].map((col) => (
        <section key={col}>
          <h2>{col}</h2>
          {board.T1?.column === col ? (
            <p>Review release notes · v{board.T1.version}</p>
          ) : (
            <button onClick={() => move(col)}>Move task here</button>
          )}
        </section>
      ))}
    </main>
  );
}
