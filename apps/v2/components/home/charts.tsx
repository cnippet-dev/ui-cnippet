import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PrefetchLink } from "@/components/prefetch-link";
import {
  Frame,
  FrameHeader,
  FrameMeta,
  FramePanel,
  FrameTitle,
} from "@/components/signal/frame";
import { SignalSection } from "@/components/signal/section";
import { COUNTS } from "@/lib/registry-counts";
import { cn } from "@/lib/utils";
import AnnotatedChart from "@/registry/default/chart-variants/c-annotated-chart-1";
import CalendarHeatmap from "@/registry/default/chart-variants/c-calendar-heatmap-1";
import DonutChart from "@/registry/default/chart-variants/c-donut-chart-1";
import GaugeChart from "@/registry/default/chart-variants/c-gauge-chart-1";
import SparkLine from "@/registry/default/chart-variants/c-spark-line-1";
import Tracker from "@/registry/default/chart-variants/c-tracker-1";
import { Button } from "@/registry/default/ui/button";

// Bento: wide tiles carry the time-series charts, narrow ones the compact
// micro/polar charts, so one section shows the range of the collection.
const items = [
  {
    category: "interactive",
    preview: <AnnotatedChart />,
    title: "Annotated chart",
    url: "/charts/interactive/annotated-chart",
    wide: true,
  },
  {
    category: "polar",
    preview: <GaugeChart />,
    title: "Gauge",
    url: "/charts/polar/gauge-chart",
  },
  {
    category: "polar",
    preview: <DonutChart />,
    title: "Donut chart",
    url: "/charts/polar/donut-chart",
  },
  {
    category: "matrix",
    preview: <CalendarHeatmap />,
    title: "Calendar heatmap",
    url: "/charts/matrix/calendar-heatmap",
    wide: true,
  },
  {
    category: "micro",
    preview: <Tracker />,
    title: "Tracker",
    url: "/charts/micro/tracker",
    wide: true,
  },
  {
    category: "micro",
    preview: <SparkLine />,
    title: "Spark line",
    url: "/charts/micro/spark-line",
  },
];

export function Charts() {
  return (
    <SignalSection
      actions={
        <Button
          className="group/all"
          render={<PrefetchLink href="/charts" />}
          variant="outline"
        >
          View all {COUNTS.charts}
          <ArrowRight className="transition-transform duration-250 ease-out-expo group-hover/all:translate-x-0.5" />
        </Button>
      }
      id="charts"
      index="04"
      kicker="charts"
      lead={`Time series, gauges, heatmaps, sparklines and more — built on Recharts, themed with your tokens. Six of ${COUNTS.charts}, live below: hover them.`}
      title={
        <>
          Dashboards, <em>already charted.</em>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {items.map((item) => (
          <Frame
            className={cn("group", item.wide && "lg:col-span-2")}
            key={item.title}
            spotlight
          >
            <FrameHeader>
              <FrameTitle>
                <PrefetchLink
                  className="inline-flex items-center gap-1 outline-none hover:underline focus-visible:underline"
                  href={item.url}
                >
                  {item.title}
                  <ArrowUpRight className="size-3 opacity-0 transition-opacity duration-250 group-hover:opacity-100" />
                </PrefetchLink>
              </FrameTitle>
              <FrameMeta>{item.category}</FrameMeta>
            </FrameHeader>
            {/* Variants ship their own card with a max-width; let them fill the tile. */}
            <FramePanel className="flex flex-1 items-center bg-dots p-3 sm:p-5 [&>*]:w-full [&>*]:max-w-none">
              {item.preview}
            </FramePanel>
          </Frame>
        ))}
      </div>
    </SignalSection>
  );
}
