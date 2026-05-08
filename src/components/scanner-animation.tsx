"use client";

import { cn } from "@/lib/utils";

interface ScannerAnimationProps {
  imageDataUrl: string;
}

export function ScannerAnimation({ imageDataUrl }: ScannerAnimationProps) {
  return (
    <div className="w-full max-w-lg mx-auto space-y-6">
      {/* Image with scanner overlay */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg shadow-blue-500/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageDataUrl}
          alt="Prescription being scanned"
          className="w-full h-auto max-h-[400px] object-contain bg-gray-50 dark:bg-gray-900"
        />

        {/* Scanner line */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="scanner-line absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
        </div>

        {/* Corner markers */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-blue-400 rounded-tl-sm" />
          <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-blue-400 rounded-tr-sm" />
          <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-blue-400 rounded-bl-sm" />
          <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-blue-400 rounded-br-sm" />
        </div>

        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-blue-500/5 pointer-events-none" />
      </div>

      {/* Status text */}
      <div className="flex items-center justify-center gap-3">
        <div className="flex gap-1">
          <span
            className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
        <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
          Scanning prescription with AI...
        </p>
      </div>

      <p className="text-xs text-center text-gray-400 dark:text-gray-500">
        This usually takes 3-8 seconds
      </p>
    </div>
  );
}

interface ImagePreviewProps {
  imageDataUrl: string;
  fileName: string;
  onDecode: () => void;
  onReset: () => void;
}

export function ImagePreview({
  imageDataUrl,
  fileName,
  onDecode,
  onReset,
}: ImagePreviewProps) {
  return (
    <div className="w-full max-w-lg mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative rounded-2xl overflow-hidden shadow-lg ring-1 ring-gray-200 dark:ring-gray-700">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageDataUrl}
          alt="Prescription preview"
          className="w-full h-auto max-h-[400px] object-contain bg-gray-50 dark:bg-gray-900"
        />
      </div>

      <p className="text-sm text-center text-gray-500 dark:text-gray-400 truncate">
        📄 {fileName}
      </p>

      <div className="flex gap-3">
        <button
          onClick={onReset}
          className={cn(
            "flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200",
            "border border-gray-200 dark:border-gray-700",
            "text-gray-600 dark:text-gray-300",
            "hover:bg-gray-50 dark:hover:bg-gray-800",
            "active:scale-[0.98]"
          )}
          id="btn-change-image"
        >
          Change Image
        </button>
        <button
          onClick={onDecode}
          className={cn(
            "flex-[2] py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200",
            "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700",
            "text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40",
            "active:scale-[0.98]"
          )}
          id="btn-decode"
        >
          🔬 Decode Prescription
        </button>
      </div>
    </div>
  );
}
