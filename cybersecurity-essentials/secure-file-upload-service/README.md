# Secure File Upload Service

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=cybersecurity-essentials)

Build a private intake gate for plain-text uploads. Keep rejected files out of the review queue.

[Course](https://coders-hub.com/courses/cybersecurity-essentials) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/cybersecurity-essentials/projects/secure-file-upload-service)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/cybersecurity-essentials/secure-file-upload-service
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `cybersecurity-essentials/secure-file-upload-service`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Text | A five-byte note.txt meets the five-byte limit. Where does it go? | **Quarantine** |
| Other type | A small HTML file reaches a text-only gate. What happens? | **Rejected** |
| Byte limit | Two four-byte emoji arrive under a five-byte limit. What happens? | **Too large** |

## How it works

1. **Upload metadata** — Use only example text and a display name. Never use the filename as a storage path.
2. **Limit bytes** — Measure encoded bytes so multibyte characters count correctly.
3. **Check text** — Require the allowed suffix and reject null bytes and path separators.
4. **Quarantine** — Only queue candidates for further review. This check does not certify a file as safe.

**Try a change.** Stream to a temporary private directory with an enforced size ceiling.

<details>
<summary>Where should pending uploads live?</summary>

**Private storage under server-generated IDs** — Unreviewed content should remain inaccessible to other users.

</details>

## Companion exercise

`quarantine.py`

Run python quarantine.py in a private directory. The test stores sample text under a random name, rejects non-text data and cleans up its temporary directory. This is a quarantine stage only.

## Try one change

Compare equal-length strings of ASCII and accented characters near the byte limit. Which one uses more UTF-8 bytes?

[Read the documentation · OWASP · File upload validation](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)

## Before shipping

- [ ] Enforce limits before buffering content.
- [ ] Store quarantined objects under generated identifiers outside public paths.

## Related lessons

- [Secrets & Dependency Safety](https://coders-hub.com/courses/cybersecurity-essentials/secrets-dependency-safety)
- [Production Security Checklist & Threat Modeling](https://coders-hub.com/courses/cybersecurity-essentials/security-checklist-for-shipping)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
