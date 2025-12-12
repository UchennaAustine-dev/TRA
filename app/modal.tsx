import colors from "@/constants/colors";
import { FONTS, FONT_SIZE, SPACING } from "@/constants/theme";
import { useRouter } from "expo-router";
import { CheckCircle2, X } from "lucide-react-native";
import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";

export default function ModalScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>About Reminder</Text>
        <Pressable onPress={() => router.back()} style={styles.closeButton}>
          <X size={24} color={colors.light.text} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
      >
        <Animated.View
          entering={FadeIn.duration(800)}
          style={styles.imageContainer}
        >
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
            }}
            style={styles.image}
          />
        </Animated.View>

        <Animated.Text
          entering={FadeInDown.delay(300).duration(800)}
          style={styles.appName}
        >
          Reminder
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(400).duration(800)}
          style={styles.appDescription}
        >
          A beautiful and intuitive task management app
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(500).duration(800)}
          style={styles.sectionTitle}
        >
          Features
        </Animated.Text>

        <View style={styles.featureList}>
          <Animated.View
            entering={FadeInDown.delay(600).duration(800)}
            style={styles.featureItem}
          >
            <CheckCircle2 size={20} color={colors.light.primary} />
            <Text style={styles.featureText}>
              Create and manage tasks with beautiful UI
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(700).duration(800)}
            style={styles.featureItem}
          >
            <CheckCircle2 size={20} color={colors.light.primary} />
            <Text style={styles.featureText}>
              Set reminders and get notified when tasks are due
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(800).duration(800)}
            style={styles.featureItem}
          >
            <CheckCircle2 size={20} color={colors.light.primary} />
            <Text style={styles.featureText}>
              Organize tasks by categories and priorities
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(900).duration(800)}
            style={styles.featureItem}
          >
            <CheckCircle2 size={20} color={colors.light.primary} />
            <Text style={styles.featureText}>
              View tasks in a calendar to plan your week
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(1000).duration(800)}
            style={styles.featureItem}
          >
            <CheckCircle2 size={20} color={colors.light.primary} />
            <Text style={styles.featureText}>
              Search and filter tasks to find what you need
            </Text>
          </Animated.View>
        </View>

        <Animated.Text
          entering={FadeInDown.delay(1100).duration(800)}
          style={styles.sectionTitle}
        >
          About
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(1200).duration(800)}
          style={styles.paragraph}
        >
          This app was built with React Native and Expo, using modern design
          principles and beautiful typography.
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(1300).duration(800)}
          style={styles.paragraph}
        >
          All your data is stored locally on your device, ensuring your privacy
          and security.
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(1400).duration(800)}
          style={styles.version}
        >
          Version 1.0.0
        </Animated.Text>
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
  },
  title: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.xl,
    color: colors.light.text,
  },
  closeButton: {
    padding: SPACING.xs,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
    alignItems: "center",
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    overflow: "hidden",
    marginBottom: SPACING.lg,
    shadowColor: colors.light.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  appName: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZE.xxxl,
    color: colors.light.text,
    marginBottom: SPACING.xs,
  },
  appDescription: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.md,
    color: colors.light.subtext,
    marginBottom: SPACING.xl,
    textAlign: "center",
  },
  sectionTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.lg,
    color: colors.light.text,
    marginBottom: SPACING.md,
    alignSelf: "flex-start",
  },
  featureList: {
    width: "100%",
    marginBottom: SPACING.xl,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  featureText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.md,
    color: colors.light.text,
    marginLeft: SPACING.sm,
    flex: 1,
  },
  paragraph: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.md,
    color: colors.light.text,
    marginBottom: SPACING.md,
    lineHeight: 24,
    width: "100%",
  },
  version: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: colors.light.subtext,
    marginTop: SPACING.xl,
  },
});
