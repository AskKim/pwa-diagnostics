# `@askkim/pwa-diagnostics`

Generic offline-PWA diagnostics, storage forecast, scoped cache reset, rescue bundle, safe mode, capability matrix, and attachment photo pruner panels for React + TypeScript PWAs.

- **Version:** `0.1.0-alpha.3` (Alpha V1)
- **License:** `AGPL-3.0-or-later` (dual-licensed with `Apache-2.0`; see `NOTICE`)
- **Included modules:** `scoped-cache-reset`, `storage-forecast`, `rescue-bundle`, `read-only-safe-mode`, live diagnostics cards (`LogViewer`, `Metrics`, `Retention`, `Storage`, `PhotoPruner`), `CapabilityMatrix`, `HostTelemetryStrip`, `runtimeBrowserMatrix`, plus pure helpers `scopedCacheFilter.ts` and `storageForecast.ts` (17 source files under `src/plugin/`)

## Generalization Notes

- `scopedCacheFilter.ts` and `storageForecast.ts` are pure, React-free helpers suitable for moving directly into `@askkim/offline-pwa-engine` in a follow-up.
- `StorageForecastCard.tsx` and `DiagnosticsPhotoPrunerCard.tsx` currently take host photo/species grouping labels; swap those for generic group labels when wiring into non-livestock PWAs.

## Build & Verify

```bash
npm install
npm run verify
npm pack
```
