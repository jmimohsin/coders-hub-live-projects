"""Run standalone suites from their own folders, including the full builds."""

from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]


def suites(pattern, minimum):
    paths = sorted(ROOT.glob(pattern))
    if len(paths) < minimum:
        sys.exit(f"Expected at least {minimum} suites matching {pattern}, got {len(paths)}")
    return paths


def main():
    failures = []
    total = 0

    def check(folder, *command):
        nonlocal total
        total += 1
        name = str(folder.relative_to(ROOT))
        print(f"\n[{total}] {name} - {' '.join(command)}", flush=True)
        try:
            subprocess.run(command, cwd=folder, check=True, timeout=120)
        except (subprocess.CalledProcessError, subprocess.TimeoutExpired) as error:
            failures.append(f"{name} ({command[-1]})")
            print(error, file=sys.stderr, flush=True)

    for test in suites("*/*/test.mjs", 45):
        check(test.parent, "node", "test.mjs")
    for test in suites("*/*/build/test.mjs", 14):
        check(test.parent.parent, "node", "--test", "build/test.mjs")
    for test in suites("python-mastery/*/test_main.py", 3):
        check(test.parent, sys.executable, "-m", "unittest", "-v", "test_main")

    orders = ROOT / "java-spring-boot-enterprise/order-management-backend"
    with TemporaryDirectory() as out:
        sources = sorted(str(f.relative_to(orders)) for f in (orders / "build").glob("*.java"))
        subprocess.run(["javac", "--release", "17", "-d", out, *sources],
                       cwd=orders, check=True, timeout=60)
        check(orders, "java", "-cp", out, "Test")

    print(f"\n{total - len(failures)}/{total} project suites passed")
    if failures:
        sys.exit("Failed projects: " + ", ".join(failures))

    reports = suites("*/*/report.mjs", 15)
    with TemporaryDirectory() as out:
        for index, report in enumerate(reports):
            target = Path(out) / f"{index}.html"
            subprocess.run(["node", report.name, "--out", str(target)],
                           cwd=report.parent, check=True, timeout=30)
            html = target.read_text(encoding="utf-8")
            if not html.count("<article>") or html.count("<article>") != html.count("<dl>"):
                sys.exit(f"Missing report summaries in {report}")
            if any(value in html for value in (">undefined<", ">NaN<", "[object Object]")):
                sys.exit(f"Invalid field in {report}")
    print(f"{len(reports)} HTML reports generated and checked")


if __name__ == "__main__":
    main()
