# Verified Inventory Counter

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=anthropic-rattle-mastery)

Check that stock stays within byte bounds after every accepted adjustment and remains unchanged on rejection.

[Course](https://coders-hub.com/courses/anthropic-rattle-mastery) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/anthropic-rattle-mastery/projects/verified-inventory-counter)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/anthropic-rattle-mastery/verified-inventory-counter
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `anthropic-rattle-mastery/verified-inventory-counter`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Upper edge | Starting at five, apply +250 and then +1 under byte limits. What remains? | **255** |
| Underflow | Starting at five, try −6 then −5. What remains? | **0** |
| Reconcile | Starting at five, apply +5 then −3. What remains? | **7** |

## How it works

1. **Opening count** — Start from a valid byte-sized inventory count.
2. **Signed delta** — Compute the proposed quantity before narrowing.
3. **Validate range** — Only commit a value in the closed range zero to 255.
4. **Check invariant** — Check conservation using the sum of accepted changes.

**Try a change.** Generate all starting byte counts and test deltas around both boundaries.

<details>
<summary>Which postcondition applies to rejection?</summary>

**Stock equals its previous value** — Rejecting a request must preserve the last valid state.

</details>

## Companion exercise

`contract.rt` · `verify.mjs`

Run node verify.mjs to check every starting byte and every delta between −255 and 255. This is bounded model testing, not a machine-checked Rattle proof. Use contract.rt as an unverified specification exercise in a Rattle crate. Compare its clauses with the finite checks. See the [Rattle contract reference](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#contracts).

## Try one change

Try reaching 255 exactly, then adding one more unit. Compare rejecting the change with wrapping to zero.

[Read the documentation · MDN · Uint8Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)

## Before shipping

- [ ] Record rejected adjustments with their starting inventory.
- [ ] Reconcile the closing count against accepted changes only.

## Related lessons

- [Preconditions and postconditions at a call site](https://coders-hub.com/courses/anthropic-rattle-mastery/preconditions-postconditions-contracts)
- [Struct invariants through construction and mutation](https://coders-hub.com/courses/anthropic-rattle-mastery/struct-invariants-and-valid-states)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
