# Dawa-Decode Medical AI 🩺

Dawa-Decode is a production-ready, mobile-first Next.js application designed to bridge the gap between handwritten medical prescriptions and structured digital records. By leveraging the power of the Gemini Vision API, Dawa-Decode transforms often illegible handwritten notes into clear, actionable medication schedules.

## Features ✨

- **Handwritten Prescription Analysis:** Uses Google's Gemini Vision API to accurately extract information from uploaded images of medical prescriptions.
- **Structured Medication Schedules:** Converts the extracted data into an easy-to-read, structured format.
- **Interactive Results Dashboard:** Features confidence indicators to help users assess the accuracy of the extracted information.
- **ICS Calendar Generation:** Automatically generates downloadable ICS files, allowing users to seamlessly add their medication schedules to their personal calendars (Google Calendar, Apple Calendar, Outlook, etc.).
- **Audio Readouts (Web Speech API):** Built-in text-to-speech functionality reads the medication schedule aloud, enhancing accessibility for visually impaired users or elderly patients.
- **PDF Export & Printing:** Allows users to easily print or save their structured medication schedules as high-quality PDFs.
- **Mobile-First Design:** Optimized for a seamless experience on smartphones, acknowledging that patients often capture prescriptions via mobile devices.

## Tech Stack 🛠️

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **AI / Computer Vision:** Google Gemini Vision API
- **Deployment:** Vercel

## Getting Started 🚀

First, clone the repository and install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Set up your environment variables by creating a `.env.local` file in the root directory and adding your API keys:

```env
GEMINI_API_KEY=your_google_gemini_api_key_here
```

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage 💡

1. **Upload:** Take a clear photo of your handwritten medical prescription and upload it to the application.
2. **Decode:** The Gemini Vision API will process the image and extract the medication details, dosages, and frequencies.
3. **Review:** Check the structured results dashboard, taking note of any low-confidence indicators that might require manual verification.
4. **Action:** Download the schedule as an ICS calendar file, listen to the audio readout, or print it to PDF.
