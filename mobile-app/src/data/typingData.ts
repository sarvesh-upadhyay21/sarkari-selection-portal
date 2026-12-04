export type Language = "english" | "hindi" | "punjabi" | "marathi";
export type TutorType = "english" | "krutidev" | "mangal";

export interface IPortalItem {
  title: string;
  slug?: string;
  officialUrl?: string;
  url?: string;
  date?: string;
}

export interface ISarkariCategories {
  result: IPortalItem[];
  admitCard: IPortalItem[];
  latestJob: IPortalItem[];
  answerKey: IPortalItem[];
  syllabus: IPortalItem[];
  admission: IPortalItem[];
  important: IPortalItem[];
  outsourcing: IPortalItem[];
  certificate: IPortalItem[];
}

export interface PostDetailData {
  slug: string;
  boardName: string;
  postTitle: string;
  shortDetails: string;
  importantDates: Array<{ label: string; value: string }>;
  applicationFee: Array<{ category: string; fee: string }>;
  ageLimit?: {
    minAge?: string;
    maxAge?: string;
    asOfDate?: string;
    relaxationRules?: string;
  };
  totalPostsSummary?: string;
  vacancyDetails: Array<{ postName: string; totalPost: string; eligibility: string }>;
  howToFill: string[];
  importantLinks: Array<{ title: string; url: string; actionText?: string }>;
}

export interface CalendarEventItem {
  slug: string;
  title: string;
  boardName: string;
  type: "last-date" | "admit-card" | "exam-date" | "result";
  dateLabel: string;
  dateValue: string;
}

export interface ExamPattern {
  id: string;
  name: string;
  category: "central" | "railway" | "court" | "state" | "institute" | "police";
  duration: number;
  speed: string;
  language: string;
  font: string;
  note: string;
  minSpeedEnglish?: number;
  minSpeedHindi?: number;
}

export interface TestStats {
  correctChars: number;
  errors: number;
  wordsTyped: number;
  grossWpm: number;
  netWpm: number;
  accuracy: number;
  elapsedSec: number;
}

export const sampleParagraphs: Record<Language, string> = {
  english:
    "Typing speed is an essential asset in the modern digital era. Whether you are working in a corporate office or preparing for government competitive examinations, having good speed and accuracy saves enormous time and increases productivity. Consistent daily practice on structured paragraphs builds keyboard muscle memory effortlessly.",
  hindi:
    "कंप्यूटर पर हिंदी टाइपिंग आज के समय में सरकारी और गैर-सरकारी नौकरियों के लिए एक अत्यंत महत्वपूर्ण कौशल बन चुका है। नियमित अभ्यास से आपकी गति और शुद्धता दोनों में सुधार होता है।",
  punjabi:
    "ਪੰਜਾਬੀ ਟਾਈਪਿੰਗ ਸਿੱਖਣਾ ਬਹੁਤ ਆਸਾਨ ਹੈ ਜਦੋਂ ਤੁਹਾਡੇ ਕੋਲ ਸਹੀ ਟੂਲ ਅਤੇ ਨਿਯਮਤ ਅਭਿਆਸ ਹੋਵੇ। ਰੋਜ਼ਾਨਾ ਅਭਿਆਸ ਨਾਲ ਗਤੀ ਵਧਦੀ ਹੈ।",
  marathi:
    "मराठी टायपिंग कौशल्य आजच्या डिजिटल युगात अत्यंत महत्त्वाचे आहे. नियमित सरावाने टायपिंगचा वेग आणि अचूकता दोन्ही वाढवता येतात.",
};

export const tutorLessons: Record<TutorType, Array<{ title: string; prompt: string }>> = {
  english: [
    { title: "Lesson 1: Home Row (ASDF JKL;)", prompt: "asdf jkl; asdf jkl; fjdk slaj" },
    { title: "Lesson 2: Home Row Words", prompt: "all fall ask sad lad dad flask salad" },
    { title: "Lesson 3: Top Row (QWER UIOP)", prompt: "qwer uiop qwer uiop tree pure wire" },
    { title: "Lesson 4: Bottom Row (ZXCV BNM,)", prompt: "zxcv bnm, zxcv bnm, calm cave move" },
    { title: "Lesson 5: Full Keyboard Flow", prompt: "quick brown fox jumps over lazy dog" },
  ],
  krutidev: [
    { title: "Lesson 1: KrutiDev Home Row", prompt: "k s h a d f j l ; k s h a" },
    { title: "Lesson 2: Matra Practice", prompt: "Hkkjr Ldwy dkyst ljdkjh ijh{kk" },
    { title: "Lesson 3: Word Flow", prompt: "ljdkjh p;u ijh{kk vH;kl" },
  ],
  mangal: [
    { title: "Lesson 1: Mangal Inscript Home", prompt: "ो े ् ि ु प र क त च" },
    { title: "Lesson 2: Common Hindi Words", prompt: "भारत सरकार परीक्षा चयन अभ्यास" },
    { title: "Lesson 3: Office Sentences", prompt: "नियमित टाइपिंग अभ्यास से गति बढ़ती है।" },
  ],
};

