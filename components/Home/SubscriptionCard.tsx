import { HOME_SUBSCRIPTIONS } from "@/constants/data";
import React from "react";
import { ScrollView } from "react-native";
import { Button, Card, H2, Paragraph, Text, XStack, YStack } from "tamagui";
import { formatDollar } from "../../lib/utils";

export default function SubscriptionCard() {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Judul & Tombol View All */}
      <XStack mt="$5" justifyContent="space-between" alignItems="center">
        <H2 fontSize={22}>All Subscriptions</H2>
        <Button size="$2" borderRadius={100}>
          View all
        </Button>
      </XStack>

      {/* List Card Subscriptions */}
      <YStack gap="$3" mt="$4">
        {HOME_SUBSCRIPTIONS.map((item) => (
          <Card
            key={item.name}
            p="$4"
            borderRadius="$6"
            backgroundColor={item.color}
          >
            <XStack justifyContent="space-between" alignItems="center">
              <YStack>
                <Text color="white" fontWeight="700">
                  {item.name}
                </Text>
                <Paragraph color="$gray10">{item.date}</Paragraph>
              </YStack>

              <YStack alignItems="flex-end">
                <Text color="white" fontWeight="700">
                  {formatDollar(item.price)}
                </Text>
                <Paragraph color="$gray10">per month</Paragraph>
              </YStack>
            </XStack>
          </Card>
        ))}
      </YStack>
    </ScrollView>
  );
}
