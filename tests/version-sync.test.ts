// Every `// x-release-please-version` annotation in src/ must hold the
// package.json version (the release-please drift guard, shared via the
// mcp-utils /test kit).
import { describe, it, expect } from 'vitest';
import { join } from 'node:path';
import { versionSyncTest } from '@chrischall/mcp-utils/test';

const ROOT = join(import.meta.dirname, '..');

describe('version sync', () => {
  it('every `x-release-please-version` annotation matches package.json', () => {
    expect(versionSyncTest({ srcDir: join(ROOT, 'src'), pkgPath: join(ROOT, 'package.json') })).toEqual([]);
  });
});
