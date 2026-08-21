import {
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Compass,
  FileText,
  Filter,
  Lightbulb,
  MessageSquareText,
  PenTool,
  Settings2,
  Sparkles,
  Target,
  Workflow
} from "lucide-react";

const icons = {
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Compass,
  FileText,
  Funnel: Filter,
  Lightbulb,
  MessageSquareText,
  PenTool,
  Settings2,
  Sparkles,
  Target,
  Workflow
};

export type IconName = keyof typeof icons;

export function DynamicIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const Icon = icons[name as IconName] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
