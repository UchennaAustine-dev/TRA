import TodoForm from "@/components/TodoForm";
import colors from "@/constants/colors";
import useTodoStore from "@/store/todo-store";
import { Todo } from "@/types/todo";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function AddTodoScreen() {
  const router = useRouter();
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleSubmit = (values: Omit<Todo, "id" | "createdAt">) => {
    addTodo(values);
    router.back();
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <TodoForm onSubmit={handleSubmit} onCancel={handleCancel} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
});
