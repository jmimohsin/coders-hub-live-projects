# Autocomplete Search Engine

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=dsa-coding-interview-prep)

Build a prefix trie for autocomplete and rank matching words by frequency.

[Course](https://coders-hub.com/courses/dsa-coding-interview-prep) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/dsa-coding-interview-prep/projects/autocomplete-search-engine)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/dsa-coding-interview-prep/autocomplete-search-engine
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `dsa-coding-interview-prep/autocomplete-search-engine`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Ca | Cat has eight searches and cart has five. Which leads for Ca? | **cat** |
| CAR | Only cart begins with CAR after case folding. What appears? | **cart** |
| z | No term starts with z. What is displayed? | **No match** |

## How it works

1. **Search terms** — Normalize case and keep each term’s observed count.
2. **Build trie** — Create a child node for each character and index matching terms along the path.
3. **Walk prefix** — Stop immediately if any character is missing.
4. **Rank matches** — Sort only the matching bucket and use alphabetical order for ties.

**Try a change.** Cache only the top three candidates at each node.

<details>
<summary>What costs extra memory in this trie?</summary>

**Storing matches at each prefix** — Caching matches speeds lookups by duplicating references along paths.

</details>

## Companion exercise

`report.mjs`

Compare two suggestions with the same prefix and explain their ranking. Run node report.mjs to produce a local HTML comparison of all Autocomplete Search Engine scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Change the case of the prefix and give two matching words the same frequency. How does the tie break?

[Read the documentation · MDN · Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)

## Before shipping

- [ ] Test equal frequencies with the intended locale.
- [ ] Cap suggestions and measure latency with realistic prefixes.

## Related lessons

- [Hash Maps & Sets: O(1) Lookups & Collisions](https://coders-hub.com/courses/dsa-coding-interview-prep/hash-maps-sets-o1-lookups-collisions)
- [Trees & Binary Search Trees (BST)](https://coders-hub.com/courses/dsa-coding-interview-prep/trees-binary-search-trees-bst)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
