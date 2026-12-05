import { describe, it, expect } from 'vitest';
import { annotationProblems, listRegisteredTools } from '@chrischall/mcp-utils/test';
import { GYGClient } from '../../src/client.js';
import { registerTourTools } from '../../src/tools/tours.js';
import { registerTaxonomyTools } from '../../src/tools/taxonomy.js';
import { registerHealthcheckTools } from '../../src/tools/health.js';

// Every tool here is a read-only GET against an external API: clients that
// label or gate network tools on openWorldHint must see that, consistently
// with the shared gyg_healthcheck (which mcp-utils marks openWorldHint).
async function tools() {
  const client = new GYGClient();
  return listRegisteredTools([
    (s) => registerTourTools(s, client),
    (s) => registerTaxonomyTools(s, client),
    (s) => registerHealthcheckTools(s, client, () => undefined),
  ]);
}

describe('tool annotations', () => {
  it('pass the fleet annotation rules', async () => {
    expect(annotationProblems(await tools())).toEqual([]);
  });

  it('marks every data tool read-only, idempotent and open-world', async () => {
    const data = (await tools()).filter((t) => t.name !== 'gyg_healthcheck');
    expect(data).toHaveLength(9);
    for (const tool of data) {
      expect(tool.annotations, tool.name).toEqual({
        readOnlyHint: true,
        idempotentHint: true,
        openWorldHint: true,
      });
    }
  });
});
