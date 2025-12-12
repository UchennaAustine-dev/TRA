import { Platform } from "react-native";
import colors from "./colors";

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FONTS = {
  light: Platform.select({
    ios: "Outfit_300Light",
    android: "Outfit_300Light",
    default: "Outfit_300Light",
  }),
  regular: Platform.select({
    ios: "Outfit_400Regular",
    android: "Outfit_400Regular",
    default: "Outfit_400Regular",
  }),
  medium: Platform.select({
    ios: "Outfit_500Medium",
    android: "Outfit_500Medium",
    default: "Outfit_500Medium",
  }),
  semiBold: Platform.select({
    ios: "Outfit_600SemiBold",
    android: "Outfit_600SemiBold",
    default: "Outfit_600SemiBold",
  }),
  bold: Platform.select({
    ios: "Outfit_700Bold",
    android: "Outfit_700Bold",
    default: "Outfit_700Bold",
  }),
};

export const FONT_SIZE = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
};

export const SHADOWS = {
  small: {
    shadowColor: colors.light.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  medium: {
    shadowColor: colors.light.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
};

export const CATEGORIES = [
  { id: "work", name: "Work", color: "#7F5AF0" },
  { id: "personal", name: "Personal", color: "#10B981" },
  { id: "shopping", name: "Shopping", color: "#F59E0B" },
  { id: "health", name: "Health", color: "#EF4444" },
  { id: "other", name: "Other", color: "#A78BFA" },
];
