import { Card, H1, Paragraph, XStack } from "tamagui";

export function BalanceCard() {
  return (
    <Card
      backgroundColor="#d8501f"
      borderRadius="$8"
      padding="$5"
      marginTop="$5"
    >
      <Paragraph color="white">Balance</Paragraph>

      <XStack
        justifyContent="space-between"
        alignItems="flex-end"
        marginTop="$4"
      >
        <H1 color="white" fontSize={42}>
          $200.00
        </H1>

        <Paragraph color="white" fontSize={18} fontWeight="bold">
          04/21
        </Paragraph>
      </XStack>
    </Card>
  );
}
