import AddTodoButton from "@/components/AddTodoButton";
import CategoryFilter from "@/components/CategoryFilter";
import EmptyState from "@/components/EmptyState";
import TodoItem from "@/components/TodoItem";
import colors from "@/constants/colors";
import { FONTS, FONT_SIZE, SPACING } from "@/constants/theme";
import useTodoStore from "@/store/todo-store";
import { Todo } from "@/types/todo";
import { useRouter } from "expo-router";
import { CheckCircle2, Search } from "lucide-react-native";
import React, { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function TasksScreen() {
  const router = useRouter();
  const todos = useTodoStore((state) => state.todos);
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showCompleted, setShowCompleted] = useState(true);

  const handleAddTodo = () => {
    router.push("/add-todo");
  };

  const handleEditTodo = (id: string) => {
    router.push({
      pathname: "/edit-todo",
      params: { id },
    });
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch =
      todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (todo.description &&
        todo.description.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === null || todo.category === selectedCategory;

    const matchesCompletionStatus = showCompleted || !todo.completed;

    return matchesSearch && matchesCategory && matchesCompletionStatus;
  });

  // Sort todos: incomplete first, then by due date, then by creation date
  const sortedTodos = [...filteredTodos].sort((a, b) => {
    // First sort by completion status
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }

    // Then sort by due date if available
    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    }

    // Put todos with due dates before those without
    if (a.dueDate && !b.dueDate) return -1;
    if (!a.dueDate && b.dueDate) return 1;

    // Finally sort by creation date
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const renderItem = useCallback(
    ({ item, index }: { item: Todo; index: number }) => (
      <Animated.View entering={FadeInDown.delay(index * 100).duration(400)}>
        <TodoItem
          todo={item}
          onToggle={() => toggleTodo(item.id)}
          onDelete={() => deleteTodo(item.id)}
          onEdit={() => handleEditTodo(item.id)}
        />
      </Animated.View>
    ),
    [toggleTodo, deleteTodo]
  );

  const keyExtractor = (item: Todo) => item.id;

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello there,</Text>
        <Text style={styles.subtitle}>Let's organize your tasks</Text>
      </View>

      <View style={styles.searchContainer}>
        <Search
          size={20}
          color={colors.light.subtext}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search tasks..."
          placeholderTextColor={colors.light.subtext}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.filterRow}>
        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <View style={styles.completionToggle}>
          <Text style={styles.completionText}>
            {completedCount}/{totalCount} completed
          </Text>
          <CheckCircle2
            size={20}
            color={showCompleted ? colors.light.primary : colors.light.subtext}
            onPress={() => setShowCompleted(!showCompleted)}
          />
        </View>
      </View>

      {sortedTodos.length > 0 ? (
        <FlatList
          data={sortedTodos}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <EmptyState />
      )}

      <AddTodoButton onPress={handleAddTodo} />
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
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  greeting: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.xxl,
    color: colors.light.text,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.md,
    color: colors.light.subtext,
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.light.card,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.md,
    borderRadius: 16,
    paddingHorizontal: SPACING.md,
    shadowColor: colors.light.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    height: 50,
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.md,
    color: colors.light.text,
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: SPACING.md,
  },
  completionToggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  completionText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.xs,
    color: colors.light.subtext,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl * 2,
  },
});
