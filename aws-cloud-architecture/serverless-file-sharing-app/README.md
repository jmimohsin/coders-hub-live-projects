# Serverless File-Sharing App

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=aws-cloud-architecture)

Model a private file-sharing endpoint that issues short-lived download grants only to the intended recipient.

[Course](https://coders-hub.com/courses/aws-cloud-architecture) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/aws-cloud-architecture/projects/serverless-file-sharing-app)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/aws-cloud-architecture/serverless-file-sharing-app
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `aws-cloud-architecture/serverless-file-sharing-app`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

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
