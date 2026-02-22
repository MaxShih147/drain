"use client";

import { Droplets } from "lucide-react";

interface HeaderProps {
  batteryLevel: number;
}

export default function Header({ batteryLevel }: HeaderProps) {
  const getBatteryLabel = () => {
    if (batteryLevel === 0) return "Empty";
    if (batteryLevel < 30) return "Warming up";
    if (batteryLevel < 60) return "Getting there";
    if (batteryLevel < 90) return "Flowing";
    return "Fully charged";
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
            <Droplets className="h-4 w-4 text-accent" />
          </div>
          <h1 className="text-lg font-semibold tracking-tight text-foreground">
            Drain
          </h1>
        </div>

        {/* Social Battery */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 sm:flex">
            <span className="text-xs font-medium text-muted">
              Social Battery
            </span>
            <span className="text-[10px] text-muted/60">
              {getBatteryLabel()}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative h-2.5 w-28 overflow-hidden rounded-full bg-elevated sm:w-36">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent/80 to-accent transition-all duration-700 ease-out"
                style={{ width: `${batteryLevel}%` }}
              />
              {batteryLevel > 0 && (
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-accent/30 blur-sm transition-all duration-700 ease-out"
                  style={{ width: `${batteryLevel}%` }}
                />
              )}
            </div>
            <span className="w-8 text-right font-mono text-xs text-muted">
              {batteryLevel}%
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
