import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { PostDetailData } from "../data/typingData";
import { fetchPostDetail } from "../services/api";
import { COLORS } from "../theme";

interface PostDetailModalProps {
  slug: string | null;
  title?: string;
  onClose: () => void;
}

export default function PostDetailModal({ slug, title, onClose }: PostDetailModalProps) {
  const [detail, setDetail] = useState<PostDetailData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
    fetchPostDetail(slug, title)
      .then((res) => {
        if (active) setDetail(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug, title]);

  return (
    <Modal visible={Boolean(slug)} animationType="slide" onRequestClose={onClose}>
      <View style={styles.screen}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color="#ffffff" />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerLabel} numberOfLines={1}>
              {detail?.boardName || "Notification Details"}
            </Text>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {title || detail?.postTitle || "Recruitment Update"}
            </Text>
          </View>
        </View>

        {loading ? (
          <View style={styles.loaderBox}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loaderText}>Loading notification details...</Text>
          </View>
        ) : detail ? (
          <ScrollView contentContainerStyle={styles.body}>
            <View style={styles.heroCard}>
              <Text style={styles.postTitle}>{detail.postTitle}</Text>
              <Text style={styles.shortDetails}>{detail.shortDetails}</Text>
            </View>

            {detail.importantDates.length > 0 && (
              <View style={styles.sectionCard}>
                <Text style={styles.sectionHeader}>Important Dates</Text>
                {detail.importantDates.map((d, idx) => (
                  <View key={idx} style={styles.rowBetween}>
                    <Text style={styles.rowLabel}>{d.label}</Text>
                    <Text style={styles.rowValue}>{d.value}</Text>
                  </View>
                ))}
              </View>
            )}

            {detail.applicationFee.length > 0 && (
              <View style={styles.sectionCard}>
                <Text style={styles.sectionHeader}>Application Fee</Text>
                {detail.applicationFee.map((f, idx) => (
                  <View key={idx} style={styles.rowBetween}>
                    <Text style={styles.rowLabel}>{f.category}</Text>
                    <Text style={styles.rowValue}>{f.fee}</Text>
                  </View>
                ))}
              </View>
            )}

            {detail.vacancyDetails.length > 0 && (
              <View style={styles.sectionCard}>
                <Text style={styles.sectionHeader}>Vacancy &amp; Eligibility</Text>
                {detail.vacancyDetails.map((v, idx) => (
                  <View key={idx} style={styles.vacancyItem}>
                    <Text style={styles.vacancyTitle}>
                      {v.postName} {v.totalPost ? `(${v.totalPost})` : ""}
                    </Text>
                    <Text style={styles.vacancyElig}>{v.eligibility}</Text>
                  </View>
                ))}
              </View>
            )}

            {detail.importantLinks.length > 0 && (
              <View style={styles.sectionCard}>
                <Text style={styles.sectionHeader}>Official Links</Text>
                {detail.importantLinks.map((lnk, idx) => (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => {
                      if (lnk.url) Linking.openURL(lnk.url).catch(() => {});
                    }}
                    style={styles.linkBtn}
                  >
                    <Text style={styles.linkTitle}>{lnk.title}</Text>
                    <Text style={styles.linkAction}>{lnk.actionText || "Open"} →</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </ScrollView>
        ) : null}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 46,
    paddingBottom: 14,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerLabel: { color: COLORS.accentAmber, fontSize: 11, fontWeight: "800" },
  headerTitle: { color: "#ffffff", fontSize: 15, fontWeight: "900" },
  loaderBox: { flex: 1, alignItems: "center", justifyContent: "center", gap: 10 },
  loaderText: { color: COLORS.textMuted, fontSize: 13, fontWeight: "600" },
  body: { padding: 14, gap: 12 },
  heroCard: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  postTitle: { fontSize: 16, fontWeight: "900", color: COLORS.primaryDark },
  shortDetails: { marginTop: 6, fontSize: 13, color: COLORS.textMuted, lineHeight: 19 },
  sectionCard: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 8,
  },
  sectionHeader: { fontSize: 14, fontWeight: "900", color: COLORS.primary, marginBottom: 2 },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    paddingBottom: 6,
  },
  rowLabel: { flex: 1, fontSize: 12, fontWeight: "700", color: COLORS.textMuted },
  rowValue: { fontSize: 12, fontWeight: "800", color: COLORS.text },
  vacancyItem: { backgroundColor: COLORS.bg, padding: 10, borderRadius: 10 },
  vacancyTitle: { fontSize: 13, fontWeight: "800", color: COLORS.primaryDark },
  vacancyElig: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  linkBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.primaryLight,
    padding: 12,
    borderRadius: 10,
  },
  linkTitle: { fontSize: 13, fontWeight: "800", color: COLORS.primary },
  linkAction: { fontSize: 12, fontWeight: "900", color: COLORS.emerald },
});
