"use client";

import {
  Code,
  Coffee,
  Presentation,
  Briefcase,
  Phone,
  Users,
  Stethoscope,
  Plane,
  UtensilsCrossed,
  Clock,
  type LucideIcon,
} from "lucide-react";
import type { Topic } from "@/app/page";

const iconMap: Record<string, LucideIcon> = {
  Code,
  Coffee,
  Presentation,
  Briefcase,
  Phone,
  Users,
  Stethoscope,
  Plane,
  UtensilsCrossed,
};

interface ThemeGalleryProps {
  topics: Topic[];
  onSelect: (topic: Topic) => void;
}

export default function ThemeGallery({ topics, onSelect }: ThemeGalleryProps) {
  return (
    <div className="pt-8 sm:pt-10">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Choose a scenario
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          Pick a comfortable space to practice. No pressure, no judgment.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic) => {
          const Icon = iconMap[topic.icon] || Code;
          return (
            <button
              key={topic.id}
              onClick={() => onSelect(topic)}
              className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/25 hover:bg-surface-hover hover:shadow-lg hover:shadow-accent/5 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:ring-offset-2 focus:ring-offset-background"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/8 text-accent transition-colors duration-200 group-hover:bg-accent/15">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <span className="rounded-full bg-elevated px-2.5 py-0.5 text-[11px] font-medium text-muted">
                  {topic.tag}
                </span>
              </div>

              <div>
                <h3 className="font-medium text-foreground transition-colors duration-200 group-hover:text-accent">
                  {topic.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  {topic.description}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-muted/70">
                <Clock className="h-3 w-3" />
                <span>{topic.duration}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