export const examPatterns: ExamPattern[] = [
  {
    id: "ssc_chsl",
    name: "SSC CHSL – LDC / JSA",
    category: "central",
    duration: 10,
    speed: "35 WPM English / 30 WPM Hindi",
    language: "English / Hindi",
    font: "Mangal / Standard",
    note: "Typing Skill Test • 10 min",
    minSpeedEnglish: 35,
    minSpeedHindi: 30,
  },
  {
    id: "ssc_cgl_dest",
    name: "SSC CGL – DEST",
    category: "central",
    duration: 15,
    speed: "2000 Key Depressions (15 min)",
    language: "English",
    font: "Computer",
    note: "Data Entry Speed Test",
    minSpeedEnglish: 27,
  },
  {
    id: "rrb_ntpc",
    name: "RRB NTPC – Typist / Clerk",
    category: "railway",
    duration: 10,
    speed: "30 WPM English / 25 WPM Hindi",
    language: "English / Hindi",
    font: "KrutiDev / Mangal",
    note: "CBTST • 10 min",
    minSpeedEnglish: 30,
    minSpeedHindi: 25,
  },
  {
    id: "delhi_hc_jja",
    name: "Delhi High Court – JJA",
    category: "court",
    duration: 10,
    speed: "40 WPM English",
    language: "English",
    font: "Computer",
    note: "High Court Typing Test",
    minSpeedEnglish: 40,
  },
  {
    id: "allahabad_hc",
    name: "Allahabad High Court – RO / ARO",
    category: "court",
    duration: 15,
    speed: "25 WPM / Post-specific",
    language: "English / Hindi",
    font: "KrutiDev / Mangal",
    note: "Computer Typing Test",
    minSpeedEnglish: 25,
  },
  {
    id: "delhi_police_hcm",
    name: "Delhi Police Head Constable (Min.)",
    category: "police",
    duration: 10,
    speed: "30 WPM English / 25 WPM Hindi",
    language: "English / Hindi",
    font: "Computer",
    note: "Police Ministerial Test",
    minSpeedEnglish: 30,
    minSpeedHindi: 25,
  },
  {
    id: "dsssb_ja_ldc",
    name: "DSSSB – Junior Assistant / LDC",
    category: "state",
    duration: 10,
    speed: "35 WPM English / 30 WPM Hindi",
    language: "English / Hindi",
    font: "Computer",
    note: "State Recruitment Skill Test",
    minSpeedEnglish: 35,
    minSpeedHindi: 30,
  },
  {
    id: "aiims_cre",
    name: "AIIMS CRE – JAA / LDC / UDC",
    category: "institute",
    duration: 10,
    speed: "35 WPM English / 30 WPM Hindi",
    language: "English / Hindi",
    font: "Computer",
    note: "Qualifying Skill Test",
    minSpeedEnglish: 35,
    minSpeedHindi: 30,
  },
];

