import colors from "@/constants/colors";
import { FONTS, FONT_SIZE, SPACING } from "@/constants/theme";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";

type EmptyStateProps = {
  title?: string;
  subtitle?: string;
  image?: string;
};

const EmptyState = ({
  title = "No tasks yet",
  subtitle = "Add your first task by tapping the + button below",
  image = "https://images.unsplash.com/photo-1600267204091-5c1ab8b10c02?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
}: EmptyStateProps) => {
  return (
    <View style={styles.container}>
      <Animated.View entering={FadeIn.delay(300).duration(800)}>
        <Image source={{ uri: image }} style={styles.image} />
      </Animated.View>

      <Animated.Text
        style={styles.title}
        entering={FadeInDown.delay(600).duration(800)}
      >
        {title}
      </Animated.Text>

      <Animated.Text
        style={styles.subtitle}
        entering={FadeInDown.delay(800).duration(800)}
      >
        {subtitle}
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xl,
  },
  image: {
    width: 220,
    height: 220,
    marginBottom: SPACING.lg,
    borderRadius: 20,
  },
  title: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZE.xl,
    color: colors.light.text,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.md,
    color: colors.light.subtext,
    textAlign: "center",
    maxWidth: 280,
    lineHeight: 24,
  },
});

export default EmptyState;
