import React from "react";
import { Pressable } from "react-native";
import { SizableText, View, XStack, YStack } from "tamagui";

interface BarData {
  day: string;
  value: number;
}

// Tambahkan interface untuk Props
interface WeeklyBarChartProps {
  activeDay: string;
  onSelectDay: (day: string) => void;
}

const weeklyData: BarData[] = [
  { day: "Mon", value: 36 },
  { day: "Tue", value: 31 },
  { day: "Wed", value: 23 },
  { day: "Thu", value: 40 }, // Diubah ke 40 agar pas dengan tooltip mockup kamu ($40)
  { day: "Fri", value: 34 },
  { day: "Sat", value: 21 },
  { day: "Sun", value: 10 },
];

const CHART_HEIGHT = 180;
const GRID_COUNT = 5;

const highestValue = Math.max(...weeklyData.map((d) => d.value), 0);
const MAX_VALUE = highestValue > 0 ? Math.ceil(highestValue / 4) * 5 : 10;

const gridValues = Array.from({ length: GRID_COUNT }, (_, i) => {
  return Math.round(MAX_VALUE - (i * MAX_VALUE) / (GRID_COUNT - 1));
});

// Terima props di sini
export default function WeeklyBarChart({
  activeDay,
  onSelectDay,
}: WeeklyBarChartProps) {
  return (
    <YStack
      backgroundColor="#f1ffe0"
      borderRadius="$6"
      padding="$4"
      width="100%"
      gap="$4"
      marginTop="$5"
    >
      <XStack height={CHART_HEIGHT} position="relative" width="100%">
        {/* Y-Axis Grid */}
        <YStack
          position="absolute"
          width="100%"
          height="100%"
          justifyContent="space-between"
          zIndex={1}
        >
          {gridValues.map((label) => (
            <XStack key={label} alignItems="center" width="100%">
              <SizableText width={30} textAlign="right" size="$1" color="#888">
                {label}
              </SizableText>
              <View
                flex={1}
                marginLeft="$2"
                borderTopWidth={1}
                borderStyle="dashed"
                borderColor="#DDD"
              />
            </XStack>
          ))}
        </YStack>

        {/* Bars Layer */}
        <XStack
          flex={1}
          marginLeft={38}
          alignItems="flex-end"
          justifyContent="space-between"
          height="100%"
          zIndex={2}
        >
          {weeklyData.map((item) => {
            const isActive = activeDay === item.day;
            const barHeight = (item.value / MAX_VALUE) * CHART_HEIGHT;

            return (
              <Pressable
                key={item.day}
                onPress={() => onSelectDay(item.day)} // <-- Memicu perubahan di Parent
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "flex-end",
                  height: "100%",
                }}
              >
                <YStack
                  width="100%"
                  alignItems="center"
                  justifyContent="flex-end"
                  position="relative"
                >
                  {/* Tooltip */}
                  {isActive && (
                    <YStack
                      position="absolute"
                      bottom={barHeight + 10}
                      alignItems="center"
                      zIndex={10}
                    >
                      <View
                        backgroundColor="white"
                        paddingHorizontal="$2"
                        paddingVertical="$1"
                        borderRadius="$2"
                        shadowColor="#000"
                        shadowOpacity={0.15}
                        shadowRadius={4}
                        shadowOffset={{ width: 0, height: 2 }}
                      >
                        <SizableText size="$1" fontWeight="700" color="#111">
                          ${item.value}
                        </SizableText>
                      </View>
                      <View
                        width={6}
                        height={6}
                        backgroundColor="white"
                        transform={[{ rotate: "45deg" }]}
                        marginTop={-3}
                      />
                    </YStack>
                  )}

                  {/* Bar Graphic */}
                  <View
                    width={14}
                    height={barHeight}
                    borderRadius={10}
                    backgroundColor={isActive ? "#F47C48" : "#081B33"}
                  />

                  {/* Label */}
                  <SizableText
                    marginTop="$2"
                    size="$1"
                    color={isActive ? "#111" : "#999"}
                    fontWeight={isActive ? "700" : "400"}
                  >
                    {item.day}
                  </SizableText>
                </YStack>
              </Pressable>
            );
          })}
        </XStack>
      </XStack>
    </YStack>
  );
}
