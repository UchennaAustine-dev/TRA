import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true, // ✅ Add this
    shouldShowList: true, // ✅ Add this
  }),
});

// Request permissions
export async function requestNotificationPermissions() {
  if (Platform.OS === "web") return false;

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === "granted";
}

// Schedule a notification
export async function scheduleNotification(
  id: string,
  title: string,
  body: string,
  date: Date
): Promise<string | null> {
  if (Platform.OS === "web") return null;

  try {
    const hasPermission = await requestNotificationPermissions();
    if (!hasPermission) return null;

    const seconds = Math.floor((date.getTime() - new Date().getTime()) / 1000);

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data: { id },
      },
      trigger: null,
    });

    return notificationId;
  } catch (error) {
    console.error("Error scheduling notification:", error);
    return null;
  }
}

// Cancel a notification
export async function cancelNotification(notificationId: string) {
  if (Platform.OS === "web") return;

  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch (error) {
    console.error("Error canceling notification:", error);
  }
}

// Get all scheduled notifications
export async function getAllScheduledNotifications() {
  if (Platform.OS === "web") return [];

  try {
    return await Notifications.getAllScheduledNotificationsAsync();
  } catch (error) {
    console.error("Error getting scheduled notifications:", error);
    return [];
  }
}
