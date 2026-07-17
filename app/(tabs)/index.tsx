import { BalanceCard } from "@/components/Home/BalanceCard";
import Header from "@/components/Home/Header";
import SubscriptionCard from "@/components/Home/SubscriptionCard";
import UpcomingCard from "@/components/Home/UpcomingCard";
import { theme } from "@/constants/theme";
import { useFonts } from "expo-font";
import React from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { YStack } from "tamagui";

export default function Index() {
  const [fontsLoaded] = useFonts({
    "sans-regular": require("../../assets/fonts/PlusJakartaSans-Regular.ttf"),
    "sans-bold": require("../../assets/fonts/PlusJakartaSans-Bold.ttf"),
    "sans-semibold": require("../../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
    "sans-medium": require("../../assets/fonts/PlusJakartaSans-Medium.ttf"),
    "sans-light": require("../../assets/fonts/PlusJakartaSans-Light.ttf"),
    "sans-extrabold": require("../../assets/fonts/PlusJakartaSans-ExtraBold.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Tambahkan f={1} (flex: 1) agar YStack memenuhi seluruh layar */}
      <YStack f={1}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            padding: 20,
            paddingBottom: 120, // Sudah bagus untuk memberi space di bawah (misal tertutup Tab Bar)
          }}
        >
          {/* Header */}
          <Header />

          {/* Balance */}
          <BalanceCard />

          {/* Upcoming */}
          <UpcomingCard />

          {/* Subscription */}
          <SubscriptionCard />
        </ScrollView>
      </YStack>
    </SafeAreaView>
  );
}
