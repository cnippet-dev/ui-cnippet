import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import Blocks from "@/components/blocks";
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
import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar";
import { Badge } from "@/registry/default/ui/badge";
import { Button } from "@/registry/default/ui/button";
import { Field, FieldLabel } from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";
import { Label } from "@/registry/default/ui/label";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select";
import { Slider, SliderValue } from "@/registry/default/ui/slider";
import { Switch } from "@/registry/default/ui/switch";
import { Tabs, TabsList, TabsTab } from "@/registry/default/ui/tabs";

const PLANS = [
  { label: "Pro plan", value: "pro" },
  { label: "Team plan", value: "team" },
];

// Eight of the most recognizable components, drawn with the real registry
// source — the same files the CLI copies. `number` is the variant count in
// registry/default/variants.
const items: {
  number: string;
  preview: ReactNode;
  title: string;
  url: string;
}[] = [
  {
    number: "30",
    preview: (
      <div className="flex items-center gap-2">
        <Button>Deploy</Button>
        <Button variant="outline">Preview</Button>
      </div>
    ),
    title: "Button",
    url: "/ui/actions/button",
  },
  {
    number: "25",
    preview: (
      <Field className="w-full max-w-56">
        <FieldLabel>Email</FieldLabel>
        <Input placeholder="name@example.com" type="email" />
      </Field>
    ),
    title: "Input",
    url: "/ui/forms/input",
  },
  {
    number: "15",
    preview: (
      <Select defaultValue="pro" items={PLANS}>
        <SelectTrigger className="w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {PLANS.map((plan) => (
            <SelectItem key={plan.value} value={plan.value}>
              {plan.label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    ),
    title: "Select",
    url: "/ui/pickers/select",
  },
  {
    number: "17",
    preview: (
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTab value="account">Account</TabsTab>
          <TabsTab value="billing">Billing</TabsTab>
          <TabsTab value="team">Team</TabsTab>
        </TabsList>
      </Tabs>
    ),
    title: "Tabs",
    url: "/ui/navigation/tabs",
  },
  {
    number: "15",
    preview: (
      <Label>
        <Switch defaultChecked />
        Marketing emails
      </Label>
    ),
    title: "Switch",
    url: "/ui/actions/switch",
  },
  {
    number: "15",
    preview: (
      <Slider className="w-full max-w-56" defaultValue={64}>
        <div className="mb-2 flex items-center justify-between gap-1">
          <span className="font-medium text-sm">Volume</span>
          <SliderValue />
        </div>
      </Slider>
    ),
    title: "Slider",
    url: "/ui/forms/slider",
  },
  {
    number: "17",
    preview: (
      <div className="flex items-center gap-2">
        <Badge>New</Badge>
        <Badge variant="secondary">Beta</Badge>
        <Badge variant="outline">v2</Badge>
      </div>
    ),
    title: "Badge",
    url: "/ui/feedback/badge",
  },
  {
    number: "21",
    preview: (
      <div className="flex -space-x-2">
        {["AJ", "SC", "MR"].map((initials) => (
          <Avatar className="ring-2 ring-card" key={initials}>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </div>
    ),
    title: "Avatar",
    url: "/ui/media/avatar",
  },
];

export default function Components() {
  return (
    <SignalSection
      actions={
        <Button
          className="group/all"
          render={<PrefetchLink href="/explore" />}
          variant="outline"
        >
          View all {COUNTS.total}
          <ArrowRight className="transition-transform duration-250 ease-out-expo group-hover/all:translate-x-0.5" />
        </Button>
      }
      id="components"
      index="02"
      kicker="components"
      lead={`Buttons, dialogs, tables, forms and more — accessible and themeable. Eight of ${COUNTS.core} core components, drawn live below.`}
      title="Production-ready, out of the box."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <Frame
            className="group transition-transform duration-250 ease-out-expo hover:-translate-y-px"
            key={item.title}
            spotlight
          >
            <FrameHeader>
              <FrameTitle>
                <PrefetchLink
                  className="outline-none before:absolute before:inset-0 before:z-10 before:rounded-2xl focus-visible:before:ring-2 focus-visible:before:ring-ring"
                  href={item.url}
                >
                  {item.title}
                </PrefetchLink>
              </FrameTitle>
              <FrameMeta className="flex items-center gap-1">
                {item.number} variants
                <ArrowUpRight className="size-3 opacity-0 transition-all duration-250 ease-out-expo group-hover:opacity-100" />
              </FrameMeta>
            </FrameHeader>
            {/* The card is one link to the docs page, so the demo inside is
                inert: shown, but out of the tab order and the a11y tree. */}
            <FramePanel
              className="flex h-40 flex-none items-center justify-center overflow-hidden bg-dots p-4 sm:h-52 sm:p-6"
              inert
            >
              {item.preview}
            </FramePanel>
          </Frame>
        ))}
      </div>

      <Blocks />
    </SignalSection>
  );
}
