import EmptyState from "@/components/EmptyState";
import colors from "@/constants/colors";
import { FONTS, FONT_SIZE, SPACING } from "@/constants/theme";
import useTodoStore from "@/store/todo-store";
import { formatDateTime } from "@/utils/date";
import { requestNotificationPermissions } from "@/utils/notifications";
import { useRouter } from "expo-router";
import {
  Bell,
  BellOff,
  Calendar as CalendarIcon,
  Clock,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function RemindersScreen() {
  const router = useRouter();
  const todos = useTodoStore((state) => state.todos);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    if (Platform.OS !== "web") {
      checkPermissions();
    } else {
      setHasPermission(false);
    }
  }, []);

  const checkPermissions = async () => {
    const permission = await requestNotificationPermissions();
    setHasPermission(permission);
  };

  // Get todos with reminders
  const todosWithReminders = todos.filter((todo) => todo.reminder);

  // Sort by reminder date
  const sortedReminders = [...todosWithReminders].sort((a, b) => {
    if (!a.reminder || !b.reminder) return 0;

    const dateA = new Date(`${a.reminder.date}T${a.reminder.time}`);
    const dateB = new Date(`${b.reminder.date}T${b.reminder.time}`);

    return dateA.getTime() - dateB.getTime();
  });

  // Group reminders by date
  const groupedReminders: { [key: string]: typeof sortedReminders } = {};

  sortedReminders.forEach((todo) => {
    if (!todo.reminder) return;

    const date = todo.reminder.date;
    if (!groupedReminders[date]) {
      groupedReminders[date] = [];
    }

    groupedReminders[date].push(todo);
  });

  // Sort dates
  const sortedDates = Object.keys(groupedReminders).sort((a, b) => {
    return new Date(a).getTime() - new Date(b).getTime();
  });

  const handleEditTodo = (id: string) => {
    router.push({
      pathname: "/edit-todo",
      params: { id },
    });
  };

  if (Platform.OS !== "web" && hasPermission === false) {
    return (
      <View style={styles.container}>
        <EmptyState
          title="Notifications Disabled"
          subtitle="Please enable notifications in your device settings to receive reminders"
          image="https://images.unsplash.com/photo-1586769852044-692d6e3703f2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80"
        />
      </View>
    );
  }

  if (Platform.OS === "web") {
    return (
      <View style={styles.container}>
        <EmptyState
          title="Reminders on Web"
          subtitle="Reminders are only available on mobile devices. Please use the mobile app to set and receive reminders."
          image="https://images.unsplash.com/photo-1586769852044-692d6e3703f2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80"
        />
      </View>
    );
  }

  if (sortedReminders.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState
          title="No Reminders Set"
          subtitle="Add reminders to your tasks to get notified when they're due"
          image="https://images.unsplash.com/photo-1495364141860-b0d9b3b1aff9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Bell size={24} color={colors.light.primary} />
        <Text style={styles.headerTitle}>Upcoming Reminders</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {sortedDates.map((date, dateIndex) => (
          <View key={date} style={styles.dateGroup}>
            <View style={styles.dateHeader}>
              <CalendarIcon size={18} color={colors.light.primary} />
              <Text style={styles.dateTitle}>
                {new Date(date).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </Text>
            </View>

            {groupedReminders[date].map((todo, todoIndex) => {
              if (!todo.reminder) return null;

              const reminderTime = new Date(
                `${todo.reminder.date}T${todo.reminder.time}`
              );
              const isPast = reminderTime < new Date();

              return (
                <Animated.View
                  key={todo.id}
                  entering={FadeInDown.delay(
                    dateIndex * 100 + todoIndex * 50
                  ).duration(400)}
                >
                  <Pressable
                    style={[
                      styles.reminderItem,
                      isPast && styles.pastReminderItem,
                    ]}
                    onPress={() => handleEditTodo(todo.id)}
                  >
                    <View style={styles.reminderIcon}>
                      {isPast ? (
                        <BellOff size={20} color={colors.light.subtext} />
                      ) : (
                        <Bell size={20} color={colors.light.accent} />
                      )}
                    </View>

                    <View style={styles.reminderContent}>
                      <Text
                        style={[
                          styles.reminderTitle,
                          isPast && styles.pastReminderText,
                        ]}
                        numberOfLines={1}
                      >
                        {todo.title}
                      </Text>

                      {todo.description ? (
                        <Text
                          style={[
                            styles.reminderDescription,
                            isPast && styles.pastReminderText,
                          ]}
                          numberOfLines={1}
                        >
                          {todo.description}
                        </Text>
                      ) : null}

                      <View style={styles.reminderTimeRow}>
                        <Clock
                          size={14}
                          color={
                            isPast ? colors.light.subtext : colors.light.primary
                          }
                        />
                        <Text
                          style={[
                            styles.reminderTime,
                            isPast && styles.pastReminderText,
                          ]}
                        >
                          {formatDateTime(
                            todo.reminder.date,
                            todo.reminder.time
                          )}
                        </Text>
                      </View>
                    </View>

                    <View
                      style={[
                        styles.reminderStatus,
                        isPast
                          ? styles.pastReminderStatus
                          : styles.upcomingReminderStatus,
                      ]}
                    >
                      <Text
                        style={[
                          styles.reminderStatusText,
                          isPast
                            ? styles.pastReminderStatusText
                            : styles.upcomingReminderStatusText,
                        ]}
                      >
                        {isPast ? "Past" : "Upcoming"}
                      </Text>
                    </View>
                  </Pressable>
                </Animated.View>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
  },
  headerTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.lg,
    color: colors.light.text,
    marginLeft: SPACING.sm,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  dateGroup: {
    marginBottom: SPACING.lg,
  },
  dateHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.sm,
  },
  dateTitle: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.md,
    color: colors.light.text,
    marginLeft: SPACING.xs,
  },
  reminderItem: {
    flexDirection: "row",
    backgroundColor: colors.light.card,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    shadowColor: colors.light.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  pastReminderItem: {
    opacity: 0.7,
  },
  reminderIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${colors.light.accent}15`,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.sm,
  },
  reminderContent: {
    flex: 1,
    justifyContent: "center",
  },
  reminderTitle: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.md,
    color: colors.light.text,
    marginBottom: 2,
  },
  reminderDescription: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: colors.light.subtext,
    marginBottom: 4,
  },
  reminderTimeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  reminderTime: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.xs,
    color: colors.light.primary,
  },
  pastReminderText: {
    color: colors.light.subtext,
  },
  reminderStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  upcomingReminderStatus: {
    backgroundColor: `${colors.light.primary}15`,
  },
  pastReminderStatus: {
    backgroundColor: `${colors.light.subtext}15`,
  },
  reminderStatusText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.xs,
  },
  upcomingReminderStatusText: {
    color: colors.light.primary,
  },
  pastReminderStatusText: {
    color: colors.light.subtext,
  },
});
