import EmptyState from "@/components/EmptyState";
import TodoItem from "@/components/TodoItem";
import colors from "@/constants/colors";
import { FONTS, FONT_SIZE, SPACING } from "@/constants/theme";
import useTodoStore from "@/store/todo-store";
import { getDayName, getMonthYear } from "@/utils/date";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn, FadeInRight } from "react-native-reanimated";

export default function CalendarScreen() {
  const router = useRouter();
  const todos = useTodoStore((state) => state.todos);
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dates, setDates] = useState<Date[]>([]);

  // Generate dates for the next 14 days
  useEffect(() => {
    const generateDates = () => {
      const today = new Date();
      const nextDates: Date[] = [];

      for (let i = 0; i < 14; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        nextDates.push(date);
      }

      return nextDates;
    };

    setDates(generateDates());
  }, []);

  // Filter todos for the selected date
  const todosForSelectedDate = todos.filter((todo) => {
    if (!todo.dueDate) return false;

    const todoDate = new Date(todo.dueDate);
    return (
      todoDate.getDate() === selectedDate.getDate() &&
      todoDate.getMonth() === selectedDate.getMonth() &&
      todoDate.getFullYear() === selectedDate.getFullYear()
    );
  });

  // Sort todos: incomplete first, then by creation date
  const sortedTodos = [...todosForSelectedDate].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const handleEditTodo = (id: string) => {
    router.push({
      pathname: "/edit-todo",
      params: { id },
    });
  };

  // Check if a date has todos
  const hasTodos = (date: Date) => {
    return todos.some((todo) => {
      if (!todo.dueDate) return false;

      const todoDate = new Date(todo.dueDate);
      return (
        todoDate.getDate() === date.getDate() &&
        todoDate.getMonth() === date.getMonth() &&
        todoDate.getFullYear() === date.getFullYear()
      );
    });
  };

  // Count todos for a date
  const countTodos = (date: Date) => {
    return todos.filter((todo) => {
      if (!todo.dueDate) return false;

      const todoDate = new Date(todo.dueDate);
      return (
        todoDate.getDate() === date.getDate() &&
        todoDate.getMonth() === date.getMonth() &&
        todoDate.getFullYear() === date.getFullYear()
      );
    }).length;
  };

  // Format date for display in calendar
  const formatCalendarDate = (date: Date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    ) {
      return "Today";
    } else if (
      date.getDate() === tomorrow.getDate() &&
      date.getMonth() === tomorrow.getMonth() &&
      date.getFullYear() === tomorrow.getFullYear()
    ) {
      return "Tomorrow";
    } else {
      return date.toLocaleDateString("en-US", { weekday: "short" });
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View style={styles.header} entering={FadeIn.duration(500)}>
        <Text style={styles.monthYear}>
          {getMonthYear(selectedDate.toISOString())}
        </Text>
      </Animated.View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.calendarContainer}
      >
        {dates.map((date, index) => {
          const isSelected =
            date.getDate() === selectedDate.getDate() &&
            date.getMonth() === selectedDate.getMonth() &&
            date.getFullYear() === selectedDate.getFullYear();

          const hasTasksForDate = hasTodos(date);
          const taskCount = countTodos(date);

          return (
            <Animated.View
              key={index}
              entering={FadeInRight.delay(index * 50).duration(300)}
            >
              <Pressable
                style={[styles.dateItem, isSelected && styles.selectedDateItem]}
                onPress={() => setSelectedDate(date)}
              >
                <Text
                  style={[
                    styles.dateDay,
                    isSelected && styles.selectedDateText,
                  ]}
                >
                  {formatCalendarDate(date)}
                </Text>
                <Text
                  style={[
                    styles.dateNumber,
                    isSelected && styles.selectedDateText,
                  ]}
                >
                  {date.getDate()}
                </Text>
                {hasTasksForDate && (
                  <View style={styles.taskCountBadge}>
                    <Text style={styles.taskCountText}>{taskCount}</Text>
                  </View>
                )}
              </Pressable>
            </Animated.View>
          );
        })}
      </ScrollView>

      <View style={styles.content}>
        <Text style={styles.dateTitle}>
          {getDayName(selectedDate.toISOString())},{" "}
          {selectedDate.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
          })}
        </Text>

        {sortedTodos.length > 0 ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.todoList}
          >
            {sortedTodos.map((todo, index) => (
              <Animated.View
                key={todo.id}
                entering={FadeInRight.delay(index * 100).duration(400)}
              >
                <TodoItem
                  todo={todo}
                  onToggle={() => toggleTodo(todo.id)}
                  onDelete={() => deleteTodo(todo.id)}
                  onEdit={() => handleEditTodo(todo.id)}
                />
              </Animated.View>
            ))}
          </ScrollView>
        ) : (
          <EmptyState
            title="No tasks for this day"
            subtitle="You can add a task with a due date to see it here"
            image="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80"
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  monthYear: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.xl,
    color: colors.light.text,
    marginBottom: SPACING.sm,
  },
  calendarContainer: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  dateItem: {
    width: 80,
    height: 90,
    borderRadius: 16,
    backgroundColor: colors.light.card,
    alignItems: "center",
    justifyContent: "center",
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: colors.light.border,
    shadowColor: colors.light.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedDateItem: {
    backgroundColor: colors.light.primary,
    borderColor: colors.light.primary,
  },
  dateDay: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.xs,
    color: colors.light.subtext,
    marginBottom: 4,
  },
  dateNumber: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.xl,
    color: colors.light.text,
  },
  selectedDateText: {
    color: "#fff",
  },
  taskCountBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: colors.light.accent,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  taskCountText: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.xs,
    color: "#fff",
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.md,
  },
  dateTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.lg,
    color: colors.light.text,
    marginBottom: SPACING.md,
  },
  todoList: {
    paddingBottom: SPACING.xxl,
  },
});
