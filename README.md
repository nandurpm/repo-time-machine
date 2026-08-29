# Repository Time Machine

**Repository Time Machine** is a portable, local-first visual Git history explorer. It analyzes an explicitly selected local Git working tree and creates a local HTML/JSON report containing commit metadata and diff statistics. It does **not** change the selected repository.

> **Read-only boundary:** The tool runs Git read operations only. It never checks out, resets, fetches, commits, tags, branches, merges, stashes, or otherwise changes the working tree. Commit messages, author names/emails, branch names, tags, and file paths can still be sensitive metadata; review reports before sharing.

## Included analysis

| Area | Read-only output |
|---|---|
| Timeline and commits | Zoomable timeline markers, commit search, date range, author filter, branch filter, subject, hash, date, author, and additions/deletions. |
| Branches and tags | Local branch heads, tags, and per-branch commit membership used by the report filter. |
| Changed files and evolution | Per-commit `--numstat` metadata plus a file evolution index with observed commit count and last modification. |
| Contributors and activity | Author commit/change totals, daily activity aggregation, and high-activity-day hints. |
| Milestones and inactive files | Tags and release/milestone/version-like commit messages, plus old file-history hints. These are review signals only. |
| Blame-style metadata | Local CLI command returns only line count and author counts; it intentionally does not export source-line contents. |
| Snapshots | Versioned summary of repository metadata and diff statistics for user-controlled archival. |

## Local Linux and Windows use

Install **Node.js 22+**, pnpm, and Git. The report server binds only to `127.0.0.1`; the serving port is configurable.

| Task | Linux / macOS shell | Windows PowerShell or Command Prompt |
|---|---|---|
| Analyze a local repository | `./run-local.sh analyze /path/to/repo --out reports/analyze` | `run-local.cmd analyze C:\path\to\repo --out reports\analyze` |
| Save metadata snapshot | `./run-local.sh analyze /path/to/repo --snapshot snapshots/history.json --out reports/analyze` | `run-local.cmd analyze C:\path\to\repo --snapshot snapshots\history.json --out reports\analyze` |
| Inspect blame metadata | `./run-local.sh blame /path/to/repo README.md` | `run-local.cmd blame C:\path\to\repo README.md` |
| Generate synthetic demo | `./run-local.sh demo --out reports/demo` | `run-local.cmd demo --out reports\demo` |
| Serve local report | `./run-local.sh serve reports/analyze --port=4084` | `run-local.cmd serve reports\analyze --port=4084` |

The demo creates a temporary **synthetic Git repository** beneath `reports/synthetic-repository` with an initial commit, application revision, feature branch, and tag. It does not scan a personal repository. Generated local report files are `repo-time-machine.html` and `repo-time-machine.json`. There is no hosted site URL for this repository.

## Interpretation limits

Git history and diff statistics do not establish ownership, intent, code quality, security posture, or whether a file may be deleted. Inactive/orphaned-file hints are based only on observed commit timestamps. The report contains no source-file contents, but associated Git metadata may remain sensitive.

## Validation

```bash
pnpm install
pnpm test
pnpm check
pnpm demo
```

The automated suite uses temporary fixture repositories and covers log parsing, malformed repository rejection, aggregation, tags/branches/authors, timeline/report generation, snapshot creation, and metadata-only blame summaries.

## License

MIT.

## Live Render Demo

A responsive, synthetic/demo report is available at [https://repo-time-machine.onrender.com](https://repo-time-machine.onrender.com). The hosted view is read-only and preserves the repository's documented local-first boundaries.

<!-- render-live-url:https://repo-time-machine.onrender.com -->

<!-- clear-use-guide -->
## Clear use guide

### Install

Use Node.js 22 or newer, clone this repository, and install its dependencies:

```bash
git clone https://github.com/nandurpm/repo-time-machine.git
cd repo-time-machine
pnpm install
```

### Open it locally

Start the local web/report server:

```bash
pnpm start
```

Then open the URL printed by the terminal. The production report hosts use http://localhost:4080 unless a different PORT value is set. To choose another port, use PORT=5050 pnpm start on Linux/macOS or set PORT=5050 && pnpm start in Windows Command Prompt.


### Use the hosted version

**Live URL:** [https://repo-time-machine.onrender.com](https://repo-time-machine.onrender.com)

The hosted version is a browser-friendly report or application view. It runs on Render’s free tier, so the first request after inactivity can take longer while the instance starts.

### Windows and Linux

The same Node.js commands work in Windows PowerShell, Windows Command Prompt, and a Linux terminal. Use the platform-specific port command above only when you need a non-default local port.

### Important scope

This project follows its existing local-first and read-only boundaries. Demo/report content is generated or supplied through the documented local workflow; a hosted page does not provide hidden access to your device, private files, hardware, accounts, or network.

## Project structure

| Path | Responsibility |
|---|---|
| [`notes/`](notes/README.md) | Contains design verification notes and screenshots that support maintainers but are not loaded by the application at runtime. |
| [`src/`](src/README.md) | Contains the production implementation of Repository Time Machine: command handling, domain rules, storage, reports, and local serving as applicable. |
| [`tests/`](tests/README.md) | Contains automated regression tests for Repository Time Machine's public behavior and important safety constraints. |

Important root files include `package.json` for supported commands, `run-local.sh` and `run-local.cmd` where present for platform launchers, and this README as the primary developer entry point.

## Documentation map

- [`notes/README.md`](notes/README.md) — Contains design verification notes and screenshots that support maintainers but are not loaded by the application at runtime.
- [`src/README.md`](src/README.md) — Contains the production implementation of Repository Time Machine: command handling, domain rules, storage, reports, and local serving as applicable.
- [`tests/README.md`](tests/README.md) — Contains automated regression tests for Repository Time Machine's public behavior and important safety constraints.

