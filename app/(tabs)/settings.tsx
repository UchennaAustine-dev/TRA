import colors from "@/constants/colors";
import { FONTS, FONT_SIZE, SPACING } from "@/constants/theme";
import useTodoStore from "@/store/todo-store";
import { useRouter } from "expo-router";
import {
  Bell,
  ExternalLink,
  HelpCircle,
  Info,
  Moon,
  Trash2,
} from "lucide-react-native";
import React from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function SettingsScreen() {
  const router = useRouter();
  const todos = useTodoStore((state) => state.todos);
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const todosWithReminders = todos.filter((todo) => todo.reminder).length;

  const handleClearCompleted = () => {
    if (completedTodos === 0) {
      Alert.alert(
        "No completed tasks",
        "There are no completed tasks to clear."
      );
      return;
    }

    Alert.alert(
      "Clear completed tasks",
      "Are you sure you want to delete all completed tasks?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => {
            const todoStore = useTodoStore.getState();
            todos.forEach((todo) => {
              if (todo.completed) {
                todoStore.deleteTodo(todo.id);
              }
            });
          },
        },
      ]
    );
  };

  const handleResetAll = () => {
    Alert.alert(
      "Reset all data",
      "Are you sure you want to delete all tasks? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            // This will reset the entire store to its initial state
            useTodoStore.setState({ todos: [] });
          },
        },
      ]
    );
  };

  const handleAbout = () => {
    router.push("/modal");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSubtitle}>Customize your experience</Text>
      </View>

      <View style={styles.statsContainer}>
        <Animated.View
          style={styles.statItem}
          entering={FadeInDown.delay(100).duration(400)}
        >
          <Text style={styles.statNumber}>{todos.length}</Text>
          <Text style={styles.statLabel}>Total Tasks</Text>
        </Animated.View>
        <View style={styles.statDivider} />
        <Animated.View
          style={styles.statItem}
          entering={FadeInDown.delay(200).duration(400)}
        >
          <Text style={styles.statNumber}>{completedTodos}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </Animated.View>
        <View style={styles.statDivider} />
        <Animated.View
          style={styles.statItem}
          entering={FadeInDown.delay(300).duration(400)}
        >
          <Text style={styles.statNumber}>{todosWithReminders}</Text>
          <Text style={styles.statLabel}>Reminders</Text>
        </Animated.View>
      </View>

      <Text style={styles.sectionTitle}>Preferences</Text>

      <Animated.View entering={FadeInDown.delay(400).duration(400)}>
        <View style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Bell size={20} color={colors.light.primary} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Notifications</Text>
            <Text style={styles.settingDescription}>
              Receive reminders for your tasks
            </Text>
          </View>
          <Switch
            value={true}
            onValueChange={() => {}}
            trackColor={{
              false: colors.light.border,
              true: `${colors.light.primary}80`,
            }}
            thumbColor={colors.light.primary}
          />
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(500).duration(400)}>
        <View style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Moon size={20} color={colors.light.primary} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Dark Mode</Text>
            <Text style={styles.settingDescription}>Switch to dark theme</Text>
          </View>
          <Switch
            value={false}
            onValueChange={() => {}}
            trackColor={{
              false: colors.light.border,
              true: `${colors.light.primary}80`,
            }}
            thumbColor={
              Platform.OS === "ios" ? undefined : colors.light.primary
            }
          />
        </View>
      </Animated.View>

      <Text style={styles.sectionTitle}>Data Management</Text>

      <Animated.View entering={FadeInDown.delay(600).duration(400)}>
        <Pressable style={styles.settingItem} onPress={handleClearCompleted}>
          <View style={styles.settingIconContainer}>
            <Trash2 size={20} color={colors.light.primary} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Clear Completed Tasks</Text>
            <Text style={styles.settingDescription}>
              Remove all completed tasks
            </Text>
          </View>
          <ExternalLink size={18} color={colors.light.subtext} />
        </Pressable>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(700).duration(400)}>
        <Pressable style={styles.settingItem} onPress={handleResetAll}>
          <View
            style={[
              styles.settingIconContainer,
              { backgroundColor: `${colors.light.danger}20` },
            ]}
          >
            <Trash2 size={20} color={colors.light.danger} />
          </View>
          <View style={styles.settingContent}>
            <Text style={[styles.settingTitle, { color: colors.light.danger }]}>
              Reset All Data
            </Text>
            <Text style={styles.settingDescription}>
              Delete all tasks and settings
            </Text>
          </View>
          <ExternalLink size={18} color={colors.light.subtext} />
        </Pressable>
      </Animated.View>

      <Text style={styles.sectionTitle}>About</Text>

      <Animated.View entering={FadeInDown.delay(800).duration(400)}>
        <Pressable style={styles.settingItem} onPress={handleAbout}>
          <View style={styles.settingIconContainer}>
            <Info size={20} color={colors.light.primary} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>About This App</Text>
            <Text style={styles.settingDescription}>
              Learn more about the app
            </Text>
          </View>
          <ExternalLink size={18} color={colors.light.subtext} />
        </Pressable>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(900).duration(400)}>
        <Pressable style={styles.settingItem} onPress={() => {}}>
          <View style={styles.settingIconContainer}>
            <HelpCircle size={20} color={colors.light.primary} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Help & Support</Text>
            <Text style={styles.settingDescription}>
              Get help with using the app
            </Text>
          </View>
          <ExternalLink size={18} color={colors.light.subtext} />
        </Pressable>
      </Animated.View>

      <Text style={styles.footerText}>Made with ♥ by Rork</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
  contentContainer: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  header: {
    marginBottom: SPACING.lg,
  },
  headerTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.xxl,
    color: colors.light.text,
  },
  headerSubtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.md,
    color: colors.light.subtext,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: colors.light.card,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    shadowColor: colors.light.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZE.xxl,
    color: colors.light.primary,
    marginBottom: SPACING.xs,
  },
  statLabel: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: colors.light.subtext,
  },
  statDivider: {
    width: 1,
    height: "80%",
    backgroundColor: colors.light.border,
    alignSelf: "center",
  },
  sectionTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.md,
    color: colors.light.text,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.xs,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.light.card,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    shadowColor: colors.light.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${colors.light.primary}20`,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.md,
    color: colors.light.text,
    marginBottom: 2,
  },
  settingDescription: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: colors.light.subtext,
  },
  footerText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: colors.light.subtext,
    textAlign: "center",
    marginTop: SPACING.xl,
  },
});
