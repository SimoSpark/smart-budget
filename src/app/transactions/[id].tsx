import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

// Écran 4 : Détail d'une transaction (route dynamique) – contenu à faire
export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Détail</Text>
      <Text>Transaction : {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16 },
  titre: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
});
