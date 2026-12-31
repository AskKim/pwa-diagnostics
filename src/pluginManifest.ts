/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the generic PWA Diagnostics & Recovery Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pwa-diagnostics`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pwa-diagnostics',
  version: '0.1.0-alpha.5',
  moduleId: 'pwa-diagnostics',
  kind: 'panel',
  title: 'PWA Diagnostics, Storage & Recovery Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
    '@app/PlatformBridgeContext',
    '@app/moduleHiderIds',
    '@app/ports/deviceCapabilityDetector',
    '@app/ports/pwaUpdateManager',
    '@app/ports/rescueBundle',
    '@app/ports/storageProbes',
    '@app/ports/storageProtection',
    '@domain/developmentGuardrails',
    '@domain/deviceCapability',
    '@domain/imageOptimizationSpec',
    '@domain/models',
    '@domain/rescueBundleManifest',
    '@domain/routePaths',
    '@domain/upgradeGate',
    'development/developmentClasses',
    'development/developmentTypes',
    'diagnostics/useDiagnosticsBindings',
    'settings-sync/settingsClasses',
  ]),
  sourceFileCount: 17,
  sourceFiles: Object.freeze([
    'src/components/diagnostics/ScopedCacheResetPanel.tsx',
    'src/components/diagnostics/ScopedCacheResetPanelPluginProps.ts',
    'src/components/settings-sync/StorageForecastCard.tsx',
    'src/components/settings-sync/StorageForecastCardPluginProps.ts',
    'src/components/development/RescueBundlePanel.tsx',
    'src/components/development/RescueBundlePanelPluginProps.ts',
    'src/components/development/ReadOnlySafeModePanel.tsx',
    'src/components/diagnostics/DiagnosticsLogViewer.tsx',
    'src/components/diagnostics/DiagnosticsMetricsCard.tsx',
    'src/components/diagnostics/DiagnosticsRetentionCard.tsx',
    'src/components/diagnostics/DiagnosticsStorageCard.tsx',
    'src/components/diagnostics/DiagnosticsPhotoPrunerCard.tsx',
    'src/components/development/CapabilityMatrix.tsx',
    'src/components/development/HostTelemetryStrip.tsx',
    'src/components/development/runtimeBrowserMatrix.ts',
    'src/domain/scopedCacheFilter.ts',
    'src/domain/storageForecast.ts',
  ]),
});
