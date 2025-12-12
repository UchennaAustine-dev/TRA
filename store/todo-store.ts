import { TodoStore } from "@/types/todo";
import {
  cancelNotification,
  scheduleNotification,
} from "@/utils/notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const useTodoStore = create<TodoStore>()(
  persist(
    (set, get) => ({
      todos: [],
      addTodo: (todo) => {
        const id = Math.random().toString(36).substring(2, 9);
        const newTodo = {
          ...todo,
          id,
          createdAt: new Date().toISOString(),
        };

        // Schedule notification if reminder is set and not on web
        if (Platform.OS !== "web" && newTodo.reminder) {
          const reminderDate = new Date(
            `${newTodo.reminder.date}T${newTodo.reminder.time}`
          );

          if (reminderDate > new Date()) {
            scheduleNotification(
              id,
              newTodo.title,
              newTodo.description || "Time to complete this task!",
              reminderDate
            ).then((notificationId) => {
              if (notificationId) {
                newTodo.notificationId = notificationId;
                set((state) => ({
                  todos: [...state.todos, newTodo],
                }));
              }
            });
          } else {
            set((state) => ({
              todos: [...state.todos, newTodo],
            }));
          }
        } else {
          set((state) => ({
            todos: [...state.todos, newTodo],
          }));
        }
      },
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        })),
      updateTodo: (id, updates) => {
        const currentTodo = get().todos.find((todo) => todo.id === id);
        if (!currentTodo) return;

        // Handle notification updates if reminder changed
        if (Platform.OS !== "web") {
          // Cancel existing notification if there was one
          if (currentTodo.notificationId) {
            cancelNotification(currentTodo.notificationId);
          }

          // Schedule new notification if reminder is set
          if (updates.reminder) {
            const reminderDate = new Date(
              `${updates.reminder.date}T${updates.reminder.time}`
            );

            if (reminderDate > new Date()) {
              scheduleNotification(
                id,
                updates.title || currentTodo.title,
                updates.description ||
                  currentTodo.description ||
                  "Time to complete this task!",
                reminderDate
              ).then((notificationId) => {
                if (notificationId) {
                  set((state) => ({
                    todos: state.todos.map((todo) =>
                      todo.id === id
                        ? { ...todo, ...updates, notificationId }
                        : todo
                    ),
                  }));
                }
              });
              return;
            }
          }
        }

        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, ...updates } : todo
          ),
        }));
      },
      deleteTodo: (id) => {
        const todoToDelete = get().todos.find((todo) => todo.id === id);

        // Cancel notification if it exists and not on web
        if (Platform.OS !== "web" && todoToDelete?.notificationId) {
          cancelNotification(todoToDelete.notificationId);
        }

        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },
    }),
    {
      name: "todo-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useTodoStore;
