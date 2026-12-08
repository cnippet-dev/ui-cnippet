import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FrameMeta } from "@/components/signal/frame";
import { blockCounts } from "@/lib/blocks-registry";
import { Button } from "@/registry/default/ui/button";

const BLOCKS_URL = "https://blocks.cnippet.dev/?ref=ui.cnippet.dev";

// Four of the sections on blocks.cnippet.dev — each title has a matching
// preview image on Cloudinary. `number` is only the fallback count, used when
// the Blocks registry cannot be reached at build time.
const blocks = [
  { number: 7, title: "hero" },
  { number: 6, title: "feature" },
  { number: 4, title: "pricing" },
  { number: 4, title: "testimonial" },
];

/** The Blocks teaser, shown as the second half of the components section. */
export default async function Blocks() {
  const counts = await blockCounts();
  return (
    <div className="mt-16 scroll-mt-(--header-height) md:mt-24" id="blocks">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h3 className="font-display font-semibold text-[24px] tracking-[-0.035em] md:text-[28px]">
            From components to complete pages.
          </h3>
          <p className="mt-3 text-[16px] text-muted-foreground leading-relaxed">
            Hero, pricing, blog, contact — entire sections assembled from the
            same primitives. Copy one in and start editing.
          </p>
        </div>
        <Button
          className="shrink-0"
          render={
            <Link
              aria-label="Explore blocks"
              href={BLOCKS_URL}
              rel="noopener"
              target="_blank"
            />
          }
          variant="outline"
        >
          Explore blocks
          <ArrowUpRight />
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
        {blocks.map((item) => (
          <a
            className="group rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href={`https://blocks.cnippet.dev/sections/${item.title}`}
            key={item.title}
            rel="noopener"
            target="_blank"
          >
            <div className="overflow-hidden rounded-xl border">
              <Image
                alt={`${item.title} block preview`}
                className="aspect-video w-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
                height={1080}
                loading="lazy"
                src={`https://res.cloudinary.com/dcxm3ccir/image/upload/v1770126024/${item.title}.png`}
                width={1920}
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <span className="font-medium text-[13px] text-foreground capitalize tracking-[-0.01em]">
                {item.title}
              </span>
              <FrameMeta>{counts[item.title] ?? item.number} blocks</FrameMeta>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
