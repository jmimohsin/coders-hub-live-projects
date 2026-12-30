# LRU Cache Implementation

**Full Project** · ~60 min · [More projects from this course](https://coders-hub.com/projects?course=dsa-coding-interview-prep)

Build a linked-list LRU cache and compare hit rates as you replay a request trace at different capacities.

[Course](https://coders-hub.com/courses/dsa-coding-interview-prep) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/dsa-coding-interview-prep/projects/lru-cache-implementation)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/dsa-coding-interview-prep/lru-cache-implementation
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `dsa-coding-interview-prep/lru-cache-implementation`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

Install Node.js 24 and open the extracted project folder. Keep build/ beside main.mjs and test.mjs. No npm installation or account is required.

```sh
node test.mjs
node --test build/test.mjs
node build/app.mjs demo
```

Capacity two gives two hits and four misses. Reading A protects it when C arrives.

### Try it yourself

Create requests.txt with the keys A B A C B C separated by spaces. Compare the key evicted at capacity two with capacity three.

```sh
node build/app.mjs trace 2
node build/app.mjs trace 3 requests.txt
```

### Follow the code

1. **Sentinel** in `build/cache.mjs`. Link both ends to a sentinel node. An empty cache has no data nodes.
2. **Recency** in `build/cache.mjs`. Detach and append a hit without scanning the list. An update refreshes recency too.
3. **Replay** in `build/trace.mjs`. Count hits independently of the cached value. Capacity zero always misses.
4. **Comparison** in `build/app.mjs`. Replay the same workload at several limits. Find where another slot stops helping.
5. **Reference** in `build/test.mjs`. Compare each operation with an array model. Check order after every request.

### Deployment boundary

The cache is process-local. Reading the full list takes linear time, so long traces skip per-request snapshots.

## Run the browser model locally

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Capacity 2 | How many hits occur for A B A C A A with capacity two? | **3** |
| Capacity 1 | How many hits occur for A B A C A A with capacity one? | **1** |
| Capacity 0 | How many hits can a zero-capacity cache record? | **0** |

## How it works

1. **Key requests** — Keep a map ordered from oldest to most recent.
2. **Find hits** — Count a hit before moving its key.
3. **Refresh order** — Delete and reinsert each accessed key to update recency.
4. **Evict oldest** — Evict the oldest entry only after crossing capacity.

**Try a change.** Implement the same operations with a hash map and a doubly linked list.

<details>
<summary>Which key leaves after A, B, A, C at capacity two?</summary>

**B** — Reading A moves it behind B in recency order.

</details>

## Companion exercise

`report.mjs`

Read a key twice and check which item gets evicted on the next miss. Run node report.mjs to produce a local HTML comparison of all LRU Cache Implementation scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

At capacity two, access A, B, A, C. Which key does the second visit to A protect from eviction?

[Read the documentation · MDN · Map insertion order](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)

## Before shipping

- [ ] Replay a hot key between two cold requests.
- [ ] Bound memory by value size as well as by key count.

## Related lessons

- [Hash Maps & Sets: O(1) Lookups & Collisions](https://coders-hub.com/courses/dsa-coding-interview-prep/hash-maps-sets-o1-lookups-collisions)
- [Linked Lists & In-Place Reversal](https://coders-hub.com/courses/dsa-coding-interview-prep/linked-lists-in-place-reversal)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
