import colors from "@/constants/colors";
import { CATEGORIES, FONTS, FONT_SIZE, SPACING } from "@/constants/theme";
import { Todo } from "@/types/todo";
import { formatDate, formatTime } from "@/utils/date";
import { Bell, Check, Clock, Edit, Trash2 } from "lucide-react-native";
import React from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

type TodoItemProps = {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: () => void;
};

const TodoItem = ({ todo, onToggle, onDelete, onEdit }: TodoItemProps) => {
  const category = CATEGORIES.find((cat) => cat.id === todo.category);
  const scale = useSharedValue(1);

  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handleToggle = () => {
    scale.value = withTiming(
      0.95,
      { duration: 100, easing: Easing.inOut(Easing.ease) },
      () => {
        scale.value = withTiming(1, {
          duration: 100,
          easing: Easing.inOut(Easing.ease),
        });
      }
    );
    onToggle();
  };

  return (
    <Animated.View style={[styles.container, animatedStyles]}>
      <View style={styles.leftSection}>
        <Pressable
          style={[
            styles.checkbox,
            todo.completed && styles.checkboxChecked,
            {
              backgroundColor: todo.completed
                ? category?.color || colors.light.primary
                : "transparent",
            },
          ]}
          onPress={handleToggle}
          hitSlop={8}
        >
          {todo.completed && <Check size={16} color="#fff" />}
        </Pressable>
      </View>

      <View style={styles.contentSection}>
        <View style={styles.titleRow}>
          <Text
            style={[styles.title, todo.completed && styles.completedTitle]}
            numberOfLines={1}
          >
            {todo.title}
          </Text>
          {category && (
            <View
              style={[
                styles.categoryBadge,
                { backgroundColor: `${category.color}20` },
              ]}
            >
              <Text style={[styles.categoryText, { color: category.color }]}>
                {category.name}
              </Text>
            </View>
          )}
        </View>

        {todo.description ? (
          <Text
            style={[styles.description, todo.completed && styles.completedText]}
            numberOfLines={2}
          >
            {todo.description}
          </Text>
        ) : null}

        <View style={styles.metaRow}>
          {todo.dueDate ? (
            <View style={styles.metaItem}>
              <Clock size={14} color={colors.light.subtext} />
              <Text style={styles.metaText}>{formatDate(todo.dueDate)}</Text>
            </View>
          ) : null}

          {todo.reminder ? (
            <View style={styles.metaItem}>
              <Bell size={14} color={colors.light.accent} />
              <Text style={[styles.metaText, { color: colors.light.accent }]}>
                {formatTime(todo.reminder.time)}
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.actionButton} onPress={onEdit} hitSlop={8}>
          <Edit size={18} color={colors.light.primary} />
        </Pressable>
        <Pressable style={styles.actionButton} onPress={onDelete} hitSlop={8}>
          <Trash2 size={18} color={colors.light.danger} />
        </Pressable>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.light.card,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...Platform.select({
      ios: {
        shadowColor: colors.light.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.05)",
      },
    }),
  },
  leftSection: {
    marginRight: SPACING.sm,
    justifyContent: "center",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.light.primary,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  checkboxChecked: {
    backgroundColor: colors.light.primary,
    borderColor: "transparent",
  },
  contentSection: {
    flex: 1,
    justifyContent: "center",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: SPACING.xs,
  },
  title: {
    fontSize: FONT_SIZE.md,
    fontFamily: FONTS.medium,
    color: colors.light.text,
    flexShrink: 1,
  },
  completedTitle: {
    textDecorationLine: "line-through",
    color: colors.light.subtext,
  },
  description: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONTS.regular,
    color: colors.light.subtext,
    marginTop: 4,
  },
  completedText: {
    color: colors.light.subtext,
    opacity: 0.7,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: SPACING.xs,
    gap: SPACING.md,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONTS.regular,
    color: colors.light.subtext,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONTS.medium,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  actionButton: {
    padding: 4,
  },
});

export default TodoItem;
