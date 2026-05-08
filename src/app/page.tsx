"use client";

import { useState, useCallback } from "react";
import type { AppState, PrescriptionData } from "@/lib/types";
import { UploadZone } from "@/components/upload-zone";
import { ImagePreview, ScannerAnimation } from "@/components/scanner-animation";
import { ResultsDashboard } from "@/components/results-dashboard";
import { ActionBar } from "@/components/action-bar";
import { ErrorState } from "@/components/error-state";

export default function Home() {
  const [state, setState] = useState<AppState>({ phase: "idle" });

  const handleImageSelect = useCallback((dataUrl: string, fileName: string) => {
    setState({ phase: "preview", imageDataUrl: dataUrl, fileName });
  }, []);

  const handleDecode = useCallback(async () => {
    if (state.phase !== "preview") return;

    const { imageDataUrl } = state;
    setState({ phase: "scanning", imageDataUrl });

    try {
      const res = await fetch("/api/decode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageDataUrl }),
      });

      const data = await res.json();

      if (!res.ok) {
        setState({
          phase: "error",
          message: data.error || "Something went wrong. Please try again.",
          imageDataUrl,
        });
        return;
      }

      // Validate it looks like prescription data
      if (!data.medicines || !Array.isArray(data.medicines)) {
        setState({
          phase: "error",
          message:
            "Received an unexpected response. The image might not be a prescription.",
          imageDataUrl,
        });
        return;
      }

      setState({
        phase: "results",
        imageDataUrl,
        data: data as PrescriptionData,
      });
    } catch {
      setState({
        phase: "error",
        message:
          "Failed to connect to the server. Please check your internet connection and try again.",
        imageDataUrl,
      });
    }
  }, [state]);

  const handleReset = useCallback(() => {
    setState({ phase: "idle" });
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center px-4 py-8 sm:py-12">
      {/* Hero section — visible in idle/preview/scanning */}
      {(state.phase === "idle" ||
        state.phase === "preview" ||
        state.phase === "scanning") && (
        <header className="text-center mb-8 sm:mb-12 animate-in fade-in duration-500">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
              💊 Dawa-Decode
            </span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            AI-powered prescription reader. Snap a photo and get a structured
            medication schedule in seconds.
          </p>
          {state.phase === "idle" && (
            <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400 dark:text-gray-500">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Free to use
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                Powered by Gemini AI
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                100% Private
              </span>
            </div>
          )}
        </header>
      )}



      {/* Content area */}
      <div className="w-full flex-1 flex flex-col items-center">
        {state.phase === "idle" && (
          <UploadZone onImageSelect={handleImageSelect} />
        )}

        {state.phase === "preview" && (
          <ImagePreview
            imageDataUrl={state.imageDataUrl}
            fileName={state.fileName}
            onDecode={handleDecode}
            onReset={handleReset}
          />
        )}

        {state.phase === "scanning" && (
          <ScannerAnimation imageDataUrl={state.imageDataUrl} />
        )}

        {state.phase === "results" && (
          <div className="w-full space-y-6">
            <ResultsDashboard
              data={state.data}
              imageDataUrl={state.imageDataUrl}
            />
            <ActionBar medicines={state.data.medicines} onNewScan={handleReset} />
          </div>
        )}

        {state.phase === "error" && (
          <ErrorState message={state.message} onRetry={handleReset} />
        )}
      </div>

      {/* Footer — always visible */}
      <footer className="mt-12 text-center text-xs text-gray-400 dark:text-gray-500">
        <p>
          Built with ❤️ using Next.js, Gemini AI & Vercel
        </p>
        <p className="mt-1">
          © {new Date().getFullYear()} Dawa-Decode • Not a medical device
        </p>
      </footer>
    </div>
  );
}
