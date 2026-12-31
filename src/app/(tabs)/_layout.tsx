import { Tabs } from "expo-router";

// Les 3 onglets en bas de l'écran
export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#0d9488" }}>
      <Tabs.Screen name="accueil" options={{ title: "Accueil" }} />
      <Tabs.Screen name="transactions" options={{ title: "Historique" }} />
      <Tabs.Screen name="statistiques" options={{ title: "Stats" }} />
    </Tabs>
  );
}
