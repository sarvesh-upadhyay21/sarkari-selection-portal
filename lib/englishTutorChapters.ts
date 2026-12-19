export interface TutorChapter {
  id: string;
  title: string;
  subtitle: string;
  level: "beginner" | "advance";
  text: string;
}

export const BEGINNER_CHAPTERS: TutorChapter[] = [
  {
    id: "ch-1",
    title: "Learning Chapter 1",
    subtitle: "Home Row Base Keys (A S D F  J K L ;)",
    level: "beginner",
    text: "asdf jkl; asdf jkl; a s d f j k l ; asdf jkl; fdsa ;lkj asdf jkl; aa ss dd ff jj kk ll ;; asdf jkl; fdsa ;lkj asdfg hjkl; asdf jkl; dad sad fad lad all fall ask flask",
  },
  {
    id: "ch-2",
    title: "Learning Chapter 2",
    subtitle: "Home Row Center Reach (G & H Keys)",
    level: "beginner",
    text: "asdfg hjkl; fgf jhj fgf jhj g h g h asdfg hjkl; gag hag jag lag flag glad half hall glass dash flash gash lash had lad sad fad ask jak kal",
  },
  {
    id: "ex-1-2",
    title: "Exercise of Chapter 1 & 2",
    subtitle: "Home Row Mastery Word Drill",
    level: "beginner",
    text: "kadd lad lad akk aff alf kalf jalf alf salf fals salad salad kalas kalas half half flag flag flask flask glad glad lakh lakh dhak dhak khad khad kalf aff dada sada dasa kada lada dasa ads sadd aa lala lafa lasa laa laa ala a dada daka lada sada flash flash kgf kgf gk gk; gk; hg hg; hg; lg lg; l;g l;g all all",
  },
  {
    id: "ch-3",
    title: "Learning Chapter 3",
    subtitle: "Top Row Left & Right (Q W E R T  Y U I O P)",
    level: "beginner",
    text: "qwer tyui op qwer uiop qwer tyui op qq ww ee rr tt yy uu ii oo pp qwert yuiop trewq poiuyt type quite wire tire pure your trip quit port",
  },
  {
    id: "ch-4",
    title: "Learning Chapter 4",
    subtitle: "Top Row & Home Row Combination",
    level: "beginner",
    text: "qa ws ed rf tg yh uj ik ol p; aq sw de fr gt hy ju ki lo ;p fast last past just dust rust post host lost list fist gift lift shift",
  },
  {
    id: "ex-3-4",
    title: "Exercise of Chapter 3 & 4",
    subtitle: "Top + Home Row Word Drill",
    level: "beginner",
    text: "the quick red fox jumps high over the tall wall while quiet owls watch from the old oak tree top right side file edit view help start test",
  },
  {
    id: "ch-5",
    title: "Learning Chapter 5",
    subtitle: "Bottom Row Keys (Z X C V B  N M , . /)",
    level: "beginner",
    text: "zxcv bnm, ./ zxcv bnm, ./ zz xx cc vv bb nn mm ,, .. // zxcvb nm,./ az sx dc fv gb hn jm k, l. ;/ van man can ban pan ran fan tan",
  },
  {
    id: "ch-6",
    title: "Learning Chapter 6",
    subtitle: "Capital Letters, Shift & Number Row",
    level: "beginner",
    text: "Asdf Jkl; Qwer Uiop Zxcv Bnm 12345 67890 10 20 30 40 50 60 70 80 90 India Delhi Mumbai SSC CGL CHSL RRB NTPC Exam Date 2026",
  },
  {
    id: "ex-5-6",
    title: "Exercise of Chapter 5 & 6",
    subtitle: "Bottom Row, Shift & Numbers Drill",
    level: "beginner",
    text: "Zero errors in typing can boost your exam score by 100 percent. Practice Z, X, C, V, B, N, M with Shift keys daily for 30 minutes.",
  },
  {
    id: "ex-all",
    title: "EXERCISE OF ALL",
    subtitle: "Complete A-Z & Punctuation Mastery",
    level: "beginner",
    text: "The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs. Regular practice of all 26 letters builds strong muscle memory, high accuracy above 95%, and effortless typing speed for government exams.",
  },
];

export const ADVANCE_CHAPTERS: TutorChapter[] = [
  {
    id: "adv-1",
    title: "Advance Chapter 1: Speed Builder",
    subtitle: "High-Frequency English Words & Rhythm",
    level: "advance",
    text: "Typing speed comes naturally when accuracy becomes a habit. Keep your eyes fixed on the screen and let your fingers glide over the home row keys without looking down at the keyboard. Consistent daily practice builds strong muscle memory and reduces unwanted errors during government skill tests.",
  },
  {
    id: "adv-2",
    title: "Advance Chapter 2: SSC & Railway Passage",
    subtitle: "Official Exam Style Paragraph",
    level: "advance",
    text: "Public administration relies on transparent communication, accurate record keeping, and timely delivery of citizen services. Candidates appearing for clerical and assistant skill tests must demonstrate both speed and precision while transcribing official passages within the allotted time limit.",
  },
  {
    id: "adv-3",
    title: "Advance Chapter 3: Numbers & Symbols",
    subtitle: "Alphanumeric & Punctuation Fluency",
    level: "advance",
    text: "In 2026, over 45,000 vacancies were notified across SSC, Railways (RRB), Banking, and State Secretariats. Candidates must achieve 35 WPM in English (1750 keystrokes in 10 minutes) with at least 95% accuracy to qualify for the final merit list.",
  },
  {
    id: "adv-4",
    title: "Advance Chapter 4: Long Endurance Drill",
    subtitle: "Sustained 5-10 Minute Speed Practice",
    level: "advance",
    text: "Excellence in keyboarding is not achieved overnight; it is the result of disciplined posture, relaxed wrists, and steady keystrokes. Sit straight with your elbows at a ninety degree angle, curve your fingers gently over ASDF and JKL;, and return to the base row after every reach.",
  },
];
