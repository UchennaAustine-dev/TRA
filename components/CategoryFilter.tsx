import colors from "@/constants/colors";
import { CATEGORIES, FONTS, FONT_SIZE, SPACING } from "@/constants/theme";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

type CategoryFilterProps = {
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
};

const CategoryFilter = ({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <CategoryButton
        id={null}
        name="All"
        color={colors.light.primary}
        isSelected={selectedCategory === null}
        onSelect={onSelectCategory}
      />

      {CATEGORIES.map((category) => (
        <CategoryButton
          key={category.id}
          id={category.id}
          name={category.name}
          color={category.color}
          isSelected={selectedCategory === category.id}
          onSelect={onSelectCategory}
        />
      ))}
    </ScrollView>
  );
};

type CategoryButtonProps = {
  id: string | null;
  name: string;
  color: string;
  isSelected: boolean;
  onSelect: (id: string | null) => void;
};

const CategoryButton = ({
  id,
  name,
  color,
  isSelected,
  onSelect,
}: CategoryButtonProps) => {
  const scale = useSharedValue(1);

  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withTiming(0.95, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 100 });
  };

  return (
    <Animated.View style={animatedStyles}>
      <Pressable
        style={[
          styles.filterItem,
          isSelected && styles.selectedFilterItem,
          isSelected && { backgroundColor: `${color}20` },
        ]}
        onPress={() => onSelect(id)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        {id !== null && (
          <View style={[styles.colorDot, { backgroundColor: color }]} />
        )}
        <Text
          style={[
            styles.filterText,
            isSelected && styles.selectedFilterText,
            isSelected && { color },
          ]}
        >
          {name}
        </Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  filterItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
    backgroundColor: colors.light.card,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  selectedFilterItem: {
    borderColor: "transparent",
  },
  colorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: SPACING.xs,
  },
  filterText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZE.sm,
    color: colors.light.text,
  },
  selectedFilterText: {
    fontFamily: FONTS.medium,
  },
});

export default CategoryFilter;
