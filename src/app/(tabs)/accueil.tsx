import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

// Écran 1 : Accueil (solde, budget restant...) – contenu à faire
export default function Accueil() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Accueil</Text>
      <Text>Ici : solde, budget restant, revenus et dépenses du mois.</Text>
      <Link href="/transactions/formulaire" style={styles.lien}>+ Nouvelle transaction</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16 },
  titre: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
  lien: { marginTop: 16, color: "#0d9488", fontWeight: "bold" },
});
