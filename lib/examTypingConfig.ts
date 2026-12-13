import { examParagraphTemplates, examPatterns, sampleParagraphs } from "@/lib/typingData";
import {
  configFromExamPattern,
  EXAM_TYPING_CONFIG_OVERRIDES,
  type ExamConfig,
  type PassageItem,
} from "@/lib/examTypingTypes";

export type { ExamConfig, ExamTypingSession, PassageItem } from "@/lib/examTypingTypes";

export const examTypingConfigs: ExamConfig[] = examPatterns.map((pattern) => ({
  ...configFromExamPattern(pattern),
  ...EXAM_TYPING_CONFIG_OVERRIDES[pattern.id],
}));

export function getExamTypingConfig(slug: string): ExamConfig | undefined {
  return examTypingConfigs.find((exam) => exam.slug === slug);
}

export function getDailyPassages(date: string): PassageItem[] {
  return [
    {
      id: `daily-en-${date}`,
      title: "Public Service and Digital Records",
      language: "English",
      text: examParagraphTemplates.english,
      difficulty: "E",
      date,
      special: false,
    },
    {
      id: `daily-hi-${date}`,
      title: "कार्यालयी कार्य और डिजिटल अभिलेख",
      language: "Hindi",
      text: examParagraphTemplates.hindi,
      difficulty: "M",
      date,
      special: false,
    },
    {
      id: `daily-en-practice-${date}`,
      title: "Consistent Practice and Accuracy",
      language: "English",
      text: sampleParagraphs.english,
      difficulty: "B",
      date,
      special: false,
    },
    {
      id: `daily-hi-practice-${date}`,
      title: "नियमित अभ्यास और शुद्धता",
      language: "Hindi",
      text: sampleParagraphs.hindi,
      difficulty: "E",
      date,
      special: false,
    },
    {
      id: `daily-pa-practice-${date}`,
      title: "Punjabi Typing Practice",
      language: "Punjabi",
      text: sampleParagraphs.punjabi,
      difficulty: "E",
      date,
      special: false,
    },
  ];
}

export const SPECIAL_PASSAGES: PassageItem[] = [
  {
    id: "special-sci-43158",
    title: "SCI JCA - DRT Execution Beyond Territorial",
    language: "English",
    text: "A court exercising jurisdiction over a matter must consider the applicable statute, the record of proceedings, and the relief sought by the parties. An order passed in execution may require recognition beyond the territorial limits of the court that issued it. The procedure must remain fair, transparent, and consistent with the principles of natural justice. Every party should receive a reasonable opportunity to present relevant documents and address the questions that arise. Accurate records assist the court in determining the facts and applying the law to the circumstances of the case.",
    difficulty: "H",
    date: "",
    special: true,
  },
  {
    id: "special-admin-2041",
    title: "Administrative Correspondence and Public Records",
    language: "English",
    text: examParagraphTemplates.english,
    difficulty: "M",
    date: "",
    special: true,
  },
  {
    id: "special-hindi-uppsc-350",
    title: "कार्यालयी हिंदी और प्रशासन",
    language: "Hindi",
    text: examParagraphTemplates.hindi,
    difficulty: "M",
    date: "",
    special: true,
  },
  {
    id: "special-punjabi-records",
    title: "Punjabi Public Records",
    language: "Punjabi",
    text: sampleParagraphs.punjabi,
    difficulty: "M",
    date: "",
    special: true,
  },
];
