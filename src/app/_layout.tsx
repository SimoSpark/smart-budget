import { Stack } from "expo-router";

// Navigation principale : une pile (Stack)
// - (tabs) : les 3 onglets en bas
// - transactions/[id] et transactions/formulaire s'ouvrent par-dessus
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="transactions/[id]" options={{ title: "Détail de la transaction" }} />
      <Stack.Screen name="transactions/formulaire" options={{ title: "Nouvelle transaction" }} />
    </Stack>
  );
}
