import React, { useState } from "react";
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { subscribeJobAlerts } from "../services/api";
import { COLORS } from "../theme";

const ALERT_CATS = ["Latest Jobs", "Admit Cards", "Results", "SSC & Railway", "UPSC & PSC", "Police"];

export default function JobAlertModalMobile({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const [plan, setPlan] = useState<"free" | "annual_100">("free");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [categories, setCategories] = useState<string[]>(["Latest Jobs", "Admit Cards", "Results"]);
  const [saving, setSaving] = useState(false);

  const toggleCat = (cat: string) => {
    setCategories((prev) =>
      prev.includes(cat) ? (prev.length > 1 ? prev.filter((c) => c !== cat) : prev) : [...prev, cat]
    );
  };

  const handleSave = async () => {
    if (!email.includes("@")) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }
    if (plan === "annual_100" && phone.replace(/\D/g, "").length < 10) {
      Alert.alert("Mobile Required", "Enter a 10-digit mobile number for ₹100/year SMS & Mail alerts.");
      return;
    }
    setSaving(true);
    const res = await subscribeJobAlerts({
      email: email.trim(),
      phone: phone.trim(),
      categories,
      plan,
      channels: { email: true, push: true, sms: plan === "annual_100" },
    });
    setSaving(false);
    Alert.alert(res.success ? "Alerts Saved" : "Error", res.message);
    if (res.success) onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.topRow}>
            <Text style={styles.title}>Job Alert Subscription</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={22} color={COLORS.textMuted} />
            </TouchableOpacity>
          </View>
          <ScrollView>
            <Text style={styles.subtitle}>
              अपनी पसंद की नौकरी चुनें और नई भर्ती, एडमिट कार्ड व रिजल्ट पर तुरंत अलर्ट पाएं।
            </Text>

            <View style={styles.planSwitch}>
              <TouchableOpacity
                onPress={() => setPlan("free")}
                style={[styles.planTab, plan === "free" && styles.planTabActive]}
              >
                <Text style={[styles.planTabText, plan === "free" && styles.planTabTextActive]}>
                  Free (Email + Push)
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setPlan("annual_100")}
                style={[styles.planTab, plan === "annual_100" && styles.planTabAmber]}
              >
                <Text style={[styles.planTabText, plan === "annual_100" && styles.planTabTextActive]}>
                  ₹100/Year (SMS + Mail)
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Select Categories</Text>
            <View style={styles.chipsWrap}>
              {ALERT_CATS.map((cat) => {
                const active = categories.includes(cat);
                return (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => toggleCat(cat)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{cat}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.label}>Email Address</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="name@example.com"
              style={styles.input}
            />

            {plan === "annual_100" && (
              <>
                <Text style={styles.label}>Mobile Number (SMS / WhatsApp)</Text>
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  placeholder="+91 98765 43210"
                  style={styles.input}
                />
              </>
            )}

            <TouchableOpacity onPress={handleSave} disabled={saving} style={styles.submitBtn}>
              <Text style={styles.submitText}>
                {saving
                  ? "Saving..."
                  : plan === "annual_100"
                    ? "Subscribe ₹100/Year SMS + Mail Alerts"
                    : "Activate Free Job Alerts"}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.7)",
    justifyContent: "center",
    padding: 16,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    maxHeight: "88%",
  },
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  title: { fontSize: 18, fontWeight: "900", color: COLORS.primaryDark },
  subtitle: { fontSize: 12, color: COLORS.textMuted, marginBottom: 12 },
  planSwitch: {
    flexDirection: "row",
    backgroundColor: "#f1f5f9",
    padding: 4,
    borderRadius: 12,
    gap: 6,
    marginBottom: 12,
  },
  planTab: { flex: 1, paddingVertical: 9, borderRadius: 9, alignItems: "center" },
  planTabActive: { backgroundColor: "#ffffff" },
  planTabAmber: { backgroundColor: COLORS.accentAmber },
  planTabText: { fontSize: 12, fontWeight: "700", color: COLORS.textMuted },
  planTabTextActive: { color: COLORS.primaryDark, fontWeight: "900" },
  label: { fontSize: 11, fontWeight: "800", color: COLORS.textMuted, textTransform: "uppercase", marginBottom: 6 },
  chipsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 12 },
  chip: { backgroundColor: "#f1f5f9", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 99 },
  chipActive: { backgroundColor: COLORS.primaryBright },
  chipText: { fontSize: 11, fontWeight: "700", color: COLORS.textMuted },
  chipTextActive: { color: "#ffffff" },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginBottom: 12,
    backgroundColor: COLORS.bg,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },
  submitText: { color: "#ffffff", fontWeight: "900", fontSize: 14 },
});
