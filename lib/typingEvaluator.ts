export type DiffTokenStatus = "matched" | "wrong" | "omitted" | "extra";

export interface DiffToken {
  original: string;
  typed: string;
  status: DiffTokenStatus;
}

export interface TypingMetrics {
  keystrokes: number;
  totalWords: number;
  wrongWords: number;
  mistakesAllowed: number;
  errorPercentage: number;
  grossWpm: number;
  netWpm: number;
  accuracy: number;
  qualified: boolean;
  comparison: DiffToken[];
}

export interface TypingEvaluationOptions {
  elapsedSeconds: number;
  allottedSeconds: number;
  speedByAllottedTime: boolean;
  allowedErrorPercentage: number;
  minGrossSpeedWpm: number;
  minNetSpeedWpm: number;
}

function wordsOf(text: string): string[] {
  const normalized = text.trim();
  return normalized ? normalized.split(/\s+/) : [];
}

export function calculateWordDiff(originalText: string, typedText: string): DiffToken[] {
  const original = wordsOf(originalText);
  const typed = wordsOf(typedText);
  const rows = original.length + 1;
  const cols = typed.length + 1;
  const table = Array.from({ length: rows }, () => new Uint32Array(cols));

  for (let i = original.length - 1; i >= 0; i -= 1) {
    for (let j = typed.length - 1; j >= 0; j -= 1) {
      table[i][j] = original[i] === typed[j]
        ? table[i + 1][j + 1] + 1
        : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }

  const tokens: DiffToken[] = [];
  let i = 0;
  let j = 0;
  while (i < original.length && j < typed.length) {
    if (original[i] === typed[j]) {
      tokens.push({ original: original[i], typed: typed[j], status: "matched" });
      i += 1;
      j += 1;
      continue;
    }

    const unmatchedOriginal: string[] = [];
    const unmatchedTyped: string[] = [];
    while (
      i < original.length &&
      j < typed.length &&
      original[i] !== typed[j]
    ) {
      if (table[i + 1][j] >= table[i][j + 1]) {
        unmatchedOriginal.push(original[i]);
        i += 1;
      } else {
        unmatchedTyped.push(typed[j]);
        j += 1;
      }
    }
    if (i === original.length) {
      while (j < typed.length) {
        unmatchedTyped.push(typed[j]);
        j += 1;
      }
    } else if (j === typed.length) {
      while (i < original.length) {
        unmatchedOriginal.push(original[i]);
        i += 1;
      }
    }
    const paired = Math.min(unmatchedOriginal.length, unmatchedTyped.length);
    for (let k = 0; k < paired; k += 1) {
      tokens.push({ original: unmatchedOriginal[k], typed: unmatchedTyped[k], status: "wrong" });
    }
    for (let k = paired; k < unmatchedOriginal.length; k += 1) {
      tokens.push({ original: unmatchedOriginal[k], typed: "", status: "omitted" });
    }
    for (let k = paired; k < unmatchedTyped.length; k += 1) {
      tokens.push({ original: "", typed: unmatchedTyped[k], status: "extra" });
    }
  }

  while (i < original.length) {
    tokens.push({ original: original[i], typed: "", status: "omitted" });
    i += 1;
  }
  while (j < typed.length) {
    tokens.push({ original: "", typed: typed[j], status: "extra" });
    j += 1;
  }

  return tokens;
}

export function evaluateTyping(
  originalText: string,
  typedText: string,
  options: TypingEvaluationOptions,
): TypingMetrics {
  const comparison = calculateWordDiff(originalText, typedText);
  const typedWords = wordsOf(typedText);
  const wrongWords = comparison.filter((token) => token.status !== "matched").length;
  const elapsed = options.speedByAllottedTime
    ? options.allottedSeconds
    : Math.max(options.elapsedSeconds, 1);
  const minutes = Math.max(elapsed / 60, 1 / 60);
  const totalWords = typedWords.length;
  const grossWpm = totalWords / minutes;
  const netWpm = Math.max(0, grossWpm - wrongWords / minutes);
  const mistakesAllowed = Math.floor(totalWords * options.allowedErrorPercentage / 100);
  const errorPercentage = totalWords
    ? wrongWords / totalWords * 100
    : wrongWords > 0
      ? 100
      : 0;
  const accuracy = totalWords ? Math.max(0, (totalWords - wrongWords) / totalWords * 100) : 0;

  return {
    keystrokes: typedText.length,
    totalWords,
    wrongWords,
    mistakesAllowed,
    errorPercentage,
    grossWpm,
    netWpm,
    accuracy,
    qualified:
      grossWpm >= options.minGrossSpeedWpm &&
      netWpm >= options.minNetSpeedWpm &&
      wrongWords <= mistakesAllowed,
    comparison,
  };
}
