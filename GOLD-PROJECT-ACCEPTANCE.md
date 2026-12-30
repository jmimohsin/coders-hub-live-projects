# Gold Project Acceptance Checklist

Use this checklist for a new practice project or a change to shared project code. Record the site revision, source revision, course and project slugs, browser versions, reviewer and date. Mark each applicable item pass, fail or unverified with evidence. Explain any item that does not apply. An unrun check stays unverified.

## 1. Learner journey

- [ ] Open the directory, course page and direct project URL. Title, format, difficulty, estimated time, runtime and summary agree. Learners can tell what runs in the browser and what requires a local build.
- [ ] The first example asks a concrete question. Follow a successful path, a rejected input and a boundary value. Explain the observed output from the underlying rule. Check units, empty states and partial results.
- [ ] Change a control, switch samples during an active run, reset the second sample and restore edited JSON. No stale output, lost scenario or inaccessible validation message. PDF users can remove a file and search with Enter.
- [ ] Complete one step and refresh. Check that the selected step and completed items persist. Finish the project, navigate back, check another tab, then clear only this project. Keyboard focus returns to the heading. Chapter and certificate progress stay intact.
- [ ] A wrong repair explains what to inspect. An equivalent correct answer passes. Test a partial repair, syntax error and a superficially similar wrong answer. Each quiz has three distinct options and an explanation. The recap names a skill and a specific outcome.

## 2. Download and runtime

- [ ] Test a clean copy of the GitHub subfolder using only its README. Check setup, runtime, example, companion, offline mode, tests and expected output. File names in prose stay plain. Keep the folder, course and tool links clickable.
- [ ] Run the root examples and any separate full build tests. Check at least one boundary, failure and recovery relevant to this project. Count behaviors, including looped fixtures. Record the case a new test would catch.
- [ ] Check the exact source, test, build and lesson files against the downloadable repository. Keep private keys, real credentials, environment files, local databases and artifacts out of both repositories. Confirm any third-party permissions separately.
- [ ] Check that scripts protect existing files, handle invalid input and explain setup failures. Check local servers with an alternate port and graceful shutdown when relevant. Live bot calls, model requests and external deployments are separate opt-in checks.

## 3. Trace and interaction

- [ ] With a sample and a custom input, match each checkpoint to the algorithm. Confirm labels, units, thresholds, order and final outcome. Distinguish a summary from an intermediate state. A rejected action must never look successful.
- [ ] Exercise previous, next, restart and any project-specific controls. Pause automatic playback, scroll off screen, return and resume. Changing the run must clear stale playback. With reduced motion, use manual steps and verify zero automatic movement.
- [ ] Use keyboard alone, visible focus, meaningful control names and concise announcements. Verify hint and solution independently. Confirm that long text and code wrap or scroll within their panels.

## 4. Discovery and maintainability

- [ ] Verify search, sort, filters, empty results, shared URL and Back/Forward. Visit related tools, chapters and sibling projects. Only registered Gold chapters carry the badge.
- [ ] Confirm one canonical URL, useful page title, breadcrumbs and valid structured data. Check direct route loads, missing projects, loading and recovery. Inspect the network for unrelated source downloads.
- [ ] Use shared semantic colors, motion preferences, local progress keys and small domain modules. Check that the source viewer opens a valid file, all tabs work and copy feedback clears.

## 5. Release evidence

Run website, browser and course checks from the Coders Hub site repository. Run the downloadable project checks from the individual folders in [Coders Hub Live Projects](https://github.com/jmimohsin/coders-hub-live-projects).

- [ ] Run the production build with `npm run build`. Run `npx vitest run src/lib/courses --maxWorkers=2` with the build available. Record failed or skipped checks and review diagnostics on touched files.
- [ ] In each download folder run the documented setup first. Run `node test.mjs` and, where present, `node --test build/test.mjs` with Node.js 24. For Java run `javac --release 17 -d out build/*.java` and `java -cp out Test`. For each Python project run `python -m unittest test_main` in its prepared environment with a Playwright browser installed where required.
- [ ] Start a local production preview. Run `node scripts/verify-projects.cjs` for shared changes or append a project slug for one build. Set `PROJECT_PREVIEW` to the local origin (default http://127.0.0.1:4173). Install the optional driver with `npm install --no-save --package-lock=false --legacy-peer-deps playwright-core` or set `PLAYWRIGHT_CORE` pointing to its installed directory. Set `CHROME_PATH` for a system Chromium executable. Set `PROJECT_SCREENSHOTS` to a scratch directory outside the repo to collect review images.
- [ ] Review light and dark at 375 and 1280 CSS pixels. Inspect screenshots for clipped labels, contrast, tap targets and layout. The smoke script also requests server-rendered project URLs directly before checking client navigation. It pairs reduced motion with dark mode. Also spot-check normal motion in dark and reduced motion in light. Record console errors and horizontal overflow.
- [ ] After an authorized release, verify the two remote revisions, source links and one fresh folder download. A local check cannot establish remote deployment.

## Review decision

Block release on a reproducible wrong result, unsafe default, data loss, inaccessible required action or broken build, download or navigation. Include the exact input, expected and actual behavior, affected revision and a regression test where practical. Track optional teaching ideas and visual preferences separately. Reopen a passed item when new evidence changes the result.
