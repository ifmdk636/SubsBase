import { UPCOMING_SUBSCRIPTIONS } from "@/constants/data";
import React from "react";
import { Image, ScrollView } from "react-native";
import { Button, Card, H2, Paragraph, Text, XStack, YStack } from "tamagui";
import { formatDollar } from "../../lib/utils";

export default function UpcomingCard() {
  return (
    <>
      {/* Header */}
      <XStack mt="$6" justifyContent="space-between" alignItems="center">
        <H2 fontSize={21}>Upcoming</H2>

        <Button size="$2" borderRadius={100}>
          View all
        </Button>
      </XStack>

      {/* Horizontal Scroll */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 10 }}
      >
        {UPCOMING_SUBSCRIPTIONS.map((item) => (
          <Card
            key={item.id}
            width={160}
            mr="$3"
            mt="$4"
            p="$4"
            borderRadius="$7"
          >
            <XStack alignItems="center" gap="$2.5">
              <Image
                source={item.icon}
                style={{
                  width: 36,
                  height: 36,
                }}
              />

              <YStack justifyContent="center">
                <Text fontWeight="700" fontSize={16}>
                  {formatDollar(item.price)}
                </Text>

                <Paragraph fontSize={12} color="$gray12">
                  {item.daysLeft} days left
                </Paragraph>
              </YStack>
            </XStack>

            <Text mt="$3" numberOfLines={1}>
              {item.name}
            </Text>
          </Card>
        ))}
      </ScrollView>
    </>
  );
}
