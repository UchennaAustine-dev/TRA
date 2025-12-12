import colors from "@/constants/colors";
import { CATEGORIES, FONTS, FONT_SIZE, SPACING } from "@/constants/theme";
import { ReminderTime, Todo } from "@/types/todo";
import { formatTime, generateTimeSlots } from "@/utils/date";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Bell, Calendar, X } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

type TodoFormProps = {
  initialValues?: Partial<Todo>;
  onSubmit: (values: Omit<Todo, "id" | "createdAt">) => void;
  onCancel: () => void;
};

const TodoForm = ({ initialValues, onSubmit, onCancel }: TodoFormProps) => {
  const [title, setTitle] = useState(initialValues?.title || "");
  const [description, setDescription] = useState(
    initialValues?.description || ""
  );
  const [category, setCategory] = useState(initialValues?.category || "other");
  const [priority, setPriority] = useState<"low" | "medium" | "high">(
    initialValues?.priority || "medium"
  );
  const [dueDate, setDueDate] = useState<Date | undefined>(
    initialValues?.dueDate ? new Date(initialValues.dueDate) : undefined
  );
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Reminder state
  const [reminder, setReminder] = useState<ReminderTime | undefined>(
    initialValues?.reminder
  );
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [timePickerMode, setTimePickerMode] = useState<"date" | "time">("date");
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [showTimeSlots, setShowTimeSlots] = useState(false);

  useEffect(() => {
    if (Platform.OS !== "web") {
      setTimeSlots(generateTimeSlots());
    }
  }, []);

  const handleSubmit = () => {
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate: dueDate?.toISOString(),
      completed: initialValues?.completed || false,
      reminder,
    });
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const clearDueDate = () => {
    setDueDate(undefined);
  };

  const handleReminderDateChange = (event: any, selectedDate?: Date) => {
    setShowTimePicker(Platform.OS === "ios");
    if (selectedDate) {
      const newReminder = reminder || {
        date: new Date().toISOString().split("T")[0],
        time: "09:00",
      };

      newReminder.date = selectedDate.toISOString().split("T")[0];
      setReminder(newReminder);

      if (Platform.OS === "ios") {
        setTimePickerMode("time");
      } else {
        setShowTimePicker(false);
        setTimeout(() => {
          setTimePickerMode("time");
          setShowTimePicker(true);
        }, 100);
      }
    }
  };

  const handleReminderTimeChange = (event: any, selectedTime?: Date) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const hours = selectedTime.getHours().toString().padStart(2, "0");
      const minutes = selectedTime.getMinutes().toString().padStart(2, "0");
      const timeString = `${hours}:${minutes}`;

      const newReminder = reminder || {
        date: new Date().toISOString().split("T")[0],
        time: timeString,
      };

      newReminder.time = timeString;
      setReminder(newReminder);
    }
  };

  const handleTimeSlotSelect = (timeSlot: string) => {
    const newReminder = reminder || {
      date: new Date().toISOString().split("T")[0],
      time: timeSlot,
    };

    newReminder.time = timeSlot;
    setReminder(newReminder);
    setShowTimeSlots(false);
  };

  const clearReminder = () => {
    setReminder(undefined);
  };

  const addReminder = () => {
    const today = new Date();
    setReminder({
      date: today.toISOString().split("T")[0],
      time: "09:00",
    });

    if (Platform.OS === "web") {
      setShowTimeSlots(true);
    } else {
      setTimePickerMode("date");
      setShowTimePicker(true);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.keyboardAvoid}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        <Animated.View entering={FadeIn.duration(300)}>
          <Text style={styles.label}>Title</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="What needs to be done?"
            placeholderTextColor={colors.light.subtext}
            autoFocus
          />

          <Text style={styles.label}>Description (optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Add details about this task"
            placeholderTextColor={colors.light.subtext}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryContainer}>
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat.id}
                style={[
                  styles.categoryButton,
                  category === cat.id && { backgroundColor: `${cat.color}20` },
                  category === cat.id && { borderColor: cat.color },
                ]}
                onPress={() => setCategory(cat.id)}
              >
                <View
                  style={[styles.categoryDot, { backgroundColor: cat.color }]}
                />
                <Text
                  style={[
                    styles.categoryButtonText,
                    category === cat.id && {
                      color: cat.color,
                      fontFamily: FONTS.medium,
                    },
                  ]}
                >
                  {cat.name}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>Priority</Text>
          <View style={styles.priorityContainer}>
            {(["low", "medium", "high"] as const).map((p) => (
              <Pressable
                key={p}
                style={[
                  styles.priorityButton,
                  priority === p && styles.activePriorityButton,
                  priority === p &&
                    (p === "low"
                      ? { backgroundColor: "#10B98120", borderColor: "#10B981" }
                      : p === "medium"
                      ? { backgroundColor: "#F59E0B20", borderColor: "#F59E0B" }
                      : {
                          backgroundColor: "#EF444420",
                          borderColor: "#EF4444",
                        }),
                ]}
                onPress={() => setPriority(p)}
              >
                <Text
                  style={[
                    styles.priorityButtonText,
                    priority === p && styles.activePriorityText,
                    priority === p &&
                      (p === "low"
                        ? { color: "#10B981" }
                        : p === "medium"
                        ? { color: "#F59E0B" }
                        : { color: "#EF4444" }),
                  ]}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>Due Date (optional)</Text>
          <Pressable
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Calendar size={20} color={colors.light.primary} />
            <Text style={styles.dateButtonText}>
              {dueDate ? dueDate.toLocaleDateString() : "Set due date"}
            </Text>
            {dueDate && (
              <Pressable onPress={clearDueDate} style={styles.clearDateButton}>
                <X size={16} color={colors.light.subtext} />
              </Pressable>
            )}
          </Pressable>

          {showDatePicker && (
            <DateTimePicker
              value={dueDate || new Date()}
              mode="date"
              display="default"
              onChange={handleDateChange}
              minimumDate={new Date()}
            />
          )}

          <Text style={styles.label}>Reminder (optional)</Text>
          {reminder ? (
            <Pressable
              style={[
                styles.dateButton,
                { borderColor: colors.light.accent, borderWidth: 1 },
              ]}
              onPress={() =>
                Platform.OS === "web"
                  ? setShowTimeSlots(true)
                  : setShowTimePicker(true)
              }
            >
              <Bell size={20} color={colors.light.accent} />
              <Text
                style={[styles.dateButtonText, { color: colors.light.accent }]}
              >
                {new Date(
                  `${reminder.date}T${reminder.time}`
                ).toLocaleDateString()}{" "}
                at {formatTime(reminder.time)}
              </Text>
              <Pressable onPress={clearReminder} style={styles.clearDateButton}>
                <X size={16} color={colors.light.subtext} />
              </Pressable>
            </Pressable>
          ) : (
            <Pressable style={styles.dateButton} onPress={addReminder}>
              <Bell size={20} color={colors.light.primary} />
              <Text style={styles.dateButtonText}>Add reminder</Text>
            </Pressable>
          )}

          {showTimePicker && (
            <DateTimePicker
              value={
                reminder
                  ? new Date(`${reminder.date}T${reminder.time}`)
                  : new Date()
              }
              mode={timePickerMode}
              display="default"
              onChange={
                timePickerMode === "date"
                  ? handleReminderDateChange
                  : handleReminderTimeChange
              }
              minimumDate={timePickerMode === "date" ? new Date() : undefined}
            />
          )}

          {Platform.OS === "web" && (
            <Modal
              visible={showTimeSlots}
              transparent={true}
              animationType="fade"
              onRequestClose={() => setShowTimeSlots(false)}
            >
              <Pressable
                style={styles.modalOverlay}
                onPress={() => setShowTimeSlots(false)}
              >
                <View style={styles.timeSlotsContainer}>
                  <Text style={styles.timeSlotsTitle}>Select Time</Text>
                  <ScrollView style={styles.timeSlotsList}>
                    {timeSlots.map((slot) => (
                      <Pressable
                        key={slot}
                        style={styles.timeSlotItem}
                        onPress={() => handleTimeSlotSelect(slot)}
                      >
                        <Text style={styles.timeSlotText}>
                          {formatTime(slot)}
                        </Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
              </Pressable>
            </Modal>
          )}

          <View style={styles.buttonContainer}>
            <Pressable
              style={[styles.button, styles.cancelButton]}
              onPress={onCancel}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>
            <Pressable
              style={[
                styles.button,
                styles.submitButton,
                !title.trim() && styles.disabledButton,
              ]}
              onPress={handleSubmit}
              disabled={!title.trim()}
            >
              <Text style={styles.submitButtonText}>
                {initialValues?.id ? "Update" : "Add Task"}
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  keyboardAvoid: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
  contentContainer: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  label: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.sm,
    color: colors.light.text,
    marginBottom: SPACING.xs,
    marginTop: SPACING.md,
  },
  input: {
    backgroundColor: colors.light.card,
    borderRadius: 12,
    padding: SPACING.md,
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.md,
    color: colors.light.text,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  textArea: {
    minHeight: 100,
  },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 12,
    backgroundColor: colors.light.card,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: SPACING.xs,
  },
  categoryButtonText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: colors.light.text,
  },
  priorityContainer: {
    flexDirection: "row",
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: 12,
    backgroundColor: colors.light.card,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  activePriorityButton: {
    borderColor: "transparent",
  },
  priorityButtonText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: colors.light.text,
  },
  activePriorityText: {
    fontFamily: FONTS.medium,
  },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.light.card,
    borderRadius: 12,
    padding: SPACING.md,
    marginTop: SPACING.xs,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  dateButtonText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.md,
    color: colors.light.text,
    marginLeft: SPACING.sm,
    flex: 1,
  },
  clearDateButton: {
    padding: SPACING.xs,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: SPACING.xl,
    gap: SPACING.md,
  },
  button: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButton: {
    backgroundColor: colors.light.card,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  cancelButtonText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.md,
    color: colors.light.text,
  },
  submitButton: {
    backgroundColor: colors.light.primary,
  },
  disabledButton: {
    opacity: 0.5,
  },
  submitButtonText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.md,
    color: "#fff",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  timeSlotsContainer: {
    width: "80%",
    maxWidth: 300,
    maxHeight: 400,
    backgroundColor: colors.light.card,
    borderRadius: 16,
    padding: SPACING.md,
  },
  timeSlotsTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.lg,
    color: colors.light.text,
    marginBottom: SPACING.md,
    textAlign: "center",
  },
  timeSlotsList: {
    maxHeight: 300,
  },
  timeSlotItem: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
  },
  timeSlotText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.md,
    color: colors.light.text,
    textAlign: "center",
  },
});

export default TodoForm;
