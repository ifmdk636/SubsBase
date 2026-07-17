import { useFonts } from "expo-font";
import { Card, Spinner, Text, XStack, YStack } from "tamagui";

interface CardExpensesProps {
  data: {
    title: string;
    amount: string;
  };
}

export default function CardExpenses({ data }: CardExpensesProps) {
  const [fontsLoaded] = useFonts({
    "sans-medium": require("../../assets/fonts/PlusJakartaSans-Medium.ttf"),
    "sans-light": require("../../assets/fonts/PlusJakartaSans-Light.ttf"),
  });

  if (!fontsLoaded) {
    return <Spinner size="large" color="$color" />;
  }

  return (
    <XStack marginTop="$3" width="100%">
      <Card
        width="100%"
        height={85}
        borderRadius={16} // Diperhalus kelengkungannya sesuai contoh gambar
        borderColor="#EAE5D8"
        borderWidth={1}
        backgroundColor="transparent"
        elevation={0}
        padding="$3"
        justifyContent="center"
      >
        {/* Menyusun konten teks secara horizontal (kiri & kanan) */}
        <XStack justifyContent="space-between" alignItems="center" width="100%">
          <YStack>
            <Text
              fontFamily="sans-medium"
              fontSize={18}
              fontWeight="700"
              color="#081B33"
            >
              {data.title}
            </Text>
            <Text fontFamily="sans-light" color="#64748B" marginTop="$1">
              March 2026
            </Text>
          </YStack>

          <YStack alignItems="flex-end">
            <Text
              fontFamily="sans-medium"
              fontSize={20}
              fontWeight="700"
              color="#081B33"
            >
              {data.amount}
            </Text>
            <Text
              fontFamily="sans-light"
              color="#10B981"
              fontSize={12}
              marginTop="$1"
            >
              +12%
            </Text>
          </YStack>
        </XStack>
      </Card>
    </XStack>
  );
}
