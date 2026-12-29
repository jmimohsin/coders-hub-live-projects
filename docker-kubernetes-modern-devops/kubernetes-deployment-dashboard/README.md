# Kubernetes Deployment Dashboard

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=docker-kubernetes-modern-devops)

Summarize Kubernetes deployment snapshots and distinguish old ready replicas from a completed rollout.

[Course](https://coders-hub.com/courses/docker-kubernetes-modern-devops) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/docker-kubernetes-modern-devops/projects/kubernetes-deployment-dashboard)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/docker-kubernetes-modern-devops/kubernetes-deployment-dashboard
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `docker-kubernetes-modern-devops/kubernetes-deployment-dashboard`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Ready | All three desired replicas are updated and available in the observed generation. What is the rollout status? | **Complete** |
| Old pods | Three replicas are available but only one has the new image. What is the status? | **Rolling** |
| New spec | The controller has yet to observe the latest spec. What is the status? | **Pending** |

## How it works

1. **Deployment** — Read desired replicas and the controller’s status snapshot.
2. **Check freshness** — Treat an unobserved generation as pending.
3. **Replica counts** — Check updated, available and total replicas against the desired count.
4. **Rollout status** — Show remaining work and avoid reporting an old generation as healthy.

**Try a change.** Render several deployments from a saved kubectl JSON export.

<details>
<summary>Why inspect observedGeneration?</summary>

**To detect stale status** — The controller may still be reporting an earlier spec.

</details>

## Companion exercise

`dashboard.mjs`

Run node dashboard.mjs with the example fixtures or pass a saved DeploymentList file as the first argument. Only use sanitized local exports.

## Try one change

Keep all replicas available but move the observed generation one step behind the requested generation. Is this rollout complete?

[Read the documentation · Kubernetes · Deployment status](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

## Before shipping

- [ ] Wait for the controller to observe the requested revision.
- [ ] Watch unavailable replicas and rehearse rollback.

## Related lessons

- [Kubernetes Architecture: Control Plane vs. Worker Nodes](https://coders-hub.com/courses/docker-kubernetes-modern-devops/kubernetes-architecture-control-plane-nodes)
- [Pods, ReplicaSets & Zero-Downtime Rolling Updates](https://coders-hub.com/courses/docker-kubernetes-modern-devops/pods-replicasets-rolling-updates)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
