# Aftercompile discovery
Snapshot: DataSage-Parth/Aftercompile main, 10f9b458. Sources: README, pyproject.toml, cli.py, source.py, engine.py, browser.py, tests workflow and recent commits.
## Purpose
Local-first evidence-based audit toolkit for application developers; scans folders and ZIPs without executing target code.
## Stack
Python >=3.10, setuptools, ReportLab >=4.4,<5; pytest >=8,<10 (dev). CLI entry aftercompile.cli:main, also __main__.py.
## Architecture
CLI imports source.load -> engine.scan -> report.generate; outputs/default_output and browser/open_report handle local results. source.Snapshot contains files, names, skipped, sizes. Engine uses AST, regex, HTML parsing and rule-specific modules; Finding includes rule ID, path, line, severity, confidence, explanation, remediation, evidence kind. Additional CLI modules cover architecture, requirements, cost, regression, benchmark and release gate. No server required.
## Browser feasibility
Snapshot-based scanning is a candidate for Pyodide, not verified. Full CLI uses filesystem traversal, ZIP reading, local output and desktop browser opening. ReportLab compatibility must be tested. Prefer actual captured CLI session if browser execution fails; no hand-authored output.
## Observed engineering choices
- Bounded source ingestion: 512 KiB/file, 32 MiB total, 5000 entries; skips dependency/build directories.
- Directory walk does not follow links; ZIP ingestion uses safe-name checks.
- Finding evidence/confidence separated from severity; static analysis cannot prove runtime correctness.
- Regression fingerprints and benchmark/release-gate modules separate comparison from scanning.
- Offline report generation trades server cost for local compute.
Rationales beyond observed behavior: [FILL: author decision rationale].
## Failure evidence
73260f64 corrected zero-finding fixture and escaped prompt location markup; 1fb0c098 added offline clipboard control and regression tests. Commit messages inspected, not full diffs; do not infer production incidents.
## Tests
CI pytest on Python 3.10/3.12/3.13; wheel build/twine check, installed CLI version, benchmark, demo scan, self-audit asserts 194 catalogue IDs. Tests not executed here.
## Exposure risks
Never publish raw scanned secrets or user source; use sanitized fixtures. [FILL: verified download counts and benchmark measurements].