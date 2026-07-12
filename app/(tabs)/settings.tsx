import { styled, TamaguiProvider, Text } from "@tamagui/core";

import React from "react";
// 1. Pastikan import komponen native dengan benar
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import config from "../../tamagui.config";

const SafeAreaView = styled(RNSafeAreaView, {
  flex: 1, // Anda juga bisa langsung memasukkan default style di sini jika mau
});

const Settings = () => {
  return (
    <TamaguiProvider config={config} defaultTheme="light">
      {/* Sekarang SafeAreaView bisa menerima properti bawaan Tamagui seperti bc (backgroundColor) */}
      <SafeAreaView>
        <Text fontSize={20} color="red">
          Settings
        </Text>
      </SafeAreaView>
    </TamaguiProvider>
  );
};

export default Settings;
