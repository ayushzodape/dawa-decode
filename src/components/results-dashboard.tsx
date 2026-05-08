"use client";

import type { PrescriptionData } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

interface ResultsDashboardProps {
  data: PrescriptionData;
  imageDataUrl: string;
}

export function ResultsDashboard({ data, imageDataUrl }: ResultsDashboardProps) {
  const confidenceConfig = {
    High: {
      label: "High Confidence",
      className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
      icon: "✅",
    },
    Medium: {
      label: "Medium Confidence",
      className: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 border-amber-200 dark:border-amber-800",
      icon: "⚠️",
    },
    Low: {
      label: "Low Confidence — Verify Carefully",
      className: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 border-red-200 dark:border-red-800",
      icon: "🔴",
    },
  };

  const confidence = confidenceConfig[data.confidence_score];

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 print-area">
      {/* Header with confidence and metadata */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-50">
            📋 Decoded Schedule
          </h2>
          <div className="flex flex-wrap gap-2 text-sm text-gray-500 dark:text-gray-400">
            {data.doctor_name && (
              <span>
                👨‍⚕️ Dr. {data.doctor_name}
              </span>
            )}
            {data.patient_name && (
              <span>
                🧑 {data.patient_name}
              </span>
            )}
          </div>
        </div>
        <Badge
          variant="outline"
          className={cn("px-3 py-1.5 text-xs font-semibold border", confidence.className)}
          id="confidence-badge"
        >
          {confidence.icon} {confidence.label}
        </Badge>
      </div>

      {/* Unreadable text warning */}
      {data.unreadable_text.length > 0 && (
        <Alert variant="destructive" className="border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-200" id="unreadable-alert">
          <AlertTitle className="font-semibold">
            ⚠️ Some text could not be read clearly
          </AlertTitle>
          <AlertDescription>
            <ul className="mt-2 space-y-1 text-sm">
              {data.unreadable_text.map((text, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-amber-500">•</span>
                  <span className="italic">&ldquo;{text}&rdquo;</span>
                </li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {/* Medicines table — desktop */}
      <Card className="shadow-sm border-gray-200 dark:border-gray-800 hidden sm:block" id="medicines-table-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">
            Medications ({data.medicines.length})
          </CardTitle>
          <CardDescription>
            Extracted from prescription image
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/80 dark:bg-gray-900/50">
                <TableHead className="font-semibold">#</TableHead>
                <TableHead className="font-semibold">Medicine</TableHead>
                <TableHead className="font-semibold">Dosage</TableHead>
                <TableHead className="font-semibold">Timing</TableHead>
                <TableHead className="font-semibold">Instructions</TableHead>
                <TableHead className="font-semibold">Duration</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.medicines.map((med, i) => (
                <TableRow key={i} className="hover:bg-blue-50/30 dark:hover:bg-blue-950/20 transition-colors">
                  <TableCell className="font-medium text-blue-600 dark:text-blue-400">
                    {i + 1}
                  </TableCell>
                  <TableCell className="font-semibold text-gray-900 dark:text-gray-100">
                    {med.name}
                  </TableCell>
                  <TableCell>{med.dosage}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
                      🕐 {med.timing}
                    </span>
                  </TableCell>
                  <TableCell className="text-gray-600 dark:text-gray-400 text-sm">
                    {med.instructions}
                  </TableCell>
                  <TableCell className="text-sm">{med.duration}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Medicines cards — mobile */}
      <div className="sm:hidden space-y-3" id="medicines-cards-mobile">
        {data.medicines.map((med, i) => (
          <Card key={i} className="shadow-sm border-gray-200 dark:border-gray-800">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900 dark:text-gray-50">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">
                    {i + 1}.
                  </span>
                  {med.name}
                </h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
                  🕐 {med.timing}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-500 dark:text-gray-400 text-xs">
                    Dosage
                  </span>
                  <p className="font-medium">{med.dosage}</p>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400 text-xs">
                    Duration
                  </span>
                  <p className="font-medium">{med.duration}</p>
                </div>
              </div>
              {med.instructions && (
                <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 rounded-lg px-3 py-2">
                  📝 {med.instructions}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Prescription image (collapsed) for reference */}
      <details className="group">
        <summary className="cursor-pointer text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          📷 View original prescription
        </summary>
        <div className="mt-3 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageDataUrl}
            alt="Original prescription"
            className="w-full h-auto max-h-[300px] object-contain bg-gray-50 dark:bg-gray-900"
          />
        </div>
      </details>

      {/* Medical Disclaimer */}
      <Alert className="border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30" id="medical-disclaimer">
        <AlertTitle className="text-red-800 dark:text-red-300 font-semibold text-sm">
          ⚠️ Medical Disclaimer
        </AlertTitle>
        <AlertDescription className="text-red-700 dark:text-red-400 text-sm mt-1">
          This is an <strong>AI-generated</strong> medication schedule. It may contain errors.{" "}
          <strong>Always verify with your pharmacist or doctor</strong> before
          taking any medication based on this analysis.
        </AlertDescription>
      </Alert>
    </div>
  );
}
