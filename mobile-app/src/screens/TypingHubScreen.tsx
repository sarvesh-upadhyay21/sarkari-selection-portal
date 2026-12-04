import React, { useEffect, useMemo, useRef, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import {
  calculateTestStats,
  ExamPattern,
  examPatterns,
  formatTime,
  Language,
  sampleParagraphs,
  tutorLessons,
  TutorType,
} from "../data/typingData";
import { COLORS } from "../theme";
import AnimatedKeyboardMobile from "../components/AnimatedKeyboardMobile";
import { CarRaceMobile, ConverterTranslatorMobile, TankGameMobile } from "../components/TypingGamesMobile";

type TypingSubView = "hub" | "test" | "tutor" | "exam" | "tank" | "race" | "tools";

const SUB_TABS: Array<{ id: TypingSubView; label: string }> = [
  { id: "hub", label: "RV Typing" },
  { id: "test", label: "Typing Test" },
  { id: "tutor", label: "Typing Tutor" },
  { id: "exam", label: "Exam Mode" },
  { id: "tank", label: "Tank Game" },
  { id: "race", label: "Car Race" },
  { id: "tools", label: "Converter" },
];

export default function TypingHubScreen() {
  const [view, setView] = useState<TypingSubView>("hub");

  // Typing Test state
  const [lang, setLang] = useState<Language>("english");
  const [durationMin, setDurationMin] = useState<number>(5);
  const [timeLeft, setTimeLeft] = useState<number>(300);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [typed, setTyped] = useState("");
  const [activeExam, setActiveExam] = useState<ExamPattern | null>(null);
  const [showHands, setShowHands] = useState(true);

  // Tutor state
  const [tutorType, setTutorType] = useState<TutorType>("english");
  const [lessonIdx, setLessonIdx] = useState(0);
  const [tutorInput, setTutorInput] = useState("");

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const passage = sampleParagraphs[lang];

  useEffect(() => {
    if (started && !finished && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            setStarted(false);
            setFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [started, finished, timeLeft]);

  const elapsedSec = durationMin * 60 - timeLeft;
  const liveStats = useMemo(
    () => calculateTestStats(passage, typed, Math.max(1, elapsedSec)),
    [passage, typed, elapsedSec]
  );

  const resetTest = (nextLang = lang, nextMin = durationMin, exam: ExamPattern | null = null) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setLang(nextLang);
    setDurationMin(nextMin);
    setTimeLeft(nextMin * 60);
    setStarted(false);
    setFinished(false);
    setTyped("");
    setActiveExam(exam);
  };

  const currentLesson = tutorLessons[tutorType][lessonIdx] || tutorLessons.english[0];

  return (
    <View style={styles.container}>
      {/* Sub-navigation bar */}
      <View style={styles.topStrip}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.subNav}>
          {SUB_TABS.map((t) => {
            const active = view === t.id;
            return (
              <TouchableOpacity
                key={t.id}
                onPress={() => setView(t.id)}
                style={[styles.subTab, active && styles.subTabActive]}
              >
                <Text style={[styles.subTabText, active && styles.subTabTextActive]}>{t.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        {/* HUB */}
        {view === "hub" && (
          <View style={{ gap: 12 }}>
            <View style={styles.rvHero}>
              <Text style={styles.rvBadge}>RV TYPING</Text>
              <Text style={styles.rvTitle}>RV Typing — Complete Practice Suite</Text>
              <Text style={styles.rvSub}>
                Typing Tests (up to 30m), Animated Finger Tutor, Govt Exam Simulator, Tank Game, Car Race &amp; Converters.
              </Text>
              <TouchableOpacity onPress={() => setView("test")} style={styles.rvCta}>
                <Ionicons name="play" size={16} color={COLORS.primaryDark} />
                <Text style={styles.rvCtaText}>Start Typing Test Now</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.hubGrid}>
              {[
                { id: "test" as TypingSubView, title: "Typing Test", desc: "English, Hindi (30m), Punjabi & Marathi", icon: "speedometer", color: COLORS.primaryBright },
                { id: "tutor" as TypingSubView, title: "Typing Tutor", desc: "Animated Keyboard & Hand Finger Guide", icon: "hand-left", color: COLORS.emerald },
                { id: "exam" as TypingSubView, title: "Exam Simulator", desc: "SSC, RRB, High Court & Police Patterns", icon: "school", color: COLORS.orange },
                { id: "tank" as TypingSubView, title: "Tank Defender", desc: "Destroy enemy tanks with fast typing", icon: "shield", color: COLORS.rose },
                { id: "race" as TypingSubView, title: "Car Race Game", desc: "Beat AI racers with live WPM turbo", icon: "car-sport", color: COLORS.purple },
                { id: "tools" as TypingSubView, title: "Converter & Translator", desc: "KrutiDev to Unicode & Hindi Translate", icon: "swap-horizontal", color: COLORS.cyan },
              ].map((item) => (
                <TouchableOpacity key={item.id} onPress={() => setView(item.id)} style={styles.hubCard}>
                  <View style={[styles.hubIcon, { backgroundColor: `${item.color}18` }]}>
                    <Ionicons name={item.icon} size={20} color={item.color} />
                  </View>
                  <Text style={styles.hubCardTitle}>{item.title}</Text>
                  <Text style={styles.hubCardDesc}>{item.desc}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* TYPING TEST */}
        {view === "test" && (
          <View style={styles.card}>
            <View style={styles.testHeaderRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{activeExam ? activeExam.name : "Interactive Typing Test"}</Text>
                <Text style={styles.cardSub}>{activeExam ? activeExam.speed : "Neat passage view • Live WPM & accuracy"}</Text>
              </View>
              <TouchableOpacity onPress={() => setShowHands((v) => !v)} style={styles.handsToggle}>
                <Text style={styles.handsToggleText}>{showHands ? "Hands: ON" : "Hands: OFF"}</Text>
              </TouchableOpacity>
            </View>

            {/* Language & Duration selectors */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
              {(["english", "hindi", "punjabi", "marathi"] as Language[]).map((l) => (
                <TouchableOpacity
                  key={l}
                  onPress={() => resetTest(l, durationMin, null)}
                  style={[styles.chip, lang === l && styles.chipActive]}
                >
                  <Text style={[styles.chipText, lang === l && styles.chipTextActive]}>{l.toUpperCase()}</Text>
                </TouchableOpacity>
              ))}
              {[1, 5, 10, 15, 30].map((m) => (
                <TouchableOpacity
                  key={m}
                  onPress={() => resetTest(lang, m, null)}
                  style={[styles.chip, durationMin === m && styles.chipAmber]}
                >
                  <Text style={[styles.chipText, durationMin === m && { color: COLORS.primaryDark }]}>{m}m</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Stats Row */}
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>TIME</Text>
                <Text style={styles.statValue}>{formatTime(timeLeft)}</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>WPM</Text>
                <Text style={styles.statValue}>{liveStats.netWpm}</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>ACCURACY</Text>
                <Text style={[styles.statValue, { color: COLORS.emerald }]}>{liveStats.accuracy}%</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>ERRORS</Text>
                <Text style={[styles.statValue, { color: COLORS.rose }]}>{liveStats.errors}</Text>
              </View>
            </View>

            {/* Passage Display */}
            <View style={styles.passageCard}>
              <Text style={styles.passageText}>
                {passage.split("").map((ch, idx) => {
                  let color = COLORS.textMuted;
                  let bg = "transparent";
                  if (idx < typed.length) {
                    color = typed[idx] === ch ? COLORS.emerald : COLORS.rose;
                    bg = typed[idx] === ch ? "#dcfce7" : "#ffe4e6";
                  } else if (idx === typed.length) {
                    color = COLORS.primaryDark;
                    bg = COLORS.accentAmber;
                  }
                  return (
                    <Text key={idx} style={{ color, backgroundColor: bg, fontWeight: idx <= typed.length ? "800" : "500" }}>
                      {ch}
                    </Text>
                  );
                })}
              </Text>
            </View>

            <TextInput
              value={typed}
              onChangeText={(val) => {
                if (!started && !finished) setStarted(true);
                setTyped(val);
              }}
              editable={!finished}
              multiline
              placeholder="Tap here and start typing..."
              style={styles.typingInput}
            />

            <View style={{ flexDirection: "row", gap: 8 }}>
              <TouchableOpacity
                onPress={() => {
                  setStarted(false);
                  setFinished(true);
                }}
                style={[styles.actionBtn, { backgroundColor: COLORS.emerald, flex: 1 }]}
              >
                <Text style={styles.actionBtnText}>Finish &amp; Result</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => resetTest(lang, durationMin, activeExam)}
                style={[styles.actionBtn, { backgroundColor: COLORS.primary }]}
              >
                <Text style={styles.actionBtnText}>Reset</Text>
              </TouchableOpacity>
            </View>

            {finished && (
              <View style={styles.resultBox}>
                <Text style={styles.resultTitle}>Scorecard: {liveStats.netWpm} Net WPM • {liveStats.accuracy}% Accuracy</Text>
                <Text style={styles.resultMeta}>
                  Gross WPM: {liveStats.grossWpm} • Words: {liveStats.wordsTyped} • Errors: {liveStats.errors}
                </Text>
              </View>
            )}

            {showHands && (
              <AnimatedKeyboardMobile targetChar={passage[typed.length] || " "} showHindi={lang === "hindi"} />
            )}
          </View>
        )}

        {/* TYPING TUTOR */}
        {view === "tutor" && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Step-by-Step Typing Tutor</Text>
            <View style={{ flexDirection: "row", gap: 6 }}>
              {(["english", "krutidev", "mangal"] as TutorType[]).map((t) => (
                <TouchableOpacity
                  key={t}
                  onPress={() => {
                    setTutorType(t);
                    setLessonIdx(0);
                    setTutorInput("");
                  }}
                  style={[styles.chip, tutorType === t && styles.chipActive]}
                >
                  <Text style={[styles.chipText, tutorType === t && styles.chipTextActive]}>{t.toUpperCase()}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
              {tutorLessons[tutorType].map((les, idx) => (
                <TouchableOpacity
                  key={les.title}
                  onPress={() => {
                    setLessonIdx(idx);
                    setTutorInput("");
                  }}
                  style={[styles.chip, lessonIdx === idx && styles.chipAmber]}
                >
                  <Text style={[styles.chipText, lessonIdx === idx && { color: COLORS.primaryDark }]}>
                    {les.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.passageCard}>
              <Text style={[styles.passageText, { fontSize: 17, textAlign: "center" }]}>
                {currentLesson.prompt.split("").map((ch, idx) => {
                  let color = COLORS.textMuted;
                  let bg = "transparent";
                  if (idx < tutorInput.length) {
                    color = tutorInput[idx] === ch ? COLORS.emerald : COLORS.rose;
                    bg = tutorInput[idx] === ch ? "#dcfce7" : "#ffe4e6";
                  } else if (idx === tutorInput.length) {
                    color = COLORS.primaryDark;
                    bg = COLORS.accentAmber;
                  }
                  return (
                    <Text key={idx} style={{ color, backgroundColor: bg, fontWeight: "800" }}>
                      {ch}
                    </Text>
                  );
                })}
              </Text>
            </View>

            <TextInput
              value={tutorInput}
              onChangeText={setTutorInput}
              placeholder="Practice the lesson keys here..."
              style={styles.typingInput}
            />

            <AnimatedKeyboardMobile
              targetChar={currentLesson.prompt[tutorInput.length] || " "}
              showHindi={tutorType === "mangal"}
            />
          </View>
        )}

        {/* EXAM MODE */}
        {view === "exam" && (
          <View style={{ gap: 10 }}>
            {examPatterns.map((pattern) => (
              <View key={pattern.id} style={styles.card}>
                <Text style={styles.cardTitle}>{pattern.name}</Text>
                <Text style={styles.cardSub}>
                  {pattern.duration} min • {pattern.speed} • {pattern.font}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    resetTest("english", pattern.duration, pattern);
                    setView("test");
                  }}
                  style={[styles.actionBtn, { backgroundColor: COLORS.primaryBright, marginTop: 4 }]}
                >
                  <Text style={styles.actionBtnText}>Launch Exam Simulation →</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {view === "tank" && <TankGameMobile />}
        {view === "race" && <CarRaceMobile />}
        {view === "tools" && <ConverterTranslatorMobile />}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  topStrip: { backgroundColor: COLORS.primaryDark, paddingVertical: 8, paddingHorizontal: 10 },
  subNav: { gap: 6 },
  subTab: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 99, backgroundColor: "rgba(255,255,255,0.1)" },
  subTabActive: { backgroundColor: COLORS.accentAmber },
  subTabText: { color: "#e2e8f0", fontSize: 12, fontWeight: "800" },
  subTabTextActive: { color: COLORS.primaryDark, fontWeight: "900" },
  body: { padding: 14, gap: 12, paddingBottom: 24 },
  rvHero: { backgroundColor: COLORS.primary, borderRadius: 18, padding: 16, gap: 8 },
  rvBadge: { color: COLORS.accentAmber, fontSize: 11, fontWeight: "900", letterSpacing: 1 },
  rvTitle: { color: "#ffffff", fontSize: 21, fontWeight: "900" },
  rvSub: { color: "#dbeafe", fontSize: 12, lineHeight: 18 },
  rvCta: {
    marginTop: 4,
    backgroundColor: COLORS.accentAmber,
    paddingVertical: 11,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  rvCtaText: { color: COLORS.primaryDark, fontWeight: "900", fontSize: 13 },
  hubGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  hubCard: {
    width: "48.5%",
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
  },
  hubIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  hubCardTitle: { fontSize: 14, fontWeight: "900", color: COLORS.primaryDark },
  hubCardDesc: { fontSize: 11, color: COLORS.textMuted, lineHeight: 15 },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  testHeaderRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  cardTitle: { fontSize: 16, fontWeight: "900", color: COLORS.primaryDark },
  cardSub: { fontSize: 11, color: COLORS.textMuted },
  handsToggle: {
    backgroundColor: "#fef3c7",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#fcd34d",
  },
  handsToggleText: { fontSize: 11, fontWeight: "900", color: COLORS.primaryDark },
  chip: { backgroundColor: "#f1f5f9", paddingHorizontal: 11, paddingVertical: 6, borderRadius: 99 },
  chipActive: { backgroundColor: COLORS.primaryBright },
  chipAmber: { backgroundColor: COLORS.accentAmber },
  chipText: { fontSize: 11, fontWeight: "800", color: COLORS.textMuted },
  chipTextActive: { color: "#ffffff" },
  statsRow: { flexDirection: "row", gap: 6 },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.bg,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statLabel: { fontSize: 9, fontWeight: "800", color: COLORS.textSubtle },
  statValue: { fontSize: 16, fontWeight: "900", color: COLORS.primaryDark, marginTop: 2 },
  passageCard: {
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1.5,
    borderColor: "#dbeafe",
  },
  passageText: { fontSize: 15, lineHeight: 24, color: COLORS.text },
  typingInput: {
    borderWidth: 1.5,
    borderColor: "#93c5fd",
    borderRadius: 12,
    padding: 12,
    minHeight: 72,
    textAlignVertical: "top",
    fontSize: 14,
    backgroundColor: "#ffffff",
  },
  actionBtn: { paddingVertical: 11, paddingHorizontal: 16, borderRadius: 10, alignItems: "center" },
  actionBtnText: { color: "#ffffff", fontWeight: "900", fontSize: 13 },
  resultBox: { backgroundColor: COLORS.emeraldLight, padding: 12, borderRadius: 12 },
  resultTitle: { fontSize: 14, fontWeight: "900", color: COLORS.emerald },
  resultMeta: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
});
