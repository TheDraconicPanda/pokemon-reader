# Pre-v1 maintenance and acceptance record

This document tracks the repository maintenance pass before the first 1.0 release. The intent is to improve confidence and observability without rewriting stable save formats or changing established user workflows.

## Implemented in this maintenance branch

- Split the Reader regression suite into its own GitHub Actions workflow instead of coupling it to Atlas data validation.
- Keep Atlas coverage/integrity validation focused on Atlas generation and browser/data checks.
- Expand Emulator cartridge-save handoff tests to cover typed-array views, unsupported browser APIs, and failure when neither current nor previous snapshots pass checksum verification.
- Add a repeatable save-decoding benchmark for SoulSilver, Platinum, and LeafGreen fixtures.
- Publish benchmark output as a CI artifact. Timings are diagnostic and deliberately have no hard pass/fail threshold because GitHub-hosted runner performance varies.

## Validation boundaries

- The committed Platinum save fixtures are explicitly synthetic; their provenance file records that no real player saves are included.
- SoulSilver and LeafGreen benchmark inputs are synthetic fixtures.
- These tests establish deterministic parser and integration behavior, not full real-cartridge or in-game acceptance.
- iPhone Safari lifecycle, touch, storage quota, long-background, and memory/battery behavior still require observation during normal device use.
- Performance optimization should be based on the benchmark output and real-device observations. No speculative parser or rendering rewrite is included in this pass.

## Pre-v1 release gates

1. All required GitHub Actions checks pass on the final release candidate.
2. No unresolved regression or data-integrity issue remains in Reader, Planner, Atlas, Pokédex, Trade, or Safari.
3. Emulator-to-Reader and Emulator-to-Planner handoffs are verified on supported SoulSilver and Platinum saves.
4. Import, profile restore, edit/export, and reload round trips are checked with representative saves.
5. The iPhone usage pass reports no blocking navigation, layout, persistence, or lifecycle regressions.
6. Benchmark artifacts are reviewed for unexpected regressions; thresholds are added only after a stable baseline exists.
7. Version labels, package metadata, documentation, and release notes are updated together for v1.0.0.

## Deferred intentionally

- Replacing vanilla JavaScript with a framework or bundler.
- Splitting the Reader entry point solely to reduce source-file size without measured startup benefit.
- Enforcing fixed millisecond performance budgets before collecting stable runner and device baselines.
- Treating synthetic fixtures as substitutes for real-game acceptance.
