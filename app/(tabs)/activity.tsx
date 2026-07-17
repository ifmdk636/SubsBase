import { theme } from "@/constants/theme";
import { styled, TamaguiProvider } from "@tamagui/core";
import { useFonts } from "expo-font";
import { default as React, useState } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { SizableText, Text, XStack, YStack } from "tamagui";
import CardExpenses from "../../components/Activity/CardExpenses";
import History from "../../components/Activity/History";
import WeeklyBarChart from "../../components/Activity/Stats";
import config from "../../tamagui.config";

// Terapkan latar belakang langsung pada SafeAreaView kustom Anda
const SafeAreaView = styled(RNSafeAreaView, {
  flex: 1,
  backgroundColor: theme.colors.background,
});

const expensesByDay: Record<string, { title: string; amount: string }> = {
  Mon: { title: "Expenses Monday", amount: "-$36.00" },
  Tue: { title: "Expenses Tuesday", amount: "-$31.00" },
  Wed: { title: "Expenses Wednesday", amount: "-$23.00" },
  Thu: { title: "Expenses", amount: "-$424.63" },
  Fri: { title: "Expenses Friday", amount: "-$34.00" },
  Sat: { title: "Expenses Saturday", amount: "-$21.00" },
  Sun: { title: "Expenses Sunday", amount: "-$10.00" },
};

const Activity = () => {
  const [activeDay, setActiveDay] = useState("-");

  const [fontsLoaded] = useFonts({
    "sans-bold": require("../../assets/fonts/PlusJakartaSans-Bold.ttf"),
    "sans-semibold": require("../../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
    "sans-medium": require("../../assets/fonts/PlusJakartaSans-Medium.ttf"),
  });

  const currentExpense = expensesByDay[activeDay] || {
    title: "Expenses",
    amount: "$0",
  };

  return (
    <TamaguiProvider config={config} defaultTheme="light">
      <SafeAreaView>
        <ScrollView
          showsVerticalScrollIndicator={false}
          // 1. Tambahkan warna background di ScrollView agar saat over-scroll/pull-down warna tetap sama
          style={{ backgroundColor: theme.colors.background }}
          contentContainerStyle={{
            padding: 0,
            paddingBottom: 120,
          }}
        >
          {/* 2. Container YStack utama */}
          <YStack
            flex={1}
            backgroundColor={theme.colors.background}
            alignItems="center"
            padding="$4"
          >
            {/* Teks Header */}
            <SizableText size="$6" fontWeight="700" fontFamily="sans-bold">
              Monthly Insights
            </SizableText>

            {/* Wrapper lebar penuh */}
            <YStack width="100%" flex={1}>
              {/* Header Upcoming */}
              <XStack
                marginTop="$5"
                width="100%"
                justifyContent="space-between"
                alignItems="center"
              >
                <Text fontWeight="700" fontSize={18}>
                  Upcoming
                </Text>
                <Text
                  border="1px solid"
                  fontFamily="sans-semibold"
                  fontSize={16}
                  borderRadius="$8"
                  paddingLeft="$2"
                  paddingRight="$2"
                  borderColor="black"
                >
                  View All
                </Text>
              </XStack>

              {/* Chart & Card */}
              <WeeklyBarChart
                activeDay={activeDay}
                onSelectDay={setActiveDay}
              />
              <CardExpenses data={currentExpense} />

              {/* Header History */}
              <XStack
                marginTop="$5"
                width="100%"
                justifyContent="space-between"
                alignItems="center"
              >
                <Text fontWeight="700" fontSize={18}>
                  History
                </Text>
                <Text
                  border="1px solid"
                  fontFamily="sans-semibold"
                  fontSize={16}
                  borderRadius="$8"
                  paddingLeft="$2"
                  paddingRight="$2"
                  borderColor="black"
                >
                  View All
                </Text>
              </XStack>
              <History />
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </TamaguiProvider>
  );
};

export default Activity;
