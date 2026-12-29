# Memory-Safe Ring Buffer

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=anthropic-rattle-mastery)

Check a bounded ring buffer against a reference queue and track the physical slots through wraparound.

[Course](https://coders-hub.com/courses/anthropic-rattle-mastery) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/anthropic-rattle-mastery/projects/memory-safe-ring-buffer)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/anthropic-rattle-mastery/memory-safe-ring-buffer
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `anthropic-rattle-mastery/memory-safe-ring-buffer`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Wrap | Push A and B, remove A, then push C into a two-slot ring. What is the FIFO order? | **BC** |
| Full | Push A, B and C without removing from a two-slot ring. Which items remain? | **AB** |
| Empty | Pop from empty, push A and pop again. What remains? | **Empty** |

## How it works

1. **Fixed storage** — Allocate a fixed number of slots and start with an empty queue.
2. **Push or pop** — Allow removal only when occupied and insertion only when space remains.
3. **Wrap index** — Compute each physical slot modulo capacity.
4. **Compare FIFO** — Compare logical order with an independent queue after every operation.

**Try a change.** Enumerate push and pop sequences through length eight and verify every prefix.

<details>
<summary>Why track occupancy separately?</summary>

**Head and tail can coincide at both extremes** — A full and empty ring can have identical indices.

</details>

## Companion exercise

`contract.rt` · `verify.mjs`

Run node verify.mjs to explore every binary push/pop sequence up to eight operations at capacities one to four. This is bounded model testing, not a machine-checked Rattle proof. Use contract.rt as an unverified specification exercise in a Rattle crate. Compare its clauses with the finite checks. See the [Rattle contract reference](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#contracts).

## Try one change

Fill two slots, remove the oldest value and add a third. Compare physical slot order with queue order.

[Read the documentation · MDN · Remainder operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder)

## Before shipping

- [ ] Compare every operation with a simple reference queue.
- [ ] Test both wrap-around and overfill at capacity one.

## Related lessons

- [Ownership, mutable loans and the value after a call](https://coders-hub.com/courses/anthropic-rattle-mastery/linear-ownership-and-memory-safety)
- [Struct invariants through construction and mutation](https://coders-hub.com/courses/anthropic-rattle-mastery/struct-invariants-and-valid-states)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
