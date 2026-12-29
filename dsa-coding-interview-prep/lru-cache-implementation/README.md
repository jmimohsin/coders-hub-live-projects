# LRU Cache Implementation

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=dsa-coding-interview-prep)

Implement a least-recently-used cache and trace exactly which key a read protects.

[Course](https://coders-hub.com/courses/dsa-coding-interview-prep) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/dsa-coding-interview-prep/projects/lru-cache-implementation)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/dsa-coding-interview-prep/lru-cache-implementation
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `dsa-coding-interview-prep/lru-cache-implementation`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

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

Run node report.mjs to produce a local HTML comparison of all LRU Cache Implementation scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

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
