"use client";

import { useState, useEffect } from "react";
import type { Medicine } from "@/lib/types";
import { downloadICS } from "@/lib/generate-ics";
import { speakSchedule, stopSpeaking, isSpeaking } from "@/lib/speak-schedule";
import { cn } from "@/lib/utils";

interface ActionBarProps {
  medicines: Medicine[];
  onNewScan: () => void;
}

export function ActionBar({ medicines, onNewScan }: ActionBarProps) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (!speaking) return;
    const interval = setInterval(() => {
      if (!isSpeaking()) setSpeaking(false);
    }, 500);
    return () => clearInterval(interval);
  }, [speaking]);

  const handlePrint = () => window.print();
  const handleCalendar = () => downloadICS(medicines);

  const handleAudio = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.getVoices();
      }
      speakSchedule(medicines);
      setSpeaking(true);
    }
  };

  const btnBase =
    "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 active:scale-[0.98]";

  return (
    <div className="w-full max-w-3xl mx-auto" data-print-hide>
      <div className="flex flex-col sm:flex-row gap-3">
        <button onClick={handlePrint} className={btnBase} id="btn-print">
          🖨️ Print / PDF
        </button>
        <button onClick={handleCalendar} className={btnBase} id="btn-calendar">
          📅 Download Calendar
        </button>
        <button
          onClick={handleAudio}
          className={cn(
            btnBase,
            speaking && "bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700"
          )}
          id="btn-audio"
        >
          {speaking ? "⏹️ Stop Audio" : "🔊 Play Audio"}
        </button>
      </div>
      <div className="mt-4">
        <button
          onClick={onNewScan}
          className="w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 active:scale-[0.98]"
          id="btn-new-scan"
        >
          📷 Scan Another Prescription
        </button>
      </div>
    </div>
  );
}
