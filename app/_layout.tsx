import { Stack } from "expo-router";
import { BetterAuthProvider } from "../providers/BetterAuthProvider";

export default function RootLayout() {
  return (
    // <BetterAuthProvider>
    //   <Stack>
    //     <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    //   </Stack>
    // </BetterAuthProvider>
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
