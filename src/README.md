# Src

## Purpose

Contains the production implementation of Repository Time Machine: command handling, domain rules, storage, reports, and local serving as applicable.

## Contents

- `analyze.mjs` — Derives Repository Time Machine's summaries and findings from normalized local metadata.
- `cli.mjs` — Implements Repository Time Machine's command-line interface and coordinates validation, persistence, report generation, and local serving.
- `fixtures.mjs` — Provides deterministic synthetic fixtures for Repository Time Machine's demonstrations and regression tests.
- `git.mjs` — Runs bounded read-only Git commands and normalizes repository history for Repository Time Machine.
- `render.mjs` — Generates and serves Repository Time Machine's demonstration report through a deployment-friendly HTTP host.
- `report.mjs` — Builds Repository Time Machine's self-contained report artifacts and browser-side interactions from validated data.

## Responsibilities

Production behavior belongs here. Generated reports, user data, and repository documentation should remain outside this folder.

## Important Notes

- This folder is part of **Repository Time Machine** and should be kept consistent with the commands and architecture documented in the root README.
- Paths and file roles listed above reflect the current repository implementation.

