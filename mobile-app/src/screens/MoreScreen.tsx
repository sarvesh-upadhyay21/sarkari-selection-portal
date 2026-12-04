import React, { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { getApiBaseUrl, setApiBaseUrl } from "../services/api";
import { COLORS } from "../theme";
import JobAlertModalMobile from "../components/JobAlertModalMobile";

const BLAST_WORDS = ["KEYBOARD", "TYPING", "RESULT", "SARKARI", "EXAM", "SUCCESS", "ACCURACY", "PORTAL"];

export default function MoreScreen() {
  const [apiUrl, setApiUrl] = useState("http://10.0.2.2:3000");
  const [alertOpen, setAlertOpen] = useState(false);

  // Member Auth UI preview
  const [email, setEmail] = useState("");
  const [loggedInAs, setLoggedInAs] = useState<string | null>(null);

  // Mini Word Blaster
  const [wbWord, setWbWord] = useState(BLAST_WORDS[0]);
  const [wbInput, setWbInput] = useState("");
  const [wbScore, setWbScore] = useState(0);

  useEffect(() => {
    getApiBaseUrl().then(setApiUrl);
  }, []);

  const saveServer = async () => {
    await setApiBaseUrl(apiUrl);
    Alert.alert("Saved", `API URL updated to:\n${apiUrl}`);
  };

  const handleWordBlast = (val: string) => {
    setWbInput(val);
    if (val.trim().toUpperCase() === wbWord) {
      setWbScore((s) => s + 10);
      setWbInput("");
      setWbWord(BLAST_WORDS[Math.floor(Math.random() * BLAST_WORDS.length)]);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.body}>
      {/* Member & Subscription */}
      <View style={styles.card}>
        <Text style={styles.title}>Member Portal &amp; Subscriptions</Text>
        {loggedInAs ? (
          <View style={styles.loggedBox}>
            <Text style={styles.loggedText}>Signed in as {loggedInAs}</Text>
            <TouchableOpacity onPress={() => setLoggedInAs(null)} style={styles.outlineBtn}>
              <Text style={styles.outlineBtnText}>Logout</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={{ gap: 8 }}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter email for Member Login..."
              autoCapitalize="none"
              style={styles.input}
            />
            <TouchableOpacity
              onPress={() => {
                if (!email.includes("@")) {
                  Alert.alert("Enter Email", "Please enter a valid email address.");
                  return;
                }
                setLoggedInAs(email.trim());
                Alert.alert("Welcome", `Logged in as ${email.trim()}`);
              }}
              style={styles.primaryBtn}
            >
              <Text style={styles.primaryBtnText}>Login / Start 1-Week Free Trial</Text>
            </TouchableOpacity>
          </View>
        )}
        <TouchableOpacity onPress={() => setAlertOpen(true)} style={styles.amberBtn}>
          <Ionicons name="notifications" size={16} color={COLORS.primaryDark} />
          <Text style={styles.amberBtnText}>Configure Job Alerts (Free / ₹100/yr)</Text>
        </TouchableOpacity>
      </View>

      {/* Word Blaster Arcade */}
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.title}>Word Blaster Mini Game</Text>
          <Text style={styles.scoreBadge}>Score: {wbScore}</Text>
        </View>
        <View style={styles.wbArena}>
          <Text style={styles.wbTarget}>{wbWord}</Text>
        </View>
        <TextInput
          value={wbInput}
          onChangeText={handleWordBlast}
          autoCapitalize="characters"
          placeholder="Type the word above..."
          style={styles.input}
        />
      </View>

      {/* Live Backend Server Connection */}
      <View style={styles.card}>
        <Text style={styles.title}>Backend Server URL</Text>
        <Text style={styles.sub}>
          Connect to your Next.js server (e.g. http://192.168.1.10:3000 on same Wi-Fi or your live domain).
        </Text>
        <TextInput value={apiUrl} onChangeText={setApiUrl} autoCapitalize="none" style={styles.input} />
        <TouchableOpacity onPress={saveServer} style={styles.primaryBtn}>
          <Text style={styles.primaryBtnText}>Save Server URL</Text>
        </TouchableOpacity>
      </View>

      {/* Guides & FAQ */}
      <View style={styles.card}>
        <Text style={styles.title}>Guides &amp; FAQ</Text>
        <Text style={styles.sub}>
          • SSC CHSL requires 35 WPM in English or 30 WPM in Hindi.{"\n"}
          • Photo Resizer prepares exact KB &amp; pixel dimensions offline on your phone.{"\n"}
          • All PDF Merge, Split, and JPG-to-PDF actions stay private on your device.
        </Text>
      </View>

      <JobAlertModalMobile visible={alertOpen} onClose={() => setAlertOpen(false)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 14, gap: 12, paddingBottom: 26, backgroundColor: COLORS.bg },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  title: { fontSize: 16, fontWeight: "900", color: COLORS.primaryDark },
  sub: { fontSize: 12, color: COLORS.textMuted, lineHeight: 18 },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 13,
    backgroundColor: COLORS.bg,
  },
  primaryBtn: { backgroundColor: COLORS.primaryBright, paddingVertical: 11, borderRadius: 10, alignItems: "center" },
  primaryBtnText: { color: "#ffffff", fontWeight: "900", fontSize: 13 },
  amberBtn: {
    backgroundColor: COLORS.accentAmber,
    paddingVertical: 11,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  amberBtnText: { color: COLORS.primaryDark, fontWeight: "900", fontSize: 13 },
  loggedBox: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  loggedText: { fontSize: 13, fontWeight: "800", color: COLORS.emerald },
  outlineBtn: { borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  outlineBtnText: { fontSize: 12, fontWeight: "700", color: COLORS.textMuted },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  scoreBadge: {
    backgroundColor: COLORS.primaryLight,
    color: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    fontWeight: "900",
    fontSize: 12,
  },
  wbArena: { backgroundColor: "#0f172a", borderRadius: 12, paddingVertical: 20, alignItems: "center" },
  wbTarget: { color: COLORS.accentAmber, fontSize: 26, fontWeight: "900", letterSpacing: 2 },
});
