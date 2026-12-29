# Automated CI/CD Pipeline

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=docker-kubernetes-modern-devops)

Build a delivery pipeline that tests one immutable artifact before promoting it through a release gate.

[Course](https://coders-hub.com/courses/docker-kubernetes-modern-devops) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/docker-kubernetes-modern-devops/projects/automated-ci-cd-pipeline)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/docker-kubernetes-modern-devops/automated-ci-cd-pipeline
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `docker-kubernetes-modern-devops/automated-ci-cd-pipeline`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Ready | Build v7 passed tests and was approved as v7. What happens? | **Promote** |
| Old tests | Build v7 carries a test result from v6. What happens? | **Blocked** |
| New build | Build v7 passed tests but only v6 has approval. What is next? | **Await approval** |

## How it works

1. **Build ID** — Read the artifact identity and test result from one build.
2. **Run tests** — Stop when tests fail or belong to a different build.
3. **Review release** — Require approval for exactly the tested artifact.
4. **Promote build** — Record the promoted ID for later rollback.

**Try a change.** Create a workflow that uploads test logs even when a check fails.

<details>
<summary>Which artifact should production receive?</summary>

**The approved build digest** — Rebuilding after the test can change the deployed bits.

</details>

## Companion exercise

`pipeline.yml`

Copy pipeline.yml into .github/workflows in a standalone repository with the two scripts at its root. Run manually to test and package the checked revision. Production promotion stays disabled.

## Try one change

Start with Ready and turn off Tests passed. Restore it, then change only the tested build ID. Why do both runs block promotion?

[Read the documentation · GitHub Actions · Deployment environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)

## Before shipping

- [ ] Bind tests and approvals to the same artifact digest.
- [ ] Rehearse a rollback with a previously approved build.

## Related lessons

- [How Docker Builds and Caches Image Layers](https://coders-hub.com/courses/docker-kubernetes-modern-devops/dockerfile-anatomy-layer-caching)
- [CI/CD with GitHub Actions & Container Registries](https://coders-hub.com/courses/docker-kubernetes-modern-devops/cicd-github-actions-container-registries)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
