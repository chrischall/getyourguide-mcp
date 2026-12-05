/**
 * Context-group hints, published on each tool as `_meta.mint` (the mcp-host
 * context-groups contract, held by `@chrischall/mcp-utils/mint`). Inert data:
 * a host that does not read them sees an extra `_meta` key and nothing else.
 *
 * Every tool here is in the `travel` group, and every one is a `lookup`.
 * GetYourGuide's Partner API is a public catalogue — tours, categories,
 * locations, reviews — with nothing that is the person's own (no bookings,
 * no wishlist), so no tool answers a "what's new / due / on" question about
 * them: nothing is `canonical`, and there is no `subject` (the subjects a
 * host fans out over are the person's own, never a public directory).
 * `aliases` are the words a person says (lowercase, ≤ 8, each ≤ 40 chars).
 */
import { mintMeta } from '@chrischall/mcp-utils/mint';

/** `_meta` for a GetYourGuide tool: `travelMeta('lookup', { aliases })`. */
export const travelMeta = mintMeta('travel');
