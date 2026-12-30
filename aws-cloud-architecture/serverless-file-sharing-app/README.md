# Serverless File-Sharing App

**Full Project** · ~75 min · [More projects from this course](https://coders-hub.com/projects?course=aws-cloud-architecture)

Build a local file-sharing handler with expiring grants, recipient checks and one-use downloads.

[Course](https://coders-hub.com/courses/aws-cloud-architecture) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/aws-cloud-architecture/projects/serverless-file-sharing-app)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/aws-cloud-architecture/serverless-file-sharing-app
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `aws-cloud-architecture/serverless-file-sharing-app`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

Install Node.js 24 and open the extracted project folder. Keep build/ beside main.mjs and test.mjs. No npm installation or account is required.

```sh
node test.mjs
node --test build/test.mjs
node build/app.mjs demo
```

The lifetime is capped at 300 seconds. The demo returns 403, 200 and 403.

### Try it yourself

Replace TOKEN with the printed grant. Sam should be denied. Ada gets a file in .practice. Retry the download or revoke an unused token with node build/app.mjs revoke TOKEN.

```sh
node build/app.mjs share Ada README.md 120
node build/app.mjs get Sam TOKEN
node build/app.mjs get Ada TOKEN
```

### Follow the code

1. **app** in `build/CLI events.mjs`. Turn a local command into an event with simulated claims. No AWS account is needed.
2. **grants** in `build/Expiry.mjs`. Use the browser policy to cap the grant lifetime. Request 600 seconds and receive 300.
3. **handler** in `build/Recipient.mjs`. Read the recipient from the simulated authorizer context. Missing claims are denied.
4. **grants** in `build/Redemption.mjs`. Delete and return the same row in one statement. Wrong recipients leave the grant intact.
5. **test** in `build/Replay tests.mjs`. Check binary round trips and advance a test clock. At the deadline the grant is unavailable.

### Deployment boundary

Use only public samples. This offline Lambda-style exercise simulates identity. Local storage and terminal history are not private. The separate AWS companion produces a presigned URL with different reuse semantics.

## Run the browser model locally

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Owner | Ada presents an active grant issued to Ada. What is the decision? | **Allowed** |
| Other user | Sam presents an active grant issued to Ada. What is the decision? | **Denied** |
| Deadline | Ada presents her grant at its exact expiry. What happens? | **Expired** |

## How it works

1. **Share request** — Load a private object record and its designated reader.
2. **Check recipient** — Compare the authenticated identity with the stored grant.
3. **Check expiry** — Reject expired grants and cap the remaining download time.
4. **Grant access** — Return a signing plan. A local decision alone cannot authorize storage access.

**Try a change.** Add a server-side revocation flag before issuing new grants.

<details>
<summary>Where does the recipient identity come from?</summary>

**An authenticated session** — A requester can change a query parameter.

</details>

## Companion exercise

`handler.py`

Use handler.py only behind an API Gateway JWT authorizer in a test account. Configure BUCKET and GRANT_TABLE, restrict the function to read the grants table and private objects, and store each grant under its id with reader, key and expires. Keep the returned URL private.

## Try one change

Keep the file and expiry fixed and change the requesting user. Compare the identity check in this lab with possession of a signed link.

[Read the documentation · Amazon S3 · Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

## Before shipping

- [ ] Verify the reader and object scope before signing.
- [ ] Test the last valid second of a short grant.

## Related lessons

- [IAM Demystified: Users, Groups, Roles & Policies](https://coders-hub.com/courses/aws-cloud-architecture/iam-demystified-users-groups-roles-policies)
- [Object Storage with S3 & CloudFront CDN](https://coders-hub.com/courses/aws-cloud-architecture/object-storage-s3-cloudfront-cdn)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
