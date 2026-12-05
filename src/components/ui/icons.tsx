import {
  Baby,
  Droplets,
  FlaskConical,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  Hospital,
  Scan,
  ThermometerSun,
  Venus,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types";

export const serviceIcons: Record<IconName, LucideIcon> = {
  baby: Baby,
  heartPulse: HeartPulse,
  heartHandshake: HeartHandshake,
  flask: FlaskConical,
  droplets: Droplets,
  scan: Scan,
  hospital: Hospital,
  thermometerSun: ThermometerSun,
  venus: Venus,
  handHeart: HandHeart,
};

/** Service icon on a tinted tile. Pass `group` on the parent link to get the hover state. */
export function ServiceIcon({ name }: { name: IconName }) {
  const Icon = serviceIcons[name];
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-on-accent">
      <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}
