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
import { FALLBACK_CATEGORIES, getItemSlug, IPortalItem, ISarkariCategories } from "../data/typingData";
import { fetchPortalUpdates } from "../services/api";
import { COLORS, QUICK_COLORS } from "../theme";
import PostDetailModal from "../components/PostDetailModal";
import JobAlertModalMobile from "../components/JobAlertModalMobile";

type CategoryTabKey = keyof ISarkariCategories;

const CATEGORY_TABS: Array<{ key: CategoryTabKey; label: string; color: string }> = [
  { key: "latestJob", label: "Latest Jobs", color: COLORS.emerald },
  { key: "admitCard", label: "Admit Cards", color: COLORS.orange },
  { key: "result", label: "Results", color: COLORS.primaryBright },
  { key: "answerKey", label: "Answer Keys", color: COLORS.purple },
  { key: "syllabus", label: "Syllabus", color: "#4f46e5" },
  { key: "admission", label: "Admission", color: COLORS.cyan },
  { key: "important", label: "Important", color: COLORS.accentAmberDark },
];

export default function JobsScreen({
  onGoToTyping,
  onGoToTools,
  onGoToCalendar,
}: {
  onGoToTyping: () => void;
  onGoToTools: () => void;
  onGoToCalendar: () => void;
}) {
  const [categories, setCategories] = useState<ISarkariCategories>(FALLBACK_CATEGORIES);
  const [hotUpdates, setHotUpdates] = useState<IPortalItem[]>([]);
  const [isLive, setIsLive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<CategoryTabKey>("latestJob");
  const [selectedPost, setSelectedPost] = useState<{ slug: string; title: string } | null>(null);
  const [alertVisible, setAlertVisible] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    const res = await fetchPortalUpdates();
    setCategories(res.categories);
    setHotUpdates(res.hotUpdates);
    setIsLive(res.live);
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const todayFormatted = useMemo(
    () =>
      new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    []
  );

  const filteredQuick = useMemo(() => {
    const list = hotUpdates.length ? hotUpdates : categories.latestJob;
    if (!query.trim()) return list.slice(0, 8);
    return list.filter((i) => i.title.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 8);
  }, [hotUpdates, categories.latestJob, query]);

  const activeItems = useMemo(() => {
    const items = categories[activeTab] || [];
    if (!query.trim()) return items;
    return items.filter((i) => i.title.toLowerCase().includes(query.trim().toLowerCase()));
  }, [categories, activeTab, query]);

  const activeTabMeta = CATEGORY_TABS.find((t) => t.key === activeTab) || CATEGORY_TABS[0];

  return (
    <View style={styles.container}>
      {/* Brand Header */}
      <View style={styles.brandBar}>
        <View style={styles.brandLeft}>
          <View style={styles.ssCircle}>
            <Text style={styles.ssText}>SS</Text>
          </View>
          <View>
            <Text style={styles.brandTitle}>
              Sarkari<Text style={{ color: COLORS.primaryBright }}>Selection</Text>
              <Text style={{ fontSize: 11, color: COLORS.primaryBright }}>™</Text>
            </Text>
            <Text style={styles.brandSub}>
              {todayFormatted} • {isLive ? "Live Sync" : "Offline Preview"}
            </Text>
          </View>
        </View>
        <View style={styles.brandActions}>
          <TouchableOpacity onPress={onGoToTyping} style={styles.rvPill}>
            <Ionicons name="desktop-outline" size={14} color="#ffffff" />
            <Text style={styles.rvPillText}>RV Typing</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setAlertVisible(true)} style={styles.bellBtn} accessibilityLabel="Job Alerts">
            <Ionicons name="notifications" size={18} color={COLORS.primaryDark} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)} colors={[COLORS.primary]} />}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search Input */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={17} color={COLORS.textSubtle} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search jobs, results, admit cards..."
            placeholderTextColor={COLORS.textSubtle}
            style={styles.searchInput}
          />
          {query ? (
            <TouchableOpacity onPress={() => setQuery("")}>
              <Ionicons name="close-circle" size={18} color={COLORS.textSubtle} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Compact Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.welcomeBadge}>
            <Text style={styles.welcomeText}>Welcome to India&apos;s Leading Portal</Text>
          </View>
          <Text style={styles.heroTitle}>
            Sarkari<Text style={{ color: "#60a5fa" }}>Selection</Text>™
          </Text>
          <Text style={styles.heroSub}>
            Latest Govt Jobs, Admit Cards, Exam Results, Student Tools &amp; Multilingual Typing Practice in one app.
          </Text>
          <View style={styles.heroActions}>
            <TouchableOpacity onPress={onGoToTyping} style={styles.heroPrimaryBtn}>
              <Ionicons name="speedometer" size={16} color="#ffffff" />
              <Text style={styles.heroPrimaryText}>Explore Typing Practice →</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onGoToTools} style={styles.heroSecondaryBtn}>
              <Ionicons name="construct" size={15} color={COLORS.primaryDark} />
              <Text style={styles.heroSecondaryText}>Tools</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Action Pills: Exam Calendar & Job Alerts */}
        <View style={styles.quickActionStrip}>
          <TouchableOpacity onPress={onGoToCalendar} style={styles.actionCard}>
            <Ionicons name="calendar" size={18} color={COLORS.primaryBright} />
            <Text style={styles.actionCardText}>Exam Calendar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setAlertVisible(true)} style={[styles.actionCard, styles.actionCardAmber]}>
            <Ionicons name="notifications" size={18} color={COLORS.primaryDark} />
            <Text style={styles.actionCardText}>Job Alerts (Free / ₹100/yr)</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Links (2-Column Colorful Grid) */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Quick Links</Text>
          <Text style={styles.sectionHint}>Tap any update for details</Text>
        </View>

        {loading ? (
          <ActivityIndicator size="small" color={COLORS.primary} style={{ marginVertical: 14 }} />
        ) : (
          <View style={styles.quickGrid}>
            {filteredQuick.map((item, index) => (
              <TouchableOpacity
                key={`${getItemSlug(item)}-${index}`}
                onPress={() => setSelectedPost({ slug: getItemSlug(item), title: item.title })}
                style={[styles.quickCard, { backgroundColor: QUICK_COLORS[index % QUICK_COLORS.length] }]}
              >
                <View style={styles.quickIconBox}>
                  <Ionicons name="document-text" size={15} color={COLORS.primaryBright} />
                </View>
                <Text style={styles.quickCardText} numberOfLines={2}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Category Filter Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catScroll}>
          {CATEGORY_TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                style={[styles.catPill, active && { backgroundColor: tab.color, borderColor: tab.color }]}
              >
                <Text style={[styles.catPillText, active && { color: "#ffffff" }]}>{tab.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Sarkari Result-Style Update Card */}
        <View style={styles.updateCard}>
          <View style={[styles.updateCardHeader, { backgroundColor: activeTabMeta.color }]}>
            <Text style={styles.updateCardTitle}>{activeTabMeta.label}</Text>
            <Text style={styles.updateCount}>{activeItems.length} Updates</Text>
          </View>
          <View style={styles.updateList}>
            {activeItems.length === 0 ? (
              <Text style={styles.emptyText}>No updates match your search.</Text>
            ) : (
              activeItems.slice(0, 18).map((item, idx) => (
                <TouchableOpacity
                  key={`${activeTab}-${getItemSlug(item)}-${idx}`}
                  onPress={() => setSelectedPost({ slug: getItemSlug(item), title: item.title })}
                  style={styles.updateItemRow}
                >
                  <View style={[styles.bullet, { backgroundColor: activeTabMeta.color }]} />
                  <Text style={styles.updateLink}>{item.title}</Text>
                </TouchableOpacity>
              ))
            )}
          </View>
        </View>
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
  brandBar: {
    backgroundColor: "#ffffff",
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  brandLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  ssCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLORS.accentAmber,
  },
  ssText: { color: "#ffffff", fontWeight: "900", fontSize: 15 },
  brandTitle: { fontSize: 17, fontWeight: "900", color: COLORS.primaryDark },
  brandSub: { fontSize: 11, fontWeight: "600", color: COLORS.textSubtle },
  brandActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  rvPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: COLORS.emerald,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 99,
  },
  rvPillText: { color: "#ffffff", fontSize: 11, fontWeight: "900" },
  bellBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.accentAmber,
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: { padding: 14, gap: 12, paddingBottom: 24 },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 13, color: COLORS.text, paddingVertical: 2 },
  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    padding: 16,
  },
  welcomeBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.14)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  welcomeText: { color: COLORS.accentAmber, fontSize: 10, fontWeight: "900", textTransform: "uppercase" },
  heroTitle: { fontSize: 26, fontWeight: "900", color: "#ffffff", marginTop: 6 },
  heroSub: { fontSize: 12, color: "#dbeafe", marginTop: 4, lineHeight: 17 },
  heroActions: { flexDirection: "row", gap: 8, marginTop: 12 },
  heroPrimaryBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: COLORS.emerald,
    paddingVertical: 10,
    borderRadius: 12,
  },
  heroPrimaryText: { color: "#ffffff", fontSize: 12, fontWeight: "900" },
  heroSecondaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    backgroundColor: COLORS.accentAmber,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  heroSecondaryText: { color: COLORS.primaryDark, fontSize: 12, fontWeight: "900" },
  quickActionStrip: { flexDirection: "row", gap: 8 },
  actionCard: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionCardAmber: { backgroundColor: "#fef3c7", borderColor: "#fde68a" },
  actionCardText: { fontSize: 11, fontWeight: "800", color: COLORS.primaryDark },
  sectionHeaderRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: { fontSize: 17, fontWeight: "900", color: COLORS.primaryDark },
  sectionHint: { fontSize: 11, fontWeight: "600", color: COLORS.textSubtle },
  quickGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  quickCard: {
    width: "48.8%",
    borderRadius: 12,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    minHeight: 54,
  },
  quickIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  quickCardText: { flex: 1, color: "#ffffff", fontSize: 11, fontWeight: "800", lineHeight: 15 },
  catScroll: { gap: 8, paddingVertical: 2 },
  catPill: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 99,
  },
  catPillText: { fontSize: 12, fontWeight: "800", color: COLORS.textMuted },
  updateCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  updateCardHeader: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  updateCardTitle: { color: "#ffffff", fontSize: 16, fontWeight: "900" },
  updateCount: { color: "#ffffff", fontSize: 11, fontWeight: "800", opacity: 0.9 },
  updateList: { padding: 14, gap: 11 },
  updateItemRow: { flexDirection: "row", alignItems: "flex-start", gap: 9 },
  bullet: { width: 7, height: 7, borderRadius: 4, marginTop: 7 },
  updateLink: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.primary,
    textDecorationLine: "underline",
    lineHeight: 21,
  },
  emptyText: { fontSize: 13, color: COLORS.textSubtle, textAlign: "center", paddingVertical: 12 },
});
