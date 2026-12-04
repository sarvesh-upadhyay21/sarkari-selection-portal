import React, { useEffect, useMemo, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../theme";

type FingerId =
  | "L-Pinky"
  | "L-Ring"
  | "L-Middle"
  | "L-Index"
  | "L-Thumb"
  | "R-Thumb"
  | "R-Index"
  | "R-Middle"
  | "R-Ring"
  | "R-Pinky";

interface KeyDef {
  id: string;
  label: string;
  hindi?: string;
  finger: FingerId;
  flex?: number;
}

const KEY_ROWS: KeyDef[][] = [
  [
    { id: "q", label: "Q", hindi: "ौ", finger: "L-Pinky" },
    { id: "w", label: "W", hindi: "ै", finger: "L-Ring" },
    { id: "e", label: "E", hindi: "ा", finger: "L-Middle" },
    { id: "r", label: "R", hindi: "ी", finger: "L-Index" },
    { id: "t", label: "T", hindi: "ू", finger: "L-Index" },
    { id: "y", label: "Y", hindi: "ब", finger: "R-Index" },
    { id: "u", label: "U", hindi: "ह", finger: "R-Index" },
    { id: "i", label: "I", hindi: "ग", finger: "R-Middle" },
    { id: "o", label: "O", hindi: "द", finger: "R-Ring" },
    { id: "p", label: "P", hindi: "ज", finger: "R-Pinky" },
  ],
  [
    { id: "a", label: "A", hindi: "ो", finger: "L-Pinky" },
    { id: "s", label: "S", hindi: "े", finger: "L-Ring" },
    { id: "d", label: "D", hindi: "्", finger: "L-Middle" },
    { id: "f", label: "F", hindi: "ि", finger: "L-Index" },
    { id: "g", label: "G", hindi: "ु", finger: "L-Index" },
    { id: "h", label: "H", hindi: "प", finger: "R-Index" },
    { id: "j", label: "J", hindi: "र", finger: "R-Index" },
    { id: "k", label: "K", hindi: "क", finger: "R-Middle" },
    { id: "l", label: "L", hindi: "त", finger: "R-Ring" },
    { id: ";", label: ";", hindi: "च", finger: "R-Pinky" },
  ],
  [
    { id: "Shift", label: "SHIFT", finger: "L-Pinky", flex: 1.4 },
    { id: "z", label: "Z", hindi: "ॆ", finger: "L-Pinky" },
    { id: "x", label: "X", hindi: "ं", finger: "L-Ring" },
    { id: "c", label: "C", hindi: "म", finger: "L-Middle" },
    { id: "v", label: "V", hindi: "न", finger: "L-Index" },
    { id: "b", label: "B", hindi: "व", finger: "L-Index" },
    { id: "n", label: "N", hindi: "ल", finger: "R-Index" },
    { id: "m", label: "M", hindi: "स", finger: "R-Index" },
    { id: ",", label: ",", hindi: ",", finger: "R-Middle" },
    { id: ".", label: ".", hindi: "।", finger: "R-Ring" },
  ],
  [{ id: " ", label: "SPACEBAR", finger: "R-Thumb", flex: 6 }],
];

const HINDI_KEY_MAP: Record<string, string> = {
  "ौ": "q", "ै": "w", "ा": "e", "ी": "r", "ू": "t", "ब": "y", "ह": "u", "ग": "i", "द": "o", "ज": "p",
  "ो": "a", "े": "s", "्": "d", "ि": "f", "ु": "g", "प": "h", "र": "j", "क": "k", "त": "l", "च": ";",
  "ं": "x", "म": "c", "न": "v", "व": "b", "ल": "n", "स": "m", "।": ".",
};

function resolveTarget(char: string): { keyId: string; needsShift: boolean; finger: FingerId } {
  if (!char || char === " ") return { keyId: " ", needsShift: false, finger: "R-Thumb" };
  if (HINDI_KEY_MAP[char]) {
    const keyId = HINDI_KEY_MAP[char];
    const def = KEY_ROWS.flat().find((k) => k.id === keyId);
    return { keyId, needsShift: false, finger: def?.finger || "R-Index" };
  }
  const lower = char.toLowerCase();
  const def = KEY_ROWS.flat().find((k) => k.id === lower);
  const needsShift = /[A-Z]/.test(char);
  return { keyId: def ? def.id : " ", needsShift, finger: def?.finger || "R-Thumb" };
}

export default function AnimatedKeyboardMobile({
  targetChar,
  showHindi = false,
}: {
  targetChar: string;
  showHindi?: boolean;
}) {
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const { keyId, needsShift, finger } = useMemo(() => resolveTarget(targetChar), [targetChar]);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  const fingerTranslate = pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -6] });

  const leftFingers: FingerId[] = ["L-Pinky", "L-Ring", "L-Middle", "L-Index", "L-Thumb"];
  const rightFingers: FingerId[] = ["R-Thumb", "R-Index", "R-Middle", "R-Ring", "R-Pinky"];

  return (
    <View style={styles.container}>
      {/* Instruction Strip */}
      <View style={styles.guideBar}>
        <View style={styles.keyPill}>
          <Text style={styles.keyPillText}>
            {targetChar === " " ? "SPACE" : targetChar || "—"}
          </Text>
        </View>
        <Text style={styles.guideText}>
          {needsShift ? "Shift + Press" : "Press"} with <Text style={styles.fingerBold}>{finger}</Text>
        </Text>
      </View>

      {/* Keyboard */}
      <View style={styles.keyboard}>
        {KEY_ROWS.map((row, rIdx) => (
          <View key={rIdx} style={styles.row}>
            {row.map((k) => {
              const active = k.id === keyId || (needsShift && k.id === "Shift");
              return (
                <View
                  key={k.id}
                  style={[
                    styles.key,
                    { flex: k.flex || 1 },
                    active && styles.keyActive,
                  ]}
                >
                  <Text style={[styles.keyText, active && styles.keyTextActive]}>{k.label}</Text>
                  {showHindi && k.hindi ? (
                    <Text style={[styles.hindiSub, active && styles.hindiSubActive]}>{k.hindi}</Text>
                  ) : null}
                </View>
              );
            })}
          </View>
        ))}
      </View>

      {/* Animated Left & Right Hands Indicator */}
      <View style={styles.handsRow}>
        <View style={styles.handBox}>
          <Text style={styles.handTitle}>LEFT HAND</Text>
          <View style={styles.fingersRow}>
            {leftFingers.map((f, idx) => {
              const active = finger === f;
              const heights = [20, 26, 30, 26, 16];
              return (
                <Animated.View
                  key={f}
                  style={[
                    styles.fingerBar,
                    { height: heights[idx] },
                    active && styles.fingerBarActive,
                    active ? { transform: [{ translateY: fingerTranslate }] } : undefined,
                  ]}
                />
              );
            })}
          </View>
        </View>

        <View style={styles.handBox}>
          <Text style={styles.handTitle}>RIGHT HAND</Text>
          <View style={styles.fingersRow}>
            {rightFingers.map((f, idx) => {
              const active = finger === f;
              const heights = [16, 26, 30, 26, 20];
              return (
                <Animated.View
                  key={f}
                  style={[
                    styles.fingerBar,
                    { height: heights[idx] },
                    active && styles.fingerBarActive,
                    active ? { transform: [{ translateY: fingerTranslate }] } : undefined,
                  ]}
                />
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f1f5f9",
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  guideBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
    marginBottom: 8,
    gap: 8,
  },
  keyPill: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  keyPillText: {
    color: COLORS.accentAmber,
    fontWeight: "900",
    fontSize: 12,
  },
  guideText: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: "600",
  },
  fingerBold: {
    color: COLORS.primary,
    fontWeight: "900",
  },
  keyboard: {
    gap: 4,
  },
  row: {
    flexDirection: "row",
    gap: 4,
  },
  key: {
    backgroundColor: "#ffffff",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderBottomWidth: 3,
    minHeight: 34,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 2,
  },
  keyActive: {
    backgroundColor: COLORS.primaryBright,
    borderColor: COLORS.accentAmber,
    transform: [{ scale: 1.04 }],
  },
  keyText: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.text,
  },
  keyTextActive: {
    color: "#ffffff",
  },
  hindiSub: {
    fontSize: 9,
    color: COLORS.emerald,
    fontWeight: "700",
  },
  hindiSubActive: {
    color: COLORS.accentAmber,
  },
  handsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
    paddingTop: 6,
  },
  handBox: {
    alignItems: "center",
  },
  handTitle: {
    fontSize: 9,
    fontWeight: "800",
    color: COLORS.textSubtle,
    marginBottom: 6,
  },
  fingersRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 5,
    height: 36,
  },
  fingerBar: {
    width: 11,
    borderRadius: 6,
    backgroundColor: "#ffffff",
    borderWidth: 1.5,
    borderColor: "#94a3b8",
  },
  fingerBarActive: {
    backgroundColor: COLORS.accentAmber,
    borderColor: COLORS.accentAmberDark,
  },
});
