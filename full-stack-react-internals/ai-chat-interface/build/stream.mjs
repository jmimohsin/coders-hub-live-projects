export const replies = {
  cache:
    "A cache remembers previous results. A hit saves work, while a miss has to load the original.",
  retry:
    "Retry only transient failures. Cap the delay and limit attempts so the caller can recover.",
  default:
    "I am an offline practice assistant. Ask about a cache or a retry, then stop the stream halfway.",
};
export function reply(prompt) {
  return replies[prompt.toLowerCase().match(/\b(cache|retry)\b/)?.[0] ?? "default"];
}
export function player(schedule = setTimeout, clear = clearTimeout) {
  let revision = 0,
    timer;
  function stop() {
    revision++;
    clear(timer);
  }
  function play(text, emit) {
    stop();
    const id = revision,
      words = text.match(/\S+\s*/g) ?? [];
    let index = 0;
    function advance() {
      if (id !== revision) return;
      const chunk = words[index++] ?? "";
      emit(chunk, index >= words.length);
      if (index < words.length && id === revision) timer = schedule(advance, 140);
    }
    timer = schedule(advance, 140);
  }
  return { play, stop };
}
