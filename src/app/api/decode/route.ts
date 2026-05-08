import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { prescriptionSchema } from "@/lib/types";
import { NextResponse } from "next/server";

// Vercel free tier: up to 60s for serverless functions.
// Allow extra time for potential model fallback retries.
export const maxDuration = 30;

const SYSTEM_PROMPT = `You are an expert pharmacist assistant specializing in reading handwritten medical prescriptions. 

Your task:
1. Carefully analyze the uploaded prescription image.
2. Extract ALL medicines, their dosages, timing, instructions, and duration.
3. If text is partially readable, make your best educated guess based on common pharmaceutical knowledge.
4. If a field cannot be determined, provide a reasonable default (e.g., "As directed" for instructions, "As prescribed" for duration).
5. Note any text that is completely unreadable in the unreadable_text array.
6. If the doctor's name or patient name is visible, extract those too.

Important rules:
- Use generic drug names where possible, followed by brand name in parentheses if visible.
- For timing, use descriptive terms like "Morning", "Afternoon", "Night", "Twice daily", "Thrice daily".
- For instructions, include details like "After food", "Before food", "With warm water", "Empty stomach".
- Be thorough — missing a medicine is worse than including an uncertain one.
- Rate your overall confidence: "High" if prescription is clearly readable, "Medium" if partially, "Low" if mostly guesswork.`;

export async function POST(request: Request) {
  try {
    // Parse request body
    const body = await request.json();
    const { image } = body as { image: string };

    if (!image) {
      return NextResponse.json(
        { error: "No image provided. Please upload a prescription image." },
        { status: 400 }
      );
    }

    // Validate it's a data URL
    if (!image.startsWith("data:image/")) {
      return NextResponse.json(
        { error: "Invalid image format. Please upload a JPG, PNG, or WebP image." },
        { status: 400 }
      );
    }

    // Check approximate size (base64 is ~33% larger than binary)
    // Vercel free tier body limit is 4.5MB
    const approxSizeMB = (image.length * 3) / 4 / 1024 / 1024;
    if (approxSizeMB > 4) {
      return NextResponse.json(
        {
          error:
            "Image is too large (>4MB). Please use a smaller or more compressed image.",
        },
        { status: 413 }
      );
    }

    // Try primary model, then fallback to lite variant
    const models = ["gemini-2.0-flash", "gemini-2.0-flash-lite"] as const;
    let lastError: unknown;

    for (const modelId of models) {
      try {
        const { object } = await generateObject({
          model: google(modelId),
          schema: prescriptionSchema,
          system: SYSTEM_PROMPT,
          messages: [
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: "Analyze this prescription image and extract all medication details.",
                },
                {
                  type: "image",
                  image,
                },
              ],
            },
          ],
        });

        return NextResponse.json(object);
      } catch (e) {
        console.warn(`Model ${modelId} failed, trying next...`, e);
        lastError = e;
      }
    }

    // If all models failed, re-throw the last error to be caught by outer catch
    throw lastError;
  } catch (error: unknown) {
    console.error("Decode API error:", error);

    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";

    // Check for common Gemini API errors
    if (message.includes("SAFETY")) {
      return NextResponse.json(
        {
          error:
            "The image was flagged by safety filters. Please try a clearer prescription photo.",
        },
        { status: 422 }
      );
    }

    if (message.includes("quota") || message.includes("rate") || message.includes("429")) {
      console.log("Rate limit reached. Falling back to mock data for demo purposes.");
      return NextResponse.json({
        medicines: [
          {
            name: "Tab Amoxicillin (Mock Fallback)",
            dosage: "500mg",
            timing: "Morning, Night",
            instructions: "After food",
            duration: "5 days",
          },
          {
            name: "Tab Paracetamol (Mock Fallback)",
            dosage: "650mg",
            timing: "As needed",
            instructions: "For fever",
            duration: "3 days",
          },
        ],
        confidence_score: "Medium",
        unreadable_text: ["Fallback mode activated due to API limits"],
        doctor_name: "Demo (Fallback)",
        patient_name: "Test Patient",
      });
    }

    return NextResponse.json(
      {
        error:
          "Failed to analyze the prescription. Please try again with a clearer photo and better lighting.",
      },
      { status: 500 }
    );
  }
}
