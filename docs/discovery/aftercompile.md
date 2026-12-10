# The Workbench — Aftercompile discovery
Source: [repo](https://github.com/DataSage-Parth/Aftercompile) at `10f9b458`; [README](https://github.com/DataSage-Parth/Aftercompile/blob/main/README.md), [source.py](https://github.com/DataSage-Parth/Aftercompile/blob/main/src/aftercompile/source.py), [tests](https://github.com/DataSage-Parth/Aftercompile/tree/main/tests), [workflow](https://github.com/DataSage-Parth/Aftercompile/blob/main/.github/workflows/test.yml).

## Purpose / real stack
Offline, local-first audit CLI for application sources and ZIP archives. Python >=3.10; setuptools package with CLI entry `aftercompile.cli:main`; ReportLab for PDF report; pytest for development. No hosted scanning server.

## Architecture / entry points / data models / routes
`src/aftercompile/__main__.py` invokes the CLI. `cli.py` orchestrates `source.load`, `engine.scan` and reporting/output modules. `source.Snapshot` holds a mapping of file names to decoded text, names, skipped count and sizes. `engine.py` and modules `security`, `quality`, `performance`, `accessibility`, `routes`, `contracts`, `cost`, `vibe` and others implement rule families. Finding records carry severity, confidence, location, evidence and remediation. Separate modules handle architecture, regression, benchmark, release gate, HTML/PDF/JSON outputs. No HTTP routes; its public interface is a CLI.

## Could the core run in the browser?
**Potentially, with limited scope; unverified.** AST/text analysis over a supplied Snapshot is portable to a Pyodide Web Worker in principle. Directory traversal, ZIP handling, system browser opening, filesystem output and ReportLab PDF are not automatically portable. Phase 5 must build/test a pinned wheel and an offline fixture; otherwise prefer a *Recorded session* from actually executing the CLI, with clear command/version/hash, not simulated live output.

## Engineering decisions visible in source
1. Bounded ingestion: 512 KiB per source file, 32 MiB cumulative text, 5,000 entries; ZIP size capped at 64 MiB.
2. Rejects unsafe paths, symlinks and encrypted ZIP entries; skips dependency/build directories.
3. Scans text without executing the audited project; privacy and reproducibility over remote infrastructure.
4. Separates rule confidence/evidence from severity; output should never claim runtime proof.
5. Has regression/benchmark/release checks distinct from a one-shot scan.

## Evidence of bugs / changes
Existing discovery linked [73260f64](https://github.com/DataSage-Parth/Aftercompile/commit/73260f645fcfd7c054ac3bd32ee8117f66510a97) for a zero-finding fixture/prompt escaping correction and [1fb0c098](https://github.com/DataSage-Parth/Aftercompile/commit/1fb0c098c1d8f85bae64b65dfb3bf613d73fc2aa) for clipboard and regression coverage. These are **commit-record observations, not a verified production incident**. [FILL: specific failing test with reproduced before/after outputs].

## Tests
Substantial `tests/test_*.py` suite (source ingestion, AST security, routes, reports, benchmarks, regression, etc.) and GitHub test workflow. Tests were **not executed** during this discovery. README documents 194 catalogue IDs, which are rule identifiers, not proof of 194 individually reproduced detections. [FILL: independently verified current exact rule count/run results].

## Unsafe to expose
Do not upload end-user source, secrets, .env content, arbitrary scan paths or local full reports. Use self-contained safe public fixtures and clear caveats that static audits are not security certifications.

## Open [FILL] items
- [FILL: pinned Pyodide compatibility experiment, transfer size, memory and latency]
- [FILL: recorded CLI stdout and report hash on a known public fixture]
- [FILL: verified current pytest results and rule-ID count]
- [FILL: downloads/usage benchmarks with source/date]
- [FILL: author-confirmed rationale for major trade-offs]
