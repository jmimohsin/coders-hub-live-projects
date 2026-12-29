# Serverless Image Processor

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=aws-cloud-architecture)

Generate a grayscale thumbnail from an object event and prevent output files from triggering a second resize.

[Course](https://coders-hub.com/courses/aws-cloud-architecture) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/aws-cloud-architecture/projects/serverless-image-processor)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/aws-cloud-architecture/serverless-image-processor
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `aws-cloud-architecture/serverless-image-processor`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Photo | A three-by-three source keeps alternate rows and columns starting at zero. What size results? | **2x2** |
| Tiny image | What happens to the dimensions of a single pixel? | **1x1** |
| Output event | A thumbnail write triggers another event under thumb/. What happens? | **Skipped** |

## How it works

1. **Object event** — Use a small rectangular matrix of grayscale pixels as the source object.
2. **Check prefix** — Accept only the incoming prefix so thumbnails never loop.
3. **Sample pixels** — Sample every second row and column with nearest-neighbor downscaling.
4. **Write preview** — Write the result under a separate prefix and retain the original name.

**Try a change.** Encode the matrix as a PGM image and add a versioned output key.

<details>
<summary>Which trigger avoids recursion?</summary>

**Only incoming objects** — A write to the output prefix must never start the same job.

</details>

## Companion exercise

`handler.py`

For an AWS Lambda adapter package Pillow and boto3 with handler.py. Configure an incoming/ S3 event and restrict read and write permissions to the corresponding prefixes. The browser uses a pixel matrix. This adapter decodes actual PNGs.

## Try one change

Feed the output key back as a new event. Trace which check prevents another thumbnail from being created.

[Read the documentation · AWS Lambda · Amazon S3 triggers](https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html)

## Before shipping

- [ ] Keep output prefixes outside the input trigger.
- [ ] Enforce decoded image limits before allocating a thumbnail.

## Related lessons

- [Object Storage with S3 & CloudFront CDN](https://coders-hub.com/courses/aws-cloud-architecture/object-storage-s3-cloudfront-cdn)
- [Serverless Computing with AWS Lambda & API Gateway](https://coders-hub.com/courses/aws-cloud-architecture/serverless-computing-aws-lambda-api-gateway)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
