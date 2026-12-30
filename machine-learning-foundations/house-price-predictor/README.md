# House Price Predictor

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=machine-learning-foundations)

Fit a straight line to home sizes and prices in thousands. Separate the fitted trend from the prediction for a new home.

[Course](https://coders-hub.com/courses/machine-learning-foundations) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/machine-learning-foundations/projects/house-price-predictor)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/machine-learning-foundations/house-price-predictor
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `machine-learning-foundations/house-price-predictor`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Interpolation | Training prices rise from 250 to 350 between areas 100 and 150. Estimate the price at 125. | **300** |
| Beyond sample | The fit adds two per unit and predicts 350 at 150. What does it predict at 200? | **450** |
| Equal areas | All training homes have identical areas. What does the fit report? | **No variation** |

## How it works

1. **Training pairs** — Keep the query home out of the training pairs.
2. **Center values** — Compute the mean area and mean price.
3. **Fit slope** — Divide covariance by area variance. Equal areas cannot identify a slope.
4. **Estimate price** — Predict from the mean and flag sizes outside the sample.

**Try a change.** Calculate mean absolute error on a held-out neighborhood.

<details>
<summary>Which examples estimate generalization error?</summary>

**Unseen sales** — Training error is optimistic when the model adapts to the sample.

</details>

## Companion exercise

`report.mjs`

Compare the fitted estimate with the baseline for an input outside the training range. Run node report.mjs to produce a local HTML comparison of all House Price Predictor scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Hold the training points and size fixed. Raise the observed price by ten thousand and compare the residual with the fitted prediction.

[Read the documentation · scikit-learn · Linear regression](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html)

## Before shipping

- [ ] Measure error on homes excluded from fitting.
- [ ] Flag estimates outside the observed area range.

## Related lessons

- [Linear Regression & Gradient Descent Animated](https://coders-hub.com/courses/machine-learning-foundations/linear-regression-gradient-descent-animated)
- [Model Evaluation & The Confusion Matrix](https://coders-hub.com/courses/machine-learning-foundations/model-evaluation-confusion-matrix)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
