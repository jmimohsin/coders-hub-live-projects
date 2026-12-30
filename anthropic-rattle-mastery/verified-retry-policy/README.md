# Verified Retry Policy

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=anthropic-rattle-mastery)

Check a capped retry policy across every 8-bit delay and exhibit a counterexample for premature narrowing.

[Course](https://coders-hub.com/courses/anthropic-rattle-mastery) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/anthropic-rattle-mastery/projects/verified-retry-policy)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/anthropic-rattle-mastery/verified-retry-policy
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `anthropic-rattle-mastery/verified-retry-policy`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Wide | Every byte is widened before doubling under a cap of 500. What does enumeration report? | **Pass** |
| Byte wrap | At what input does doubling first wrap in eight bits under a cap of 500? | **128** |
| Zero ceiling | The ceiling is zero. Can the contract observe a difference after clamping? | **Pass** |

## How it works

1. **Byte domain** — Enumerate all 256 byte values including zero.
2. **Double delay** — Compare widening before multiplication with wrapping at eight bits.
3. **Apply ceiling** — Clamp the mathematical delay to the configured ceiling.
4. **Check contract** — Count violations and keep the smallest failing input as a witness.

**Try a change.** Enumerate every cap from zero through 510 and save the first witness per cap.

<details>
<summary>What does this enumeration establish?</summary>

**All byte inputs at the chosen cap** — The tested domain is finite and explicitly bounded.

</details>

## Companion exercise

`contract.rt` · `verify.mjs`

Run node verify.mjs to check every byte delay against each cap from 0 to 510. This is bounded model testing, not a machine-checked Rattle proof. Use contract.rt as an unverified specification exercise in a Rattle crate. Compare its clauses with the finite checks. See the [Rattle contract reference](https://github.com/anthropics/rattle/blob/main/rattle/docs/REFERENCE.md#contracts).

## Try one change

Compare delays of 127 and 128 under a cap of 500. Which doubled result first needs more than eight bits?

[Read the documentation · MDN · Math.min](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min)

## Before shipping

- [ ] Record a minimal counterexample for each broken policy.
- [ ] Repeat the wide calculation across every cap with the companion checker.

## Related lessons

- [Preconditions and postconditions at a call site](https://coders-hub.com/courses/anthropic-rattle-mastery/preconditions-postconditions-contracts)
- [Arithmetic proofs and overflow safety](https://coders-hub.com/courses/anthropic-rattle-mastery/arithmetic-proofs-and-overflow-safety)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
