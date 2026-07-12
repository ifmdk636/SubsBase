import { Avatar, Button, Text, XStack, YStack } from "tamagui";
export default function Header() {
  return (
    <XStack justifyContent="space-between" alignItems="center" marginTop="$2">
      <XStack alignItems="center" gap="$3">
        <Avatar circular size="$5">
          <Avatar.Image src="https://i.pravatar.cc/150?img=12" />
          <Avatar.Fallback backgroundColor="$gray6" />
        </Avatar>

        <YStack>
          <Text fontFamily="sans-bold" fontSize={18} color="#000000">
            Adrian Hajdin
          </Text>

          <Text fontFamily="sans-regular" fontSize={13} color="#000000">
            Welcome back 👋
          </Text>
        </YStack>
      </XStack>

      <Button
        circular
        size="$4"
        backgroundColor="white"
        borderWidth={1}
        borderColor="#E5E7EB"
        // icon={<Plus size={20} color="#111827" />}
        pressStyle={{
          scale: 0.96,
        }}
      />
    </XStack>
  );
}
