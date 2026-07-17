// import { HOME_SUBSCRIPTIONS } from "@/constants/data";
// import config from "@tamagui/config";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { TamaguiProvider, YStack } from "tamagui";
// import CardSubs from "./CardSubs";

// export default function CardSubscription() {
//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <TamaguiProvider config={config} defaultTheme="light">
//         <YStack gap="$4">
//           {HOME_SUBSCRIPTIONS.map((item, index) => (
//             <CardSubs
//               key={item.id}
//               name={item.name}
//               plan={item.plan}
//               price={item.price}
//               image={item.icon}
//               expanded={index === 3}
//             />
//           ))}
//         </YStack>
//       </TamaguiProvider>
//     </SafeAreaView>
//   );
// }
