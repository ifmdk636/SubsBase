import { tabs } from "@/constants/data";
import { theme } from "@/constants/theme";
import "@/global.css";
import { Tabs } from "expo-router";
import { Image, ImageSourcePropType, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type TabIconProps = {
  focused: boolean;
  icon: ImageSourcePropType;
};

// Komponen untuk merender Gambar Kustom (PNG/JPG) dengan background pill
const TabIcon = ({ focused, icon }: TabIconProps) => {
  return (
    <View className="tab-icon">
      <View
        style={{
          width: 50,
          height: 50,
          borderRadius: 100,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: focused ? "#aa8c42" : "transparent",
        }}
      >
        <Image
          source={icon}
          resizeMode="contain"
          style={{
            width: 24,
            height: 24,
            tintColor: focused ? "#FFFFFF" : "#8A8A8F",
          }}
        />
      </View>
    </View>
  );
};
export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false, // Menampilkan Title di bawah Icon
        tabBarStyle: {
          position: "absolute",
          left: 20,
          marginBottom: 15,
          margin: 15,
          right: 16,
          bottom: Math.max(
            insets.bottom,
            theme.components.tabBar.horizontalInset ?? 16,
          ),
          height: 73,
          borderRadius: theme.components.tabBar.radius,
          backgroundColor: theme.colors.tabground,
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarItemStyle: {
          paddingVertical:
            theme.components.tabBar.height / 2 -
            theme.components.tabBar.iconFrame / 1.6,
        },
        tabBarIconStyle: {
          width: theme.components.tabBar.iconFrame,
          height: theme.components.tabBar.iconFrame,
          alignItems: "center",
          justifyContent: "center",
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title, // Mencetak title di tab bar
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} icon={tab.icon} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
