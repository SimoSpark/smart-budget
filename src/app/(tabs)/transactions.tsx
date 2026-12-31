import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

// Écran 2 : Historique des transactions – contenu à faire
export default function Historique() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Historique</Text>
      <Text>Ici : liste des transactions, recherche et filtres.</Text>
      <Link href="/transactions/tr1" style={styles.lien}>Voir une transaction (test)</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16 },
  titre: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
  lien: { marginTop: 16, color: "#0d9488", fontWeight: "bold" },
});
