import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { CalendarEventItem, FALLBACK_CALENDAR } from "../data/typingData";
import { fetchExamCalendar } from "../services/api";
import { COLORS } from "../theme";
import PostDetailModal from "../components/PostDetailModal";
import JobAlertModalMobile from "../components/JobAlertModalMobile";

const TYPE_META: Record<CalendarEventItem["type"], { label: string; bg: string; fg: string }> = {
  "last-date": { label: "Last Date", bg: COLORS.roseLight, fg: COLORS.rose },
  "admit-card": { label: "Admit Card", bg: "#ffedd5", fg: "#c2410c" },
  "exam-date": { label: "Exam Date", bg: "#dbeafe", fg: COLORS.primaryBright },
  result: { label: "Result", bg: COLORS.emeraldLight, fg: COLORS.emerald },
};

export default function ExamCalendarScreen() {
  const [events, setEvents] = useState<CalendarEventItem[]>(FALLBACK_CALENDAR);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<"all" | CalendarEventItem["type"]>("all");
  const [search, setSearch] = useState("");
  const [selectedPost, setSelectedPost] = useState<{ slug: string; title: string } | null>(null);
  const [alertVisible, setAlertVisible] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    const res = await fetchExamCalendar();
    setEvents(res.events);
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    return events.filter((ev) => {
      if (filter !== "all" && ev.type !== filter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return ev.title.toLowerCase().includes(q) || ev.dateValue.toLowerCase().includes(q);
      }
      return true;
    });
  }, [events, filter, search]);

  return (
    <View style={styles.container}>
      <View style={styles.headerBanner}>
        <View style={{ flex: 1 }}>
          <Text style={styles.badgeText}>EXAM CALENDAR</Text>
          <Text style={styles.headerTitle}>Dates, Admit Cards &amp; Results</Text>
          <Text style={styles.headerSub}>आवेदन अंतिम तिथि, एडमिट कार्ड और परीक्षा तिथि एक जगह।</Text>
        </View>
        <TouchableOpacity onPress={() => setAlertVisible(true)} style={styles.remindBtn}>
          <Ionicons name="notifications" size={16} color={COLORS.primaryDark} />
          <Text style={styles.remindText}>Alerts</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)} colors={[COLORS.primary]} />}
        contentContainerStyle={styles.body}
      >
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search exam or date..."
          style={styles.searchInput}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {(
            [
              { id: "all", label: "All Events" },
              { id: "last-date", label: "Last Dates" },
              { id: "admit-card", label: "Admit Cards" },
              { id: "exam-date", label: "Exam Dates" },
              { id: "result", label: "Results" },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                onPress={() => setFilter(tab.id)}
                style={[styles.filterPill, active && styles.filterPillActive]}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{tab.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />
        ) : (
          filtered.map((ev, i) => {
            const meta = TYPE_META[ev.type];
            return (
              <TouchableOpacity
                key={`${ev.slug}-${ev.type}-${i}`}
                onPress={() => setSelectedPost({ slug: ev.slug, title: ev.title })}
                style={styles.eventCard}
              >
                <View style={styles.eventTop}>
                  <View style={[styles.typeBadge, { backgroundColor: meta.bg }]}>
                    <Text style={[styles.typeBadgeText, { color: meta.fg }]}>{meta.label}</Text>
                  </View>
                  <Text style={styles.boardText}>{ev.boardName}</Text>
                </View>
                <Text style={styles.eventTitle}>{ev.title}</Text>
                <View style={styles.dateBox}>
                  <Text style={styles.dateLabel}>{ev.dateLabel}</Text>
                  <Text style={styles.dateVal}>{ev.dateValue}</Text>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      <PostDetailModal
        slug={selectedPost?.slug || null}
        title={selectedPost?.title}
        onClose={() => setSelectedPost(null)}
      />
      <JobAlertModalMobile visible={alertVisible} onClose={() => setAlertVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  headerBanner: {
    backgroundColor: COLORS.primary,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  badgeText: { color: COLORS.accentAmber, fontSize: 10, fontWeight: "900", letterSpacing: 1 },
  headerTitle: { color: "#ffffff", fontSize: 18, fontWeight: "900", marginTop: 2 },
  headerSub: { color: "#dbeafe", fontSize: 11, marginTop: 2 },
  remindBtn: {
    backgroundColor: COLORS.accentAmber,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  remindText: { color: COLORS.primaryDark, fontWeight: "900", fontSize: 12 },
  body: { padding: 14, gap: 10, paddingBottom: 24 },
  searchInput: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 13,
  },
  filterRow: { gap: 8, paddingVertical: 2 },
  filterPill: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 99,
  },
  filterPillActive: { backgroundColor: COLORS.primaryBright, borderColor: COLORS.primaryBright },
  filterText: { fontSize: 12, fontWeight: "800", color: COLORS.textMuted },
  filterTextActive: { color: "#ffffff" },
  eventCard: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
  },
  eventTop: { flexDirection: "row", alignItems: "center", gap: 8 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99 },
  typeBadgeText: { fontSize: 10, fontWeight: "900" },
  boardText: { fontSize: 11, fontWeight: "700", color: COLORS.textSubtle },
  eventTitle: { fontSize: 14, fontWeight: "800", color: COLORS.primaryDark },
  dateBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: COLORS.bg,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    marginTop: 2,
  },
  dateLabel: { fontSize: 11, fontWeight: "700", color: COLORS.textMuted },
  dateVal: { fontSize: 12, fontWeight: "900", color: COLORS.primary },
});
