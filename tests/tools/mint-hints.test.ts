import { describe, it, expect } from 'vitest';
import { expectMintHintContract, listRegisteredTools, mintHintReport } from '@chrischall/mcp-utils/test';
import { GYGClient } from '../../src/client.js';
import { registerTourTools } from '../../src/tools/tours.js';
import { registerTaxonomyTools } from '../../src/tools/taxonomy.js';
import { registerHealthcheckTools } from '../../src/tools/health.js';

/**
 * Context-group hints (`_meta.mint`, the mcp-host context-groups contract),
 * read off `tools/list` — what a host actually sees. The contract rules are
 * the mcp-utils /test kit's; the intent table below is this repo's decision.
 *
 * GetYourGuide is a public catalogue: nothing here is the person's own (no
 * bookings, no saved items), so nothing answers "what's new / due / on" for
 * them. Every tool is a `lookup`, none is canonical, and none names a
 * subject — the contract's valid "lookup hints only" outcome.
 */
const EXPECTED_BY_INTENT = {
  lookup: [
    'gyg_search_tours',
    'gyg_get_tour',
    'gyg_get_tour_options',
    'gyg_get_tour_availability',
    'gyg_get_tour_reviews',
    'gyg_list_categories',
    'gyg_list_category_tours',
    'gyg_get_location',
    'gyg_list_location_tours',
  ],
};

async function listed() {
  const client = new GYGClient();
  return listRegisteredTools([
    (s) => registerTourTools(s, client),
    (s) => registerTaxonomyTools(s, client),
    (s) => registerHealthcheckTools(s, client, () => undefined),
  ]);
}

describe('_meta.mint context-group hints', () => {
  it('meets the host contract, all in the travel group', async () => {
    expectMintHintContract(await listed(), { prefix: 'gyg', domain: 'travel' });
  });

  it('declares the intent table', async () => {
    const report = mintHintReport(await listed(), { prefix: 'gyg', domain: 'travel' });
    expect(report.byIntent).toEqual(EXPECTED_BY_INTENT);
    // A public catalogue answers no what's-new/due/on question about the person.
    expect(report.canonical).toEqual([]);
  });

  it('names no subject: the catalogue has no listable subjects of the person', async () => {
    for (const t of await listed()) {
      expect((t._meta?.mint as { subject?: unknown } | undefined)?.subject, t.name).toBeUndefined();
    }
  });

  it('gives every hinted tool the words people say for it', async () => {
    for (const t of await listed()) {
      if (t.name === 'gyg_healthcheck') continue;
      const aliases = (t._meta?.mint as { aliases?: string[] } | undefined)?.aliases;
      expect(aliases?.length ?? 0, t.name).toBeGreaterThan(0);
    }
  });
});
