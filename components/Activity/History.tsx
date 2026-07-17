import { HISTORY_SUBSCRIPTIONS } from "@/constants/data";
import { Image } from "react-native";
import { Card, Paragraph, Text, XStack, YStack } from "tamagui";

export default function History() {
  return (
    // 1. Pastikan container utama ini memiliki width="100%" dan meluruskan isinya ke kiri (alignItems="stretch")
    <YStack gap="$3" mt="$4" width="100%" alignItems="stretch">
      {HISTORY_SUBSCRIPTIONS.map((item) => (
        <Card
          key={item.name}
          padding="$3"
          borderColor="#EAE5D8"
          borderWidth={1}
          borderRadius={16}
          backgroundColor={item.background}
          elevation={0}
          width="100%" // 2. Paksa Card untuk memenuhi lebar layar
        >
          {/* 3. XStack ini harus selebar mungkin agar Space-Between bisa bekerja mendorong konten ke kiri & kanan */}
          <XStack
            justifyContent="space-between"
            alignItems="center"
            width="100%"
          >
            {/* Sisi Kiri: Logo + Detail Teks */}
            {/* flex={1} di sini memaksa bagian kiri mengambil ruang sisa dan tetap merapat ke kiri */}
            <XStack
              alignItems="center"
              gap="$3"
              flex={1}
              justifyContent="flex-start"
            >
              <Image
                source={item.icon}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8, // Sedikit lengkungan di logo biar estetik
                }}
              />
              <YStack alignItems="flex-start">
                <Text color="#081B33" fontWeight="700" fontSize={16}>
                  {item.name}
                </Text>
                <Paragraph color="#64748B" size="$2" mt="$1">
                  {item.date}
                </Paragraph>
              </YStack>
            </XStack>

            {/* Sisi Kanan: Harga & Periode */}
            <YStack alignItems="flex-end" justifyContent="center">
              <Text color="#081B33" fontWeight="700" fontSize={16}>
                ${item.price || item.amount || "10.00"}
              </Text>
              <Paragraph color="#64748B" size="$2" mt="$1">
                per month
              </Paragraph>
            </YStack>
          </XStack>
        </Card>
      ))}
    </YStack>
  );
}
