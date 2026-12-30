# Memory-Safe Ring Buffer

**Full Project** · ~60 min · [More projects from this course](https://coders-hub.com/projects?course=anthropic-rattle-mastery)

Implement a fixed-capacity ring buffer and check every step against a FIFO reference queue.

[Course](https://coders-hub.com/courses/anthropic-rattle-mastery) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/anthropic-rattle-mastery/projects/memory-safe-ring-buffer)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/anthropic-rattle-mastery/memory-safe-ring-buffer
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `anthropic-rattle-mastery/memory-safe-ring-buffer`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

Install Node.js 24 and open the extracted project folder. Keep build/ beside main.mjs and test.mjs. No npm installation or account is required.

```sh
node test.mjs
node --test build/test.mjs
node build/app.mjs demo
```

The demo prints physical slots and a logical queue, then checks 729 traces at depth six.

### Try it yourself

Trace a wrap and a rejected push. Then sweep all 6,561 length-eight traces made of A, B and pop. Read contract.rt alongside the cursor update.

```sh
node build/app.mjs trace 2 A B pop C D pop
node build/app.mjs sweep 4 8
```

### Follow the code

1. **ring** in `build/Fixed storage.mjs`. Keep a head index and size instead of shifting items. Capacity stays fixed.
2. **ring** in `build/Wraparound.mjs`. Compute the next free slot using modular arithmetic. A full buffer rejects a push.
3. **check** in `build/FIFO oracle.mjs`. Compare both returned values and physical slots with a simple queue. Unused slots must be null.
4. **app** in `build/Replay.mjs`. Run a trace with two slots. After A B pop C the next read is B.
5. **test** in `build/Fault injection.mjs`. Substitute a broken pop in the test harness. Report the failing prefix including the bad pop.

### Deployment boundary

This is bounded JavaScript testing, not a formal proof. The separate Rattle contract is a reading exercise. No Rattle verifier is executed.

## Run the browser model locally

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
