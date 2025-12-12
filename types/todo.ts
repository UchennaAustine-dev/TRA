export type Category = {
  id: string;
  name: string;
  color: string;
};

export type ReminderTime = {
  date: string;
  time: string;
};

export type Todo = {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  dueDate?: string;
  category: string;
  priority: "low" | "medium" | "high";
  reminder?: ReminderTime;
  notificationId?: string;
};

export type TodoStore = {
  todos: Todo[];
  addTodo: (todo: Omit<Todo, "id" | "createdAt">) => void;
  toggleTodo: (id: string) => void;
  updateTodo: (
    id: string,
    updates: Partial<Omit<Todo, "id" | "createdAt">>
  ) => void;
  deleteTodo: (id: string) => void;
};
