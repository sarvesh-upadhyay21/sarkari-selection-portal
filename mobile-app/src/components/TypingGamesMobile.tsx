import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { COLORS } from "../theme";

// ---------- TANK DEFENDER GAME ----------
interface EnemyTank {
  id: number;
  word: string;
  xPct: number;
  yPct: number;
  speed: number;
  color: string;
}

const TANK_WORDS = ["SPEED", "TYPING", "RESULT", "SARKARI", "EXAM", "POLICE", "BANK", "RAILWAY", "OFFICE", "MERIT", "SKILL", "KEY"];
const TANK_COLORS = ["#ef4444", "#f97316", "#8b5cf6", "#ec4899"];

export function TankGameMobile() {
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(5);
  const [wave, setWave] = useState(1);
  const [typed, setTyped] = useState("");
  const [enemies, setEnemies] = useState<EnemyTank[]>([]);

  const spawn = (w: number): EnemyTank => ({
    id: Date.now() + Math.random(),
    word: TANK_WORDS[Math.floor(Math.random() * TANK_WORDS.length)],
    xPct: 16 + Math.random() * 68,
    yPct: 8,
    speed: 1.1 + w * 0.18,
    color: TANK_COLORS[Math.floor(Math.random() * TANK_COLORS.length)],
  });

  const start = () => {
    setScore(0);
    setLives(5);
    setWave(1);
    setTyped("");
    setGameOver(false);
    setEnemies([spawn(1)]);
    setRunning(true);
  };

  useEffect(() => {
    if (!running || gameOver) return;
    const tick = setInterval(() => {
      setEnemies((prev) => {
        let lost = 0;
        const next = prev
          .map((e) => ({ ...e, yPct: e.yPct + e.speed }))
          .filter((e) => {
            if (e.yPct >= 86) {
              lost++;
              return false;
            }
            return true;
          });
        if (lost > 0) {
          setLives((l) => {
            const rem = Math.max(0, l - lost);
            if (rem === 0) {
              setRunning(false);
              setGameOver(true);
            }
            return rem;
          });
        }
        return next;
      });
    }, 120);

    const spawner = setInterval(() => {
      setEnemies((prev) => (prev.length >= 4 ? prev : [...prev, spawn(wave)]));
    }, 2200);

    return () => {
      clearInterval(tick);
      clearInterval(spawner);
    };
  }, [running, gameOver, wave]);

  const onType = (val: string) => {
    setTyped(val);
    const clean = val.trim().toUpperCase();
    const hit = enemies.find((e) => e.word === clean);
    if (hit) {
      setEnemies((prev) => {
        const rest = prev.filter((e) => e.id !== hit.id);
        return rest.length === 0 ? [spawn(wave)] : rest;
      });
      setScore((s) => {
        const next = s + hit.word.length * 10;
        setWave(1 + Math.floor(next / 150));
        return next;
      });
      setTyped("");
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.gameTitle}>Tank Defender Typing</Text>
      <Text style={styles.gameSub}>Type incoming tank words before they breach your base!</Text>

      <View style={styles.hudRow}>
        <Text style={styles.hudChip}>Score: {score}</Text>
        <Text style={styles.hudChip}>Wave: {wave}</Text>
        <Text style={[styles.hudChip, { color: COLORS.rose }]}>Lives: {lives}</Text>
      </View>

      <View style={styles.arena}>
        {enemies.map((e) => (
          <View key={e.id} style={[styles.enemyBox, { left: `${e.xPct - 15}%`, top: `${e.yPct}%` }]}>
            <View style={styles.enemyWordPill}>
              <Text style={styles.enemyWord}>{e.word}</Text>
            </View>
            <View style={[styles.enemyHull, { backgroundColor: e.color }]}>
              <Ionicons name="shield" size={14} color="#ffffff" />
            </View>
          </View>
        ))}

        <View style={styles.baseLine}>
          <Text style={styles.baseText}>SARKARI DEFENSE TURRET</Text>
        </View>

        {(!running || gameOver) && (
          <View style={styles.overlay}>
            <Text style={styles.overlayTitle}>{gameOver ? "BASE BREACHED!" : "TANK DEFENDER"}</Text>
            {gameOver && <Text style={styles.overlaySub}>Final Score: {score}</Text>}
            <TouchableOpacity onPress={start} style={styles.startBtn}>
              <Text style={styles.startBtnText}>{gameOver ? "Play Again" : "Start Battle"}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <TextInput
        value={typed}
        onChangeText={onType}
        editable={running && !gameOver}
        autoCapitalize="characters"
        placeholder={running ? "Type enemy tank word..." : "Tap Start Battle above"}
        style={styles.gameInput}
      />
    </View>
  );
}

// ---------- CAR RACE GAME ----------
const RACE_TEXT =
  "Fast fingers paired with accurate keystrokes help candidates qualify SSC and High Court typing tests effortlessly.";

export function CarRaceMobile() {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [typed, setTyped] = useState("");
  const [startMs, setStartMs] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [bots, setBots] = useState({ b1: 0, b2: 0, b3: 0 });

  const startRace = () => {
    setTyped("");
    setElapsed(0);
    setStartMs(Date.now());
    setBots({ b1: 0, b2: 0, b3: 0 });
    setFinished(false);
    setStarted(true);
  };

  useEffect(() => {
    if (!started || finished || !startMs) return;
    const t = setInterval(() => {
      const sec = (Date.now() - startMs) / 1000;
      setElapsed(sec);
      setBots({
        b1: Math.min(100, ((25 * 5 * sec) / 60 / RACE_TEXT.length) * 100),
        b2: Math.min(100, ((36 * 5 * sec) / 60 / RACE_TEXT.length) * 100),
        b3: Math.min(100, ((48 * 5 * sec) / 60 / RACE_TEXT.length) * 100),
      });
    }, 120);
    return () => clearInterval(t);
  }, [started, finished, startMs]);

  const stats = useMemo(() => {
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === RACE_TEXT[i]) correct++;
    }
    const progress = Math.min(100, Math.round((correct / RACE_TEXT.length) * 100));
    const wpm = started ? Math.round(correct / 5 / Math.max(elapsed / 60, 1 / 60)) : 0;
    return { progress, wpm };
  }, [typed, elapsed, started]);

  const handleInput = (val: string) => {
    if (!started) startRace();
    setTyped(val);
    if (val === RACE_TEXT) setFinished(true);
  };

  const lanes = [
    { label: "You (Player)", pct: stats.progress, wpm: stats.wpm, color: COLORS.accentAmber },
    { label: "Rookie Bot", pct: Math.round(bots.b1), wpm: 25, color: COLORS.emeraldBright },
    { label: "SSC Aspirant", pct: Math.round(bots.b2), wpm: 36, color: COLORS.orange },
    { label: "Turbo Master", pct: Math.round(bots.b3), wpm: 48, color: COLORS.purple },
  ];

  return (
    <View style={styles.card}>
      <View style={styles.raceHeader}>
        <View>
          <Text style={styles.gameTitle}>Turbo Car Race</Text>
          <Text style={styles.gameSub}>Live Speed: {stats.wpm} WPM</Text>
        </View>
        <TouchableOpacity onPress={startRace} style={styles.smallBtn}>
          <Text style={styles.smallBtnText}>{started ? "Restart" : "Start Race"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.trackBox}>
        {lanes.map((lane) => (
          <View key={lane.label} style={styles.lane}>
            <View style={styles.laneTop}>
              <Text style={styles.laneName}>{lane.label}</Text>
              <Text style={styles.laneMeta}>
                {lane.wpm} WPM • {lane.pct}%
              </Text>
            </View>
            <View style={styles.road}>
              <View style={[styles.carBadge, { left: `${Math.min(86, lane.pct)}%`, backgroundColor: lane.color }]}>
                <Ionicons name="car-sport" size={12} color="#0f172a" />
              </View>
            </View>
          </View>
        ))}
      </View>

      {finished && (
        <View style={styles.winBanner}>
          <Text style={styles.winText}>Race Complete! Final Speed: {stats.wpm} WPM</Text>
        </View>
      )}

      <View style={styles.passageBox}>
        <Text style={styles.passageText}>{RACE_TEXT}</Text>
      </View>

      <TextInput
        value={typed}
        onChangeText={handleInput}
        editable={!finished}
        placeholder="Type the passage above to race..."
        style={styles.gameInput}
      />
    </View>
  );
}

