import { defaultConfig } from "@tamagui/config/v5";
import { createTamagui } from "@tamagui/core";

// 1. Buat config-nya dan langsung export agar bisa diimport di file lain
export const config = createTamagui(defaultConfig);

type Conf = typeof config;

declare module "@tamagui/core" {
  interface TamaguiCustomConfig extends Conf {}
}

// 2. Atau bisa juga diexport sebagai default jika file layout Anda membutuhkannya
export default config;
