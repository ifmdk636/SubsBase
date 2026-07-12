import { styled, TamaguiProvider } from "@tamagui/core";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import config from "../../tamagui.config";

const SafeAreaView = styled(RNSafeAreaView);

const Activity = () => {
  return (
    <TamaguiProvider config={config} defaultTheme="light">
      <SafeAreaView
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text className="text-lg font-bold">Activity</Text>
      </SafeAreaView>
    </TamaguiProvider>
  );
};

export default Activity;
