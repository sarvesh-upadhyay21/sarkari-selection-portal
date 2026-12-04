import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { COLORS } from "../theme";
import { PdfToolsMobile, PhotoResizerMobile, ResumeMakerMobile } from "../components/StudentToolsMedia";

type ToolId = "age" | "percentage" | "cgpa" | "resume" | "resizer" | "pdf";

const TOOL_CARDS: Array<{ id: ToolId; title: string; icon: string }> = [
  { id: "age", title: "Age Calc", icon: "calendar" },
  { id: "percentage", title: "Percentage", icon: "analytics" },
  { id: "cgpa", title: "CGPA → %", icon: "school" },
  { id: "resume", title: "Resume PDF", icon: "document-text" },
  { id: "resizer", title: "Photo/Sign", icon: "image" },
  { id: "pdf", title: "PDF Tools", icon: "documents" },
];

export default function StudentToolsScreen() {
  const [active, setActive] = useState<ToolId>("age");

  // Age Calculator
  const [dob, setDob] = useState("2001-05-15");
  const [target, setTarget] = useState(new Date().toISOString().slice(0, 10));

  // Percentage Calculator
  const [obtained, setObtained] = useState("425");
  const [totalMarks, setTotalMarks] = useState("500");

  // CGPA Calculator
  const [cgpa, setCgpa] = useState("8.4");
  const [scale, setScale] = useState<"9.5" | "10" | "0.75">("9.5");

  const ageResult = useMemo(() => {
    const d1 = new Date(`${dob}T00:00:00`);
    const d2 = new Date(`${target}T00:00:00`);
    if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime()) || d1 > d2) return null;
    let years = d2.getFullYear() - d1.getFullYear();
    let months = d2.getMonth() - d1.getMonth();
    let days = d2.getDate() - d1.getDate();
    if (days < 0) {
      days += new Date(d2.getFullYear(), d2.getMonth(), 0).getDate();
      months--;
    }
    if (months < 0) {
      months += 12;
      years--;
    }
    const totalDays = Math.floor((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    return { years, months, days, totalDays };
  }, [dob, target]);

  const pctResult = useMemo(() => {
    const o = Number(obtained);
    const t = Number(totalMarks);
    if (Number.isNaN(o) || Number.isNaN(t) || t <= 0) return null;
    return (o / t) * 100;
  }, [obtained, totalMarks]);

  const cgpaPct = useMemo(() => {
    const c = Number(cgpa);
    if (Number.isNaN(c) || c < 0 || c > 10) return null;
    if (scale === "9.5") return Math.min(100, c * 9.5);
    if (scale === "10") return Math.min(100, c * 10);
    return Math.max(0, Math.min(100, (c - 0.75) * 10));
  }, [cgpa, scale]);

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.badge}>STUDENT UTILITY TOOLS</Text>
        <Text style={styles.bannerTitle}>6 Free Exam &amp; Career Tools</Text>
        <Text style={styles.bannerSub}>Age, Percentage, CGPA, Resume PDF, Photo Resizer &amp; PDF Tools</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.grid}>
          {TOOL_CARDS.map((t) => {
            const isActive = active === t.id;
            return (
              <TouchableOpacity
                key={t.id}
                onPress={() => setActive(t.id)}
                style={[styles.toolChip, isActive && styles.toolChipActive]}
              >
                <Ionicons
                  name={t.icon}
                  size={17}
                  color={isActive ? "#ffffff" : COLORS.primary}
                />
                <Text style={[styles.toolChipText, isActive && { color: "#ffffff" }]}>{t.title}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.workspace}>
          {active === "age" && (
            <View style={{ gap: 10 }}>
              <Text style={styles.title}>Age Calculator (आयु कैलकुलेटर)</Text>
              <Text style={styles.label}>Date of Birth (YYYY-MM-DD)</Text>
              <TextInput value={dob} onChangeText={setDob} placeholder="YYYY-MM-DD" style={styles.input} />
              <Text style={styles.label}>Cutoff Date (YYYY-MM-DD)</Text>
              <TextInput value={target} onChangeText={setTarget} placeholder="YYYY-MM-DD" style={styles.input} />
              <View style={styles.resultBanner}>
                {ageResult ? (
                  <>
                    <Text style={styles.resultBig}>
                      {ageResult.years} Yrs • {ageResult.months} Mos • {ageResult.days} Days
                    </Text>
                    <Text style={styles.resultSub}>Total: {ageResult.totalDays.toLocaleString()} days</Text>
                  </>
                ) : (
                  <Text style={styles.resultSub}>Enter valid dates (YYYY-MM-DD)</Text>
                )}
              </View>
            </View>
          )}

          {active === "percentage" && (
            <View style={{ gap: 10 }}>
              <Text style={styles.title}>Percentage Calculator (प्रतिशत)</Text>
              <Text style={styles.label}>Obtained Marks (प्राप्तांक)</Text>
              <TextInput value={obtained} onChangeText={setObtained} keyboardType="numeric" style={styles.input} />
              <Text style={styles.label}>Total Marks (कुल अंक)</Text>
              <TextInput value={totalMarks} onChangeText={setTotalMarks} keyboardType="numeric" style={styles.input} />
              <View style={styles.resultBanner}>
                <Text style={styles.resultBig}>{pctResult !== null ? `${pctResult.toFixed(2)}%` : "—"}</Text>
                <Text style={styles.resultSub}>
                  {pctResult !== null && pctResult >= 60 ? "First Division" : "Calculated Percentage"}
                </Text>
              </View>
            </View>
          )}

          {active === "cgpa" && (
            <View style={{ gap: 10 }}>
              <Text style={styles.title}>CGPA to Percentage Converter</Text>
              <Text style={styles.label}>Enter CGPA (0 – 10)</Text>
              <TextInput value={cgpa} onChangeText={setCgpa} keyboardType="numeric" style={styles.input} />
              <View style={{ flexDirection: "row", gap: 6 }}>
                {[
                  { id: "9.5" as const, label: "CBSE ×9.5" },
                  { id: "10" as const, label: "Direct ×10" },
                  { id: "0.75" as const, label: "VTU (−0.75)" },
                ].map((f) => (
                  <TouchableOpacity
                    key={f.id}
                    onPress={() => setScale(f.id)}
                    style={[styles.scalePill, scale === f.id && styles.scalePillActive]}
                  >
                    <Text style={[styles.scaleText, scale === f.id && { color: "#ffffff" }]}>{f.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.resultBanner}>
                <Text style={styles.resultBig}>{cgpaPct !== null ? `${cgpaPct.toFixed(2)}%` : "Invalid CGPA"}</Text>
                <Text style={styles.resultSub}>Converted Percentage</Text>
              </View>
            </View>
          )}

          {active === "resume" && <ResumeMakerMobile />}
          {active === "resizer" && <PhotoResizerMobile />}
          {active === "pdf" && <PdfToolsMobile />}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  banner: { backgroundColor: COLORS.primary, padding: 16 },
  badge: { color: COLORS.accentAmber, fontSize: 10, fontWeight: "900" },
  bannerTitle: { color: "#ffffff", fontSize: 19, fontWeight: "900", marginTop: 2 },
  bannerSub: { color: "#dbeafe", fontSize: 11, marginTop: 2 },
  body: { padding: 14, gap: 12, paddingBottom: 24 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  toolChip: {
    width: "31.5%",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  toolChipActive: { backgroundColor: COLORS.primaryBright, borderColor: COLORS.primaryBright },
  toolChipText: { fontSize: 11, fontWeight: "800", color: COLORS.primaryDark },
  workspace: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: { fontSize: 17, fontWeight: "900", color: COLORS.primaryDark },
  label: { fontSize: 11, fontWeight: "800", color: COLORS.textMuted, textTransform: "uppercase" },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    fontWeight: "700",
    backgroundColor: COLORS.bg,
  },
  scalePill: { flex: 1, backgroundColor: "#f1f5f9", paddingVertical: 8, borderRadius: 10, alignItems: "center" },
  scalePillActive: { backgroundColor: COLORS.primaryBright },
  scaleText: { fontSize: 11, fontWeight: "800", color: COLORS.textMuted },
  resultBanner: { backgroundColor: COLORS.primary, borderRadius: 14, padding: 16, alignItems: "center", marginTop: 4 },
  resultBig: { color: COLORS.accentAmber, fontSize: 22, fontWeight: "900" },
  resultSub: { color: "#dbeafe", fontSize: 12, marginTop: 2, fontWeight: "600" },
});
