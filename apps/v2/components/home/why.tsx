import { CONTAINER } from "@/components/signal/section";
import { cn } from "@/lib/utils";

const PRINCIPLES = [
  {
    body: "Every component ships as readable source. No compiled bundle, no version to upgrade around.",
    title: "Own the code",
  },
  {
    body: "Base UI primitives handle ARIA, focus and the keyboard. You style them with your own Tailwind classes.",
    title: "Accessible by default",
  },
  {
    body: "Components, motion, charts and copy-paste blocks. MIT licensed, free forever.",
    title: "A complete toolkit",
  },
];

/** The three principles as one plain row under the hero's stats. */
export function Why() {
  return (
    <section id="why">
      <dl
        className={cn(
          CONTAINER,
          "grid gap-8 pt-12 md:grid-cols-3 md:gap-12 md:pt-14",
        )}
      >
        {PRINCIPLES.map((principle) => (
          <div key={principle.title}>
            <dt className="font-display font-semibold text-[17px] tracking-[-0.02em]">
              {principle.title}
            </dt>
            <dd className="mt-2 max-w-sm text-[15px] text-muted-foreground leading-relaxed">
              {principle.body}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
