import { blocksUsing } from "@/lib/blocks-registry";

const BLOCKS_URL = "https://blocks.cnippet.dev";
// Button is used by 68 blocks; the row names a few and links out for the rest.
const SHOWN = 5;

const link =
  "text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground";

/** "Used in 68 blocks: hero-1, hero-2 … and 63 more" under a component's title. */
export async function UsedInBlocks({ component }: { component: string }) {
  const blocks = await blocksUsing(component);
  if (blocks.length === 0) return null;

  const rest = blocks.length - SHOWN;

  return (
    <p className="font-mono text-[12px] text-muted-foreground leading-relaxed">
      Used in {blocks.length} {blocks.length === 1 ? "block" : "blocks"}:{" "}
      {blocks.slice(0, SHOWN).map((name, i) => (
        <span key={name}>
          {i > 0 ? ", " : null}
          <a
            className={link}
            href={`${BLOCKS_URL}/view/${name}`}
            rel="noreferrer"
            target="_blank"
          >
            {name}
          </a>
        </span>
      ))}
      {rest > 0 ? (
        <>
          {" and "}
          <a
            className={link}
            href={`${BLOCKS_URL}/sections`}
            rel="noreferrer"
            target="_blank"
          >
            {rest} more
          </a>
        </>
      ) : null}
    </p>
  );
}
