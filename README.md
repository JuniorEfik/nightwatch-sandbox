# nightwatch-sandbox

Throwaway target repository used by **Nightwatch** for autonomous night-shift qualification runs.

It contains two small, intentionally buggy ES modules and a zero-dependency `node --test` test suite:

- `src/total.js` — `orderTotal` rounds each line before summing, so fractional cents do not round once.
- `src/format.js` — `formatCents` divides by 1000 instead of 100.

`npm test` fails on `main` until both bugs are fixed. Nightwatch's Sentinel detects the failing CI
workflow, Investigator analyzes the job logs, Engineer delegates a fix to Sonar Tirion in an isolated
worktree, Inspector verifies the change with tests and the SonarQube Cloud quality gate, and a draft
pull request is opened for human review.
