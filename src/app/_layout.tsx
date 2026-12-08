import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="scanner"
        options={{ presentation: "fullScreenModal", title: "Scan item" }}
      />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}
