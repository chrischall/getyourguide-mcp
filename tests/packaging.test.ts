// Publish-time invariants that otherwise only fail once a tag exists:
// package.json / plugin.json / .mcp.json / server.json / manifest.json shape
// (mcp-utils checkPackaging), the manifest's tool roster against what the
// server actually serves, and release-please covering every version file.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  checkManifestRoster,
  checkPackaging,
  checkReleaseFiles,
  listRegisteredTools,
} from '@chrischall/mcp-utils/test';
import { GYGClient } from '../src/client.js';
import { registerTourTools } from '../src/tools/tours.js';
import { registerTaxonomyTools } from '../src/tools/taxonomy.js';
import { registerHealthcheckTools } from '../src/tools/health.js';

const ROOT = join(import.meta.dirname, '..');

describe('packaging', () => {
  it('package, plugin, .mcp.json, server.json and manifest.json pass the fleet checks', () => {
    expect(checkPackaging({ root: ROOT })).toEqual([]);
  });

  it('manifest.json and the README name exactly the served tools', async () => {
    const client = new GYGClient();
    const registered = await listRegisteredTools([
      (s) => registerTourTools(s, client),
      (s) => registerTaxonomyTools(s, client),
      (s) => registerHealthcheckTools(s, client, () => undefined),
    ]);
    expect(checkManifestRoster({ root: ROOT, registered, readme: true, prefix: 'gyg' })).toEqual([]);
  });

  it('release-please bumps every version-bearing file', () => {
    expect(checkReleaseFiles({ root: ROOT, versionFiles: ['src/version.ts'] })).toEqual([]);
  });

  // getyourguide-mcp@1.0.0 reached npm without dist/ (issue #11): a manual
  // `npm publish` from an unbuilt checkout had no guard. prepublishOnly is it.
  it('prepublishOnly builds so a manual publish cannot ship without dist/', () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')) as {
      scripts?: Record<string, string>;
    };
    expect(pkg.scripts?.prepublishOnly).toBe('npm run build');
  });
});
