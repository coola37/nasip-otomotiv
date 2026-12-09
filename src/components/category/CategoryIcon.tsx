import {
  Cog,
  Car,
  Disc3,
  Droplets,
  Filter,
  Lightbulb,
  Settings2,
  Snowflake,
  Wind,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Wrench,
  Cog,
  Disc3,
  Filter,
  Settings2,
  Snowflake,
  Zap,
  Wind,
  Car,
  Lightbulb,
  Droplets,
};

export default function CategoryIcon({
  name,
  size = 24,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Wrench;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
