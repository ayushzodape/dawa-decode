"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
  onImageSelect: (dataUrl: string, fileName: string) => void;
  disabled?: boolean;
}

const ACCEPTED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_SIZE_MB = 10;

export function UploadZone({ onImageSelect, disabled }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateAndRead = useCallback(
    (file: File) => {
      setError(null);

      if (!ACCEPTED_TYPES.includes(file.type)) {
        setError("Please upload a JPG, PNG, or WebP image.");
        return;
      }

      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        setError(`Image must be under ${MAX_SIZE_MB}MB.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        if (dataUrl) {
          onImageSelect(dataUrl, file.name);
        }
      };
      reader.onerror = () => {
        setError("Failed to read the file. Please try again.");
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) validateAndRead(file);
    },
    [validateAndRead]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleClick = () => {
    if (!disabled) inputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndRead(file);
    // Reset input so re-selecting same file works
    e.target.value = "";
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          "relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed p-8 sm:p-12 transition-all duration-300 cursor-pointer group",
          isDragging
            ? "border-blue-400 bg-blue-50/80 dark:bg-blue-950/30 scale-[1.02]"
            : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50/40 dark:hover:bg-blue-950/20",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        role="button"
        tabIndex={0}
        aria-label="Upload prescription image"
        id="upload-zone"
      >
        {/* Animated upload icon */}
        <div
          className={cn(
            "flex items-center justify-center w-16 h-16 rounded-2xl transition-all duration-300",
            isDragging
              ? "bg-blue-100 dark:bg-blue-900/50 scale-110"
              : "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 group-hover:scale-105"
          )}
        >
          <svg
            className={cn(
              "w-8 h-8 transition-all duration-300",
              isDragging
                ? "text-blue-500 -translate-y-1"
                : "text-blue-400 group-hover:text-blue-500 group-hover:-translate-y-0.5"
            )}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
            />
          </svg>
        </div>

        <div className="text-center space-y-2">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
            {isDragging ? "Drop your prescription here" : "Upload Prescription"}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Drag & drop or tap to select • JPG, PNG, WebP
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            📸 Take a photo or select from gallery
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          capture="environment"
          onChange={handleFileChange}
          className="hidden"
          disabled={disabled}
          id="prescription-file-input"
          aria-label="Select prescription image file"
        />
      </div>

      {error && (
        <p className="mt-3 text-sm text-red-500 text-center animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
}
