type BlockItem = { name: string; registryDependencies?: string[] };

/**
 * The live Blocks registry, fetched once per build (Next dedupes and caches
 * the request). Empty when it is unreachable, so callers fall back or hide.
 */
async function getBlocks(): Promise<BlockItem[]> {
  try {
    const res = await fetch("https://blocks.cnippet.dev/r/registry.json", {
      cache: "force-cache",
    });
    if (!res.ok) return [];
    const { items } = (await res.json()) as { items?: BlockItem[] };
    return items ?? [];
  } catch {
    return [];
  }
}

/** Block counts by name prefix: "hero-3" counts towards "hero". */
export async function blockCounts(): Promise<Record<string, number>> {
  const counts: Record<string, number> = {};
  for (const { name } of await getBlocks()) {
    const prefix = name.replace(/-\d+$/, "");
    counts[prefix] = (counts[prefix] ?? 0) + 1;
  }
  return counts;
}

/** Names of the blocks that list `@cnippet/<component>` as a dependency. */
export async function blocksUsing(component: string): Promise<string[]> {
  return (await getBlocks())
    .filter((b) => b.registryDependencies?.includes(`@cnippet/${component}`))
    .map((b) => b.name);
}
