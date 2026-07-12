export const colors = {
  background: "#fff9e3",
  foreground: "#081126",
  tabground: "#002242",
  card: "#fff8e7",
  muted: "#f6eecf",
  mutedForeground: "rgba(0, 0, 0, 0.6)",
  primary: "#081126",
  accent: "#ea7a53",
  border: "rgba(0, 0, 0, 0.1)",
  success: "#16a34a",
  destructive: "#dc2626",
  subscription: "#8fd1bd",
  activeIcon: "#1308FE",
  inactiveIcon: "#8A8A8F",
  text: "#000000",
} as const;

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  11: 44,
  12: 48,
  14: 56,
  16: 64,
  18: 72,
  20: 80,
  24: 96,
  30: 120,
} as const;

export const components = {
  tabBar: {
    height: spacing[18],
    horizontalInset: spacing[6],
    radius: spacing[10],
    iconFrame: spacing[7],
    itemPaddingVertical: spacing[2],
    borderRadius: spacing[9],
  },
  tabspill: {},
} as const;

export const theme = {
  colors,
  spacing,
  components,
} as const;
