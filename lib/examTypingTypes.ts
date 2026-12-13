import type { ExamPattern } from "@/lib/typingData";

export type ExamInputType = "Characters" | "Words";
export type ExamTypingStep = "setup" | "instructions" | "typing" | "result";
export type ExamCategoryLabel =
  | "Central"
  | "State"
  | "Railway"
  | "High Court"
  | "Government Institute"
  | "Police & Paramilitary";

export interface ExamConfig {
  slug: string;
  title: string;
  category: ExamCategoryLabel;
  languages: string[];
  defaultDurationMinutes: number;
  inputType: ExamInputType;
  inputLimit: number;
  minGrossSpeedWpm: number;
  minNetSpeedWpm: number;
  allowedErrorPercentage: number;
  instructions: string[];
}

export interface PassageItem {
  id: string;
  title: string;
  language: string;
  text: string;
  difficulty: "B" | "E" | "M" | "H";
  date: string;
  special: boolean;
}

export interface ExamTypingSession {
  step: ExamTypingStep;
  selectedLanguage: string;
  selectedDate: string;
  specialMode: boolean;
  selectedPassage: PassageItem | null;
  durationMinutes: number;
  inputLimit: number;
  typedText: string;
  backspaceCount: number;
  startedAt: number | null;
  remainingSeconds: number;
  timeTakenSeconds: number;
  speedByAllottedTime: boolean;
  detailedComparison: boolean;
}

export function configFromExamPattern(pattern: ExamPattern): ExamConfig {
  const isHindiOnly = /hindi/i.test(pattern.language) && !/english/i.test(pattern.language);
  const isEnglishOnly = /english/i.test(pattern.language) && !/hindi/i.test(pattern.language);
  const languages = isHindiOnly
    ? ["Hindi - Krutidev", "Hindi - Mangal Inscript"]
    : isEnglishOnly
      ? ["English"]
      : /punjabi/i.test(pattern.language)
        ? ["English", "Punjabi"]
        : ["English", "Hindi - Krutidev", "Hindi - Mangal Inscript"];
  const limitMatch = `${pattern.note} ${pattern.speed}`.match(/(\d[\d,]*)\s*(words?|keys?)/i);
  const inputType: ExamInputType = limitMatch && /words?/i.test(limitMatch[2]) ? "Words" : "Characters";
  const inputLimit = limitMatch
    ? Number(limitMatch[1].replace(/,/g, ""))
    : inputType === "Words"
      ? 350
      : 4000;
  const speedMatch = pattern.speed.match(/(\d+)\s*WPM/i);
  const defaultSpeed = isHindiOnly ? pattern.minSpeedHindi : pattern.minSpeedEnglish;
  const minimumSpeed = defaultSpeed ?? (speedMatch ? Number(speedMatch[1]) : 35);
  const categoryLabels: Record<ExamPattern["category"], ExamCategoryLabel> = {
    central: "Central",
    railway: "Railway",
    court: "High Court",
    state: "State",
    institute: "Government Institute",
    police: "Police & Paramilitary",
  };
  const languageText = languages.join(", ");

  return {
    slug: pattern.id,
    title: pattern.name,
    category: categoryLabels[pattern.category],
    languages,
    defaultDurationMinutes: pattern.duration,
    inputType,
    inputLimit,
    minGrossSpeedWpm: minimumSpeed,
    minNetSpeedWpm: minimumSpeed,
    allowedErrorPercentage: 5,
    instructions: [
      `Type the passage in ${languageText}. This practice configuration uses ${inputLimit} ${inputType.toLowerCase()} as its input limit.`,
      "Gross WPM is calculated as the number of words typed divided by the selected time in minutes; one word is treated as five keystrokes.",
      `The selected test duration is ${pattern.duration} minutes. The test submits automatically when the timer reaches zero.`,
      "Use one space between words and follow the punctuation and spacing shown in the passage.",
      inputType === "Words"
        ? `The spacebar is locked after the ${inputLimit}-word input limit is reached.`
        : `Typing stops when the ${inputLimit}-character input limit is reached.`,
      "These are practice settings. Always verify the applicable recruitment notification for official qualifying standards.",
    ],
  };
}

export const EXAM_TYPING_CONFIG_OVERRIDES: Record<string, Partial<ExamConfig>> = {
  dhc_pa_spa_eng: {
    title: "Delhi High Court PA/SPA English Typing (DHC)",
    languages: ["English"],
    inputType: "Characters",
    inputLimit: 4000,
    minGrossSpeedWpm: 40,
    minNetSpeedWpm: 40,
    allowedErrorPercentage: 5,
  },
  uppsc_hindi_co: {
    title: "UPPSC Hindi Computer Operator Grade B",
    languages: ["Hindi - Krutidev", "Hindi - Mangal Inscript"],
    inputType: "Words",
    inputLimit: 350,
    minGrossSpeedWpm: 35,
    minNetSpeedWpm: 30,
    allowedErrorPercentage: 5,
  },
};
