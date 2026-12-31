import { StyleSheet, Text, View } from "react-native";

// Écran 5 : Formulaire ajout / modification – contenu à faire
export default function Formulaire() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Formulaire</Text>
      <Text>Ici : libellé, montant, type, catégorie, date.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16 },
  titre: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
});
