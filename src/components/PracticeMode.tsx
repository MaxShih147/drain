"use client";

import { useState } from "react";
import { ChevronLeft, Play, Mic, Square } from "lucide-react";
import type { Topic } from "@/app/page";

/* ───────── Waveform Visualizer ───────── */

function WaveformVisualizer({
  label,
  tag,
  isActive,
}: {
  label: string;
  tag: string;
  isActive: boolean;
}) {
  const barCount = 32;

  return (
    <div className="flex-1 rounded-2xl border border-border bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className={`h-2 w-2 rounded-full transition-colors ${
              isActive ? "bg-accent animate-pulse" : "bg-muted/40"
            }`}
          />
          <span className="text-sm font-medium text-foreground">{label}</span>
        </div>
        <span className="rounded-md bg-elevated px-2 py-0.5 font-mono text-[11px] text-muted">
          {tag}
        </span>
      </div>

      <div className="flex h-16 items-end gap-[3px]">
        {Array.from({ length: barCount }).map((_, i) => (
          <div
            key={i}
            className={`flex-1 rounded-full transition-colors duration-300 ${
              isActive ? "bg-accent/80" : "bg-elevated"
            }`}
            style={{
              height: isActive ? undefined : "12%",
              animation: isActive
                ? `waveform-bar ${0.7 + (i % 4) * 0.15}s ease-in-out ${i * 45}ms infinite`
                : "none",
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ───────── Diff View ───────── */

function DiffView() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-medium text-foreground">
          Pronunciation Diff
        </h3>
        <div className="flex items-center gap-4 text-[11px] text-muted">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-correct" />
            Target
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-incorrect" />
            Yours
          </span>
        </div>
      </div>

      {/* Guide (target) */}
      <div className="mb-3 rounded-xl bg-elevated/60 p-4">
        <div className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted">
          Guide
        </div>
        <p className="text-sm leading-relaxed text-foreground">
          I{" "}
          <span className="rounded bg-correct/10 px-1 py-0.5 font-medium text-correct">
            went
          </span>{" "}
          to the store and{" "}
          <span className="rounded bg-correct/10 px-1 py-0.5 font-medium text-correct">
            bought
          </span>{" "}
          some groceries yesterday.
        </p>
      </div>

      {/* Actor (user) */}
      <div className="rounded-xl bg-elevated/60 p-4">
        <div className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted">
          You
        </div>
        <p className="text-sm leading-relaxed text-foreground">
          I{" "}
          <span className="rounded bg-incorrect/10 px-1 py-0.5 font-medium text-incorrect line-through decoration-incorrect/60">
            go
          </span>{" "}
          to the store and{" "}
          <span className="rounded bg-incorrect/10 px-1 py-0.5 font-medium text-incorrect line-through decoration-incorrect/60">
            buy
          </span>{" "}
          some groceries yesterday.
        </p>
      </div>
    </div>
  );
}

/* ───────── Practice Mode (main) ───────── */

interface PracticeModeProps {
  topic: Topic;
  onBack: () => void;
  onPractice: () => void;
}

export default function PracticeMode({
  topic,
  onBack,
  onPractice,
}: PracticeModeProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);

  const handleToggleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      setHasRecorded(true);
      onPractice();
    } else {
      setIsRecording(true);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5 pt-6">
      {/* Navigation */}
      <button
        onClick={onBack}
        className="group flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        Back to scenarios
      </button>

      <h2 className="text-xl font-semibold tracking-tight text-foreground">
        {topic.title}
      </h2>

      {/* YouTube Player Placeholder */}
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-elevated">
            <Play className="ml-0.5 h-6 w-6 text-muted" />
          </div>
          <span className="text-sm text-muted">
            Video player will appear here
          </span>
        </div>
      </div>

      {/* Dual Waveform Visualizer */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <WaveformVisualizer
          label="Guide"
          tag="G"
          isActive={!isRecording}
        />
        <WaveformVisualizer
          label="Actor"
          tag="A"
          isActive={isRecording}
        />
      </div>

      {/* Recording Button */}
      <div className="flex flex-col items-center gap-3 py-4">
        <div className="relative">
          {/* Pulse rings when recording */}
          {isRecording && (
            <>
              <div
                className="absolute inset-0 rounded-full bg-incorrect/20"
                style={{
                  animation: "pulse-ring 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite",
                }}
              />
              <div
                className="absolute inset-0 rounded-full bg-incorrect/15"
                style={{
                  animation:
                    "pulse-ring 1.5s cubic-bezier(0.4, 0, 0.2, 1) 0.4s infinite",
                }}
              />
            </>
          )}

          <button
            onClick={handleToggleRecord}
            className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full transition-all duration-300 ${
              isRecording
                ? "bg-incorrect shadow-lg shadow-incorrect/25"
                : "bg-accent shadow-lg shadow-accent/25 hover:shadow-accent/40"
            }`}
            style={
              !isRecording
                ? {
                    animation:
                      "pulse-glow 3s ease-in-out infinite",
                  }
                : undefined
            }
          >
            {isRecording ? (
              <Square className="h-5 w-5 fill-white text-white" />
            ) : (
              <Mic className="h-6 w-6 text-background" />
            )}
          </button>
        </div>

        <span className="text-xs text-muted">
          {isRecording
            ? "Recording... tap to stop"
            : "Tap to start practicing"}
        </span>
      </div>

      {/* Diff View */}
      {hasRecorded ? (
        <DiffView />
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-surface/50 p-10 text-center">
          <p className="text-sm text-muted">
            Record yourself to see the pronunciation comparison
          </p>
        </div>
      )}
    </div>
  );
}
