"use client";

import { useState } from "react";
import Header from "@/components/Header";
import ThemeGallery from "@/components/ThemeGallery";
import PracticeMode from "@/components/PracticeMode";

export interface Topic {
  id: number;
  title: string;
  description: string;
  icon: string;
  duration: string;
  tag: string;
}

const topics: Topic[] = [
  {
    id: 1,
    title: "Tech Interview",
    description: "Practice answering technical questions calmly",
    icon: "Code",
    duration: "15 min",
    tag: "Career",
  },
  {
    id: 2,
    title: "Coffee Shop",
    description: "Order drinks and make casual small talk",
    icon: "Coffee",
    duration: "5 min",
    tag: "Daily Life",
  },
  {
    id: 3,
    title: "TED Talk",
    description: "Deliver a short presentation with confidence",
    icon: "Presentation",
    duration: "20 min",
    tag: "Public Speaking",
  },
  {
    id: 4,
    title: "Job Interview",
    description: "Handle behavioral questions smoothly",
    icon: "Briefcase",
    duration: "25 min",
    tag: "Career",
  },
  {
    id: 5,
    title: "Phone Call",
    description: "Navigate phone conversations naturally",
    icon: "Phone",
    duration: "10 min",
    tag: "Daily Life",
  },
  {
    id: 6,
    title: "Making Friends",
    description: "Start and keep conversations going",
    icon: "Users",
    duration: "15 min",
    tag: "Social",
  },
  {
    id: 7,
    title: "Doctor Visit",
    description: "Describe symptoms and ask questions",
    icon: "Stethoscope",
    duration: "10 min",
    tag: "Daily Life",
  },
  {
    id: 8,
    title: "Travel",
    description: "Ask for directions and book accommodations",
    icon: "Plane",
    duration: "12 min",
    tag: "Travel",
  },
  {
    id: 9,
    title: "Restaurant",
    description: "Order food and handle special requests",
    icon: "UtensilsCrossed",
    duration: "8 min",
    tag: "Daily Life",
  },
];

export default function Home() {
  const [view, setView] = useState<"gallery" | "practice">("gallery");
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [batteryLevel, setBatteryLevel] = useState(0);

  const handleSelectTopic = (topic: Topic) => {
    setSelectedTopic(topic);
    setView("practice");
  };

  const handleBack = () => {
    setView("gallery");
    setSelectedTopic(null);
  };

  const handlePractice = () => {
    setBatteryLevel((prev) => Math.min(prev + 12, 100));
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Header batteryLevel={batteryLevel} />

      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        {view === "gallery" ? (
          <ThemeGallery topics={topics} onSelect={handleSelectTopic} />
        ) : (
          selectedTopic && (
            <PracticeMode
              topic={selectedTopic}
              onBack={handleBack}
              onPractice={handlePractice}
            />
          )
        )}
      </main>
    </div>
  );
}
