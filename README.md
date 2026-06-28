# bench-app-cc

Benchmark target A: SDS dependency installed with an explicit Code Connect hint.

- Local SDS dependency: `sds: file:../sds`
- SDS source aliases are configured in `vite.config.ts` and `tsconfig.json`
- Code Connect/Figma metadata is intentionally present in `figma.config.json`

Use this target when measuring Codex with direct Code Connect context available.
