import type { Medicine } from "./types";

/**
 * Use the Web Speech API to read the medication schedule aloud.
 * Attempts Hindi voice first (hi-IN), falls back to English.
 */
export function speakSchedule(medicines: Medicine[]): void {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    console.warn("Speech synthesis not supported in this browser.");
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const script = buildScript(medicines);
  const utterance = new SpeechSynthesisUtterance(script);

  // Try to find a Hindi voice, fallback to English
  const voices = window.speechSynthesis.getVoices();
  const hindiVoice = voices.find(
    (v) => v.lang.startsWith("hi") || v.name.toLowerCase().includes("hindi")
  );
  const englishVoice = voices.find(
    (v) => v.lang.startsWith("en") && v.name.toLowerCase().includes("google")
  );

  if (hindiVoice) {
    utterance.voice = hindiVoice;
    utterance.lang = "hi-IN";
  } else if (englishVoice) {
    utterance.voice = englishVoice;
    utterance.lang = "en-US";
  } else {
    utterance.lang = "en-US";
  }

  utterance.rate = 0.9;
  utterance.pitch = 1;
  utterance.volume = 1;

  window.speechSynthesis.speak(utterance);
}

/**
 * Stop any ongoing speech.
 */
export function stopSpeaking(): void {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Check if speech synthesis is currently speaking.
 */
export function isSpeaking(): boolean {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    return window.speechSynthesis.speaking;
  }
  return false;
}

// ── Helpers ──────────────────────────────────────────────────

function buildScript(medicines: Medicine[]): string {
  const lines: string[] = [];

  lines.push("Here is your medication schedule from Dawa Decode.");
  lines.push("");

  medicines.forEach((med, index) => {
    lines.push(`Medicine ${index + 1}: ${med.name}.`);
    lines.push(`Dosage: ${med.dosage}.`);
    lines.push(`Timing: ${med.timing}.`);
    if (med.instructions) {
      lines.push(`Instructions: ${med.instructions}.`);
    }
    if (med.duration) {
      lines.push(`Duration: ${med.duration}.`);
    }
    lines.push("");
  });

  lines.push(
    "Please remember: This is an AI generated schedule. Always verify with your pharmacist or doctor."
  );

  return lines.join(" ");
}
