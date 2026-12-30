# Interactive Route Planner

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=dsa-coding-interview-prep)

Find the quickest route through a directed network using Dijkstra’s algorithm.

[Course](https://coders-hub.com/courses/dsa-coding-interview-prep) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/dsa-coding-interview-prep/projects/interactive-route-planner)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/dsa-coding-interview-prep/interactive-route-planner
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `dsa-coding-interview-prep/interactive-route-planner`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| To C | A direct route costs 9 and a detour costs 2 plus 3. What is the minimum? | **5** |
| To B | The only path to B costs 2. What is the distance? | **2** |
| To D | No road reaches D. What does the planner report? | **Unreachable** |

## How it works

1. **Road network** — List directed edges with nonnegative travel times.
2. **Frontier** — Start with a zero-cost route to the origin.
3. **Relax edges** — Expand the cheapest candidate and replace a destination only when a cheaper route appears.
4. **Best route** — Return the full path or an explicit unreachable result.

**Try a change.** Replace repeated sorting with a priority queue and compare operation counts.

<details>
<summary>Which structure speeds up minimum extraction?</summary>

**A min-heap** — The cheapest candidate can arrive after a more expensive one.

</details>

## Companion exercise

`report.mjs`

Find a cheaper path with more hops and check which edge changes the best known cost. Run node report.mjs to produce a local HTML comparison of all Interactive Route Planner scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Make a direct road slower than two connecting roads. Check the total travel time before counting hops.

[Read the documentation · NetworkX · Dijkstra’s algorithm](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.shortest_paths.weighted.dijkstra_path.html)

## Before shipping

- [ ] Reject negative travel times before routing.
- [ ] Compare the path against known direct, indirect and disconnected routes.

## Related lessons

- [Heaps, Priority Queues & Top-K Problems](https://coders-hub.com/courses/dsa-coding-interview-prep/heaps-priority-queues-top-k-problems)
- [Graphs 2: Topological Sort & Union-Find](https://coders-hub.com/courses/dsa-coding-interview-prep/graphs-2-topological-sort-union-find)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
