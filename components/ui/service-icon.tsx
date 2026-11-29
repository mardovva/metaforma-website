import {
  Map,
  PencilRuler,
  HardHat,
  ClipboardCheck,
  BadgeCheck,
  ChartNoAxesCombined,
  Handshake,
  Leaf,
  type LucideProps,
} from "lucide-react";
import type { ServiceId } from "@/data/services";
import type { ValueId } from "@/data/values";

const serviceIcons = {
  planning: Map,
  design: PencilRuler,
  engineering: HardHat,
  management: ClipboardCheck,
} satisfies Record<ServiceId, React.ComponentType<LucideProps>>;

const valueIcons = {
  experts: BadgeCheck,
  analysis: ChartNoAxesCombined,
  collaboration: Handshake,
  sustainability: Leaf,
} satisfies Record<ValueId, React.ComponentType<LucideProps>>;

export function ServiceIcon({ id, ...props }: { id: ServiceId } & LucideProps) {
  const Icon = serviceIcons[id];
  return <Icon strokeWidth={1.5} aria-hidden {...props} />;
}

export function ValueIcon({ id, ...props }: { id: ValueId } & LucideProps) {
  const Icon = valueIcons[id];
  return <Icon strokeWidth={1.5} aria-hidden {...props} />;
}
