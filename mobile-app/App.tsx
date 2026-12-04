import React, { useState } from "react";
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import JobsScreen from "./src/screens/JobsScreen";
import TypingHubScreen from "./src/screens/TypingHubScreen";
import StudentToolsScreen from "./src/screens/StudentToolsScreen";
import ExamCalendarScreen from "./src/screens/ExamCalendarScreen";
import MoreScreen from "./src/screens/MoreScreen";
import { COLORS } from "./src/theme";

type MainTab = "jobs" | "typing" | "tools" | "calendar" | "more";

const TABS: Array<{ id: MainTab; label: string; icon: string }> = [
  { id: "jobs", label: "Jobs", icon: "briefcase" },
  { id: "typing", label: "RV Typing", icon: "speedometer" },
  { id: "tools", label: "Tools", icon: "construct" },
  { id: "calendar", label: "Calendar", icon: "calendar" },
  { id: "more", label: "More", icon: "grid" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>("jobs");

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <View style={styles.content}>
          {activeTab === "jobs" && (
            <JobsScreen
              onGoToTyping={() => setActiveTab("typing")}
              onGoToTools={() => setActiveTab("tools")}
              onGoToCalendar={() => setActiveTab("calendar")}
            />
          )}
          {activeTab === "typing" && <TypingHubScreen />}
          {activeTab === "tools" && <StudentToolsScreen />}
          {activeTab === "calendar" && <ExamCalendarScreen />}
          {activeTab === "more" && <MoreScreen />}
        </View>

        {/* Bottom Navigation Bar */}
        <View style={styles.tabBar}>
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                onPress={() => setActiveTab(tab.id)}
                style={[styles.tabItem, active && styles.tabItemActive]}
              >
                <Ionicons
                  name={tab.icon}
                  size={20}
                  color={active ? COLORS.primaryDark : "#cbd5e1"}
                />
                <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{tab.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#ffffff" },
  content: { flex: 1, backgroundColor: COLORS.bg },
  tabBar: {
    flexDirection: "row",
    backgroundColor: COLORS.primaryDark,
    paddingHorizontal: 6,
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.12)",
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    borderRadius: 12,
    gap: 2,
  },
  tabItemActive: {
    backgroundColor: COLORS.accentAmber,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#cbd5e1",
  },
  tabLabelActive: {
    color: COLORS.primaryDark,
    fontWeight: "900",
  },
});
