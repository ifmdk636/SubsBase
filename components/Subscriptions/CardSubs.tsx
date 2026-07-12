import { Image } from "react-native";
import { Button, Card, Separator, Text, XStack, YStack } from "tamagui";

type Props = {
  name: string;
  plan: string;
  price: number;
  image: any;
  expanded?: boolean;
};

export default function CardSubs({
  name,
  plan,
  price,
  image,
  expanded = false,
}: Props) {
  if (!expanded) {
    return (
      <Card
        backgroundColor="#FFFCF3"
        borderColor="#F16B6B"
        borderWidth={1}
        borderRadius={20}
        p="$4"
      >
        <XStack justifyContent="space-between" alignItems="center">
          <XStack gap="$3" alignItems="center">
            <Image
              source={image}
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
              }}
            />

            <YStack>
              <Text fontWeight="700">{name}</Text>

              <Text color="#999" fontSize={12}>
                {plan}
              </Text>
            </YStack>
          </XStack>

          <YStack alignItems="flex-end">
            <Text fontWeight="700">${price}</Text>

            <Text fontSize={12} color="#999">
              /month
            </Text>
          </YStack>
        </XStack>
      </Card>
    );
  }

  return (
    <Card backgroundColor="#BD7D7E" borderRadius={20} p="$4">
      <XStack justifyContent="space-between">
        <XStack gap="$3">
          <Image
            source={image}
            style={{
              width: 46,
              height: 46,
              borderRadius: 12,
            }}
          />

          <YStack>
            <Text color="white" fontWeight="700">
              {name}
            </Text>

            <Text color="#F6DADA">{plan}</Text>
          </YStack>
        </XStack>

        <YStack alignItems="flex-end">
          <Text color="white" fontWeight="700">
            ${price}
          </Text>

          <Text color="#F6DADA">/month</Text>
        </YStack>
      </XStack>

      <Separator my="$4" opacity={0.15} />

      <XStack justifyContent="space-between" alignItems="center" mb="$3">
        <Text color="white">Payment Info</Text>

        <XStack gap="$2" alignItems="center">
          <Text color="white">********8210</Text>

          <Button
            size="$2"
            borderRadius={20}
            backgroundColor="transparent"
            borderWidth={1}
            borderColor="white"
            color="white"
          >
            Manage
          </Button>
        </XStack>
      </XStack>

      <XStack justifyContent="space-between" alignItems="center">
        <Text color="white">Plan Details</Text>

        <XStack gap="$2" alignItems="center">
          <Text color="white">Premium Plus</Text>

          <Button
            size="$2"
            borderRadius={20}
            backgroundColor="transparent"
            borderWidth={1}
            borderColor="white"
            color="white"
          >
            Change
          </Button>
        </XStack>
      </XStack>

      <Button
        mt="$4"
        size="$4"
        borderRadius={40}
        backgroundColor="black"
        color="white"
      >
        Cancel Subscription
      </Button>
    </Card>
  );
}
