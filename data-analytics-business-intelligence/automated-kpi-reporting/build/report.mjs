export function render({ dates, daily, goal, result, gap }) {
  const max = Math.max(1, ...daily);
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Weekly signups</title>
 <style>
 :root{color-scheme:light dark;--canvas:#f5f8fc;--card:#fff;--ink:#19283e;--muted:#465c75;--line:#c9d8ec;--action:#075cd9;--signal:#067562}
 @media(prefers-color-scheme:dark){:root{--canvas:#091321;--card:#101f32;--ink:#ecf4ff;--muted:#b2c6df;--line:#2d4868;--action:#77b5ff;--signal:#54dbc0}}
 *{box-sizing:border-box}
 body{max-width:48rem;margin:5vh auto;padding:1rem;background:var(--canvas);color:var(--ink);font:1rem/1.55 system-ui;overflow-wrap:anywhere}
 body:before{content:"Coders Hub   /   Weekly KPI report";color:var(--action);font-weight:650;white-space:pre-wrap}
 h1{font-size:clamp(1.75rem,5vw,2.4rem);line-height:1.15;letter-spacing:-.035em;margin:.65rem 0}
 p{color:var(--muted)}
 article,details,form,ul{background:var(--card);border:1px solid var(--line);border-radius:1rem;padding:1rem;margin:1rem 0;box-shadow:0 3px 10px #14284a08}
 b,strong,small,[role=status],h2{color:var(--signal);font-weight:650}
 h2{font-size:1.2rem;margin:.6rem 0}
 meter{width:100%;height:1.35rem;accent-color:var(--signal)}
 meter::-webkit-meter-bar{background:var(--line);border:0}
 meter::-webkit-meter-optimum-value{background:var(--signal)}
 :focus-visible{outline:3px solid var(--action);outline-offset:3px}
 li{display:grid;grid-template-columns:6rem minmax(0,1fr) 4rem;gap:.6rem;padding:.65rem 0;align-items:center;font-variant-numeric:tabular-nums;text-align:right}
 li+li{border-top:1px solid var(--line)}
 li time{text-align:left;color:var(--muted)}
 </style>
 <h1>Weekly signups</h1><h2>${result}</h2><p>Total ${gap === undefined ? "withheld" : goal + gap} · Goal ${goal} · Difference ${gap === undefined ? "withheld" : (gap > 0 ? "+" : "") + gap}</p>
 <ul>${dates.map((date, i) => "<li><time>" + date + '</time><meter aria-label="Signups on ' + date + '" max="' + max + '" value="' + (daily[i] ?? 0) + '"></meter> ' + (daily[i] ?? "Missing") + "</li>").join("")}</ul>`;
}
