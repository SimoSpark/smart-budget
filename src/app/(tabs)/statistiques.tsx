import { StyleSheet, Text, View } from "react-native";

// Écran 3 : Statistiques – contenu à faire
export default function Statistiques() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Statistiques</Text>
      <Text>Ici : dépenses par catégorie et budget du mois.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16 },
  titre: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
});