export function getItemSlug(item: IPortalItem): string {
  if (item.slug) return item.slug;
  return item.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function calculateTestStats(targetText: string, typedText: string, elapsedSec: number): TestStats {
  let correctChars = 0;
  let errors = 0;
  for (let i = 0; i < typedText.length; i++) {
    if (i < targetText.length && typedText[i] === targetText[i]) {
      correctChars++;
    } else {
      errors++;
    }
  }
  const minutes = Math.max(elapsedSec / 60, 1 / 60);
  const grossWpm = Math.round(typedText.length / 5 / minutes);
  const netWpm = Math.max(0, Math.round((correctChars / 5 - errors) / minutes));
  const accuracy = typedText.length > 0 ? Math.round((correctChars / typedText.length) * 100) : 100;
  const wordsTyped = typedText.trim() ? typedText.trim().split(/\s+/).length : 0;
  return { correctChars, errors, wordsTyped, grossWpm, netWpm, accuracy, elapsedSec };
}

export const FALLBACK_CATEGORIES: ISarkariCategories = {
  latestJob: [
    { title: "SSC CHSL 10+2 Recruitment Online Form 2026", slug: "ssc-chsl-2026" },
    { title: "UPSC NDA 1 First Online Form 2027", slug: "upsc-nda-1-2027" },
    { title: "UPSC Combined Defence Services CDS I Online Form", slug: "upsc-cds-1" },
    { title: "UPSSSC 10+2 Inter Level Lower PCS Online Form", slug: "upsssc-inter-level" },
    { title: "Bihar BPSC AEDO Online Form 2026", slug: "bihar-bpsc-aedo-2026" },
    { title: "RRB NTPC Graduate & Under Graduate Vacancy 2026", slug: "rrb-ntpc-2026" },
  ],
  admitCard: [
    { title: "UPTET February Exam Admit Card 2026", slug: "uptet-admit-card-2026" },
    { title: "SSC CGL Tier-II Typing / DEST Admit Card", slug: "ssc-cgl-dest-admit" },
    { title: "Delhi High Court JJA Skill Test Admit Card", slug: "delhi-hc-jja-admit" },
    { title: "Railway RRB Technician Stage CBT Admit Card", slug: "rrb-tech-admit" },
  ],
  result: [
    { title: "SSC Stenographer Grade C & D Final Result 2026", slug: "ssc-steno-result" },
    { title: "Allahabad High Court RO / ARO Score Card", slug: "ahc-ro-aro-result" },
    { title: "IBPS Clerk Mains Result & Merit List", slug: "ibps-clerk-result" },
    { title: "UP Police Constable Final Selection List", slug: "up-police-result" },
  ],
  answerKey: [
    { title: "SSC GD Constable Official Answer Key 2026", slug: "ssc-gd-answer-key" },
    { title: "UPSSSC PET Revised Answer Key", slug: "upsssc-pet-answer-key" },
  ],
  syllabus: [
    { title: "SSC CHSL Typing & Tier-II Complete Syllabus PDF", slug: "ssc-chsl-syllabus" },
    { title: "RRB NTPC CBT-1 & CBTST Typing Syllabus", slug: "rrb-ntpc-syllabus" },
  ],
  admission: [
    { title: "UP B.Ed JEE Entrance Admission Form 2026", slug: "up-bed-admission" },
    { title: "CUET UG / PG National Admission Portal", slug: "cuet-admission" },
  ],
  important: [
    { title: "OTR Registration Guide for SSC, UPSC & UPPSC", slug: "otr-registration-guide" },
    { title: "Aadhaar & DigiLocker Document Verification Checklist", slug: "aadhaar-checklist" },
  ],
  outsourcing: [
    { title: "District E-Governance Computer Operator Bharti", slug: "district-computer-operator" },
  ],
  certificate: [
    { title: "NIELIT CCC & O-Level Certificate Download", slug: "ccc-certificate" },
  ],
};

export const FALLBACK_CALENDAR: CalendarEventItem[] = [
  {
    slug: "ssc-chsl-2026",
    title: "SSC CHSL 10+2 Recruitment Online Form 2026",
    boardName: "Staff Selection Commission",
    type: "last-date",
    dateLabel: "Last Date to Apply",
    dateValue: "28 Dec 2026",
  },
  {
    slug: "uptet-admit-card-2026",
    title: "UPTET Examination Admit Card 2026",
    boardName: "UPBEB",
    type: "admit-card",
    dateLabel: "Admit Card Release",
    dateValue: "Available Now",
  },
  {
    slug: "rrb-ntpc-2026",
    title: "RRB NTPC Typing Skill Test (CBTST)",
    boardName: "Railway Recruitment Board",
    type: "exam-date",
    dateLabel: "Skill Test Schedule",
    dateValue: "15 Jan 2027",
  },
  {
    slug: "ssc-steno-result",
    title: "SSC Stenographer Grade C & D Result",
    boardName: "SSC",
    type: "result",
    dateLabel: "Result Declared",
    dateValue: "02 Dec 2026",
  },
];
