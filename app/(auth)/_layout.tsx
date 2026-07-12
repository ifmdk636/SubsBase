import { Stack } from 'expo-router'

export default function Layout() {
  return (
    <Stack >
      {/* Mengatur header untuk halaman utama */}
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      {/* Menyembunyikan header untuk halaman login */}
      <Stack.Screen name="login" options={{ headerShown: false }} />
    </Stack>
  )
}