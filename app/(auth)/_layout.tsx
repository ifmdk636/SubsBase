import { UserProvider } from "@/contexts/UserContexts";
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <UserProvider>
      <Stack>
        {/* <Stack.Screen name="Register" options={{ headerShown: false }} /> */}
        <Stack.Screen name="Login" options={{ headerShown: false }} />
      </Stack>
    </UserProvider>
  );
}
