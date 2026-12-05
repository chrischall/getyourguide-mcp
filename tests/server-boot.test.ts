// The npm bin (dist/index.js) and the self-contained .mcpb bundle
// (dist/bundle.js, booted with no node_modules) both answer tools/list with
// no GYG_API_KEY set — the deferred-config-error contract.
import { join } from 'node:path';
import { defineServerBootSuite } from '@chrischall/mcp-utils/test';

defineServerBootSuite({
  root: join(import.meta.dirname, '..'),
  minTools: 10,
  mustInclude: ['gyg_search_tours', 'gyg_healthcheck'],
  blankEnv: ['GYG_API_KEY'],
});
