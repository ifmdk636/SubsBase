import CardSubs from "@/components/Subscriptions/CardSubs";
import { HOME_SUBSCRIPTIONS } from "@/constants/data";
import { theme } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { useRouter } from "expo-router";
// Tambahkan ScrollView ke import React Native
import { ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text, XStack, YStack } from "tamagui";

export default function Subscriptions() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    "sans-regular": require("../../assets/fonts/PlusJakartaSans-Regular.ttf"),
    "sans-bold": require("../../assets/fonts/PlusJakartaSans-Bold.ttf"),
    "sans-semibold": require("../../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
    "sans-medium": require("../../assets/fonts/PlusJakartaSans-Medium.ttf"),
    "sans-light": require("../../assets/fonts/PlusJakartaSans-Light.ttf"),
    "sans-extrabold": require("../../assets/fonts/PlusJakartaSans-ExtraBold.ttf"),
  });

  return (
    // Berikan background warna yang sama pada SafeAreaView agar saat ditarik (overscroll) warnanya tidak putih/kontras
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <YStack flex={1} backgroundColor={theme.colors.background}>
        {/* Header (Tetap diam / Sticky, tidak ikut di-scroll) */}
        <XStack
          alignItems="center"
          justifyContent="center"
          paddingHorizontal="$4"
          paddingVertical="$4"
        >
          {/* Tombol Back */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              position: "absolute",
              left: 25, // Geser ke ujung kiri
              width: 44,
              height: 44,
              paddingTop: 3,
              borderRadius: 22,
              borderWidth: 1,
              borderColor: "#E5E7EB",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#ff5b5b",
            }}
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          {/* Judul */}
          <Text
            style={{
              fontFamily: "sans-semibold",
              fontSize: 20,
            }}
          >
            All Subscriptions
          </Text>
        </XStack>

        {/* Konten ScrollView */}
        <ScrollView
          showsVerticalScrollIndicator={false} // Menyembunyikan scrollbar bawaan (opsional)
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 24 }} // Menjaga background full & memberi jarak di bawah card terakhir
        >
          <YStack mt="$3" gap="$4" px="$4">
            {HOME_SUBSCRIPTIONS.map((item) => (
              <CardSubs
                key={item.id}
                name={item.name}
                plan={item.plan}
                price={item.price}
                image={item.icon}
              />
            ))}
            {/* Content tambahan di sini */}
          </YStack>
        </ScrollView>
      </YStack>
    </SafeAreaView>
  );
}