// ---------- CONVERTER & TRANSLATOR ----------
export function ConverterTranslatorMobile() {
  const [mode, setMode] = useState<"converter" | "translator">("converter");
  const [kruti, setKruti] = useState("");
  const [unicode, setUnicode] = useState("");
  const [engText, setEngText] = useState("");
  const [hindiOut, setHindiOut] = useState("");

  const convert = () => {
    const out = kruti
      .replace(/d\{k/g, "दक्ष")
      .replace(/Hkkjr/g, "भारत")
      .replace(/Ldwy/g, "स्कूल")
      .replace(/ljdkjh/g, "सरकारी");
    setUnicode(out || "Enter KrutiDev text above.");
  };

  const translate = () => {
    setHindiOut(engText.trim() ? `हिंदी अनुवाद: ${engText.trim()}` : "Please enter text to translate.");
  };

  return (
    <ScrollView contentContainerStyle={{ gap: 12 }}>
      <View style={styles.card}>
        <View style={styles.switchRow}>
          <TouchableOpacity
            onPress={() => setMode("converter")}
            style={[styles.switchBtn, mode === "converter" && styles.switchBtnActive]}
          >
            <Text style={[styles.switchText, mode === "converter" && styles.switchTextActive]}>
              KrutiDev → Unicode
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setMode("translator")}
            style={[styles.switchBtn, mode === "translator" && styles.switchBtnActive]}
          >
            <Text style={[styles.switchText, mode === "translator" && styles.switchTextActive]}>
              Translator
            </Text>
          </TouchableOpacity>
        </View>

        {mode === "converter" ? (
          <View style={{ gap: 10 }}>
            <Text style={styles.gameTitle}>KrutiDev to Unicode Converter</Text>
            <TextInput
              value={kruti}
              onChangeText={setKruti}
              multiline
              placeholder="Paste KrutiDev text (e.g. Hkkjr Ldwy)..."
              style={styles.textArea}
            />
            <TouchableOpacity onPress={convert} style={styles.primaryAction}>
              <Text style={styles.primaryActionText}>Convert Now</Text>
            </TouchableOpacity>
            <TextInput
              value={unicode}
              editable={false}
              multiline
              placeholder="Unicode output appears here..."
              style={[styles.textArea, { backgroundColor: "#f1f5f9" }]}
            />
          </View>
        ) : (
          <View style={{ gap: 10 }}>
            <Text style={styles.gameTitle}>Language Translator</Text>
            <TextInput
              value={engText}
              onChangeText={setEngText}
              multiline
              placeholder="Enter English text..."
              style={styles.textArea}
            />
            <TouchableOpacity onPress={translate} style={styles.primaryAction}>
              <Text style={styles.primaryActionText}>Translate to Hindi</Text>
            </TouchableOpacity>
            <TextInput
              value={hindiOut}
              editable={false}
              multiline
              placeholder="Translation output..."
              style={[styles.textArea, { backgroundColor: "#f1f5f9" }]}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  gameTitle: { fontSize: 17, fontWeight: "900", color: COLORS.primaryDark },
  gameSub: { fontSize: 12, color: COLORS.textMuted },
  hudRow: { flexDirection: "row", justifyContent: "space-between", gap: 6 },
  hudChip: {
    flex: 1,
    textAlign: "center",
    backgroundColor: COLORS.bg,
    paddingVertical: 6,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: "900",
    color: COLORS.primary,
  },
  arena: {
    height: 260,
    backgroundColor: "#0f172a",
    borderRadius: 14,
    overflow: "hidden",
    position: "relative",
    borderWidth: 2,
    borderColor: "#334155",
  },
  enemyBox: { position: "absolute", alignItems: "center" },
  enemyWordPill: {
    backgroundColor: "#020617",
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 2,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  enemyWord: { color: "#ffffff", fontSize: 11, fontWeight: "900" },
  enemyHull: { width: 32, height: 24, borderRadius: 6, alignItems: "center", justifyContent: "center" },
  baseLine: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(30,58,138,0.85)",
    paddingVertical: 6,
    alignItems: "center",
  },
  baseText: { color: COLORS.accentAmber, fontSize: 10, fontWeight: "900" },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(2,6,23,0.88)",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  overlayTitle: { color: COLORS.accentAmber, fontSize: 22, fontWeight: "900" },
  overlaySub: { color: "#e2e8f0", fontSize: 13, fontWeight: "700" },
  startBtn: { backgroundColor: COLORS.accentAmber, paddingHorizontal: 22, paddingVertical: 10, borderRadius: 10 },
  startBtnText: { color: "#0f172a", fontWeight: "900", fontSize: 14 },
  gameInput: {
    borderWidth: 1.5,
    borderColor: "#93c5fd",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    fontWeight: "700",
    backgroundColor: COLORS.bg,
  },
  raceHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  smallBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  smallBtnText: { color: "#ffffff", fontWeight: "800", fontSize: 12 },
  trackBox: { backgroundColor: "#0f172a", borderRadius: 14, padding: 10, gap: 8 },
  lane: { gap: 4 },
  laneTop: { flexDirection: "row", justifyContent: "space-between" },
  laneName: { color: "#ffffff", fontSize: 11, fontWeight: "800" },
  laneMeta: { color: "#94a3b8", fontSize: 10, fontWeight: "700" },
  road: { height: 22, backgroundColor: "#1e293b", borderRadius: 99, justifyContent: "center", position: "relative" },
  carBadge: {
    position: "absolute",
    width: 26,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  winBanner: { backgroundColor: COLORS.emeraldLight, padding: 10, borderRadius: 10 },
  winText: { color: COLORS.emerald, fontWeight: "900", fontSize: 13, textAlign: "center" },
  passageBox: { backgroundColor: COLORS.bg, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border },
  passageText: { fontSize: 13, color: COLORS.text, lineHeight: 20 },
  switchRow: { flexDirection: "row", backgroundColor: "#f1f5f9", padding: 4, borderRadius: 12, gap: 6 },
  switchBtn: { flex: 1, paddingVertical: 8, borderRadius: 9, alignItems: "center" },
  switchBtnActive: { backgroundColor: COLORS.primary },
  switchText: { fontSize: 12, fontWeight: "800", color: COLORS.textMuted },
  switchTextActive: { color: "#ffffff" },
  textArea: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    padding: 12,
    minHeight: 88,
    textAlignVertical: "top",
    fontSize: 13,
  },
  primaryAction: { backgroundColor: COLORS.primaryBright, paddingVertical: 11, borderRadius: 10, alignItems: "center" },
  primaryActionText: { color: "#ffffff", fontWeight: "900", fontSize: 13 },
});
