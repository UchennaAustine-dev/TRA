import TodoForm from "@/components/TodoForm";
import colors from "@/constants/colors";
import useTodoStore from "@/store/todo-store";
import { Todo } from "@/types/todo";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function EditTodoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const todos = useTodoStore((state) => state.todos);
  const updateTodo = useTodoStore((state) => state.updateTodo);

  const todo = todos.find((t) => t.id === id);

  const handleSubmit = (values: Omit<Todo, "id" | "createdAt">) => {
    if (id) {
      updateTodo(id, values);
      router.back();
    }
  };

  const handleCancel = () => {
    router.back();
  };

  if (!todo) {
    return null;
  }

  return (
    <View style={styles.container}>
      <TodoForm
        initialValues={todo}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
});
