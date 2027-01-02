import { Link } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

 export default function Accueil() {
  const [revenus, setRevenus] = useState(800);
  const [depenses, setDepenses] = useState(350);

  const budgetInitial = 500;
  const solde = revenus - depenses;
  const budgetRestant = budgetInitial - depenses;
//  le Calculer de pourcentage du budget utilisé
  const progression = Math.min( (depenses / budgetInitial) * 100,100);

  return (
    <View style={styles.page}>

      <ScrollView contentContainerStyle={styles.container}>

        {/* En-tête */}
        <View style={styles.carteBadge}>
          <Text style={styles.titre}>SmartBudget</Text>
          <Text style={styles.lentete}>Mon budget</Text>
        </View>

        <Text style={styles.mois}>
          Mois : décembre 2026
        </Text>

        {/* Solde */}
        <View style={styles.carte}>
          <Text style={styles.label}>Solde du mois</Text>
          <Text style={styles.montant}>{solde} MAD</Text>
        </View>

        {/* Budget restant */}
        <View style={styles.carte}>
          <Text style={styles.label}>Budget restant</Text>

          <Text style={styles.montant}>
            {budgetRestant} MAD
          </Text>
        {/* Afficher une barre qui représente le budget utilisé */}
          <View style={styles.barre}>
            <View
              style={[styles.progression, { width: `${progression}%` }]}
            />
          </View>

          <Text style={styles.description}>
            {depenses} MAD utilisés sur {budgetInitial}
          </Text>
        </View>

        {/* Revenus */}
        <View style={styles.carte}>
          <Text style={styles.label}>Revenus</Text>
          <View style={styles.ligne}>
            <Text style={styles.description}>Total du mois</Text>
            <Text style={styles.revenu}>{revenus} MAD</Text>
          </View>
        </View>

        {/* Dépenses */}
        <View style={styles.carte}>
          <Text style={styles.label}>Dépenses</Text>
          <View style={styles.ligne}>
            <Text style={styles.description}>Total du mois</Text>
            <Text style={styles.depense}>{depenses} MAD</Text>
          </View>
        </View>

        {/* Bouton */}
        <Link href="/transactions/formulaire" style={styles.bouton}>
          + Transaction
        </Link>

      </ScrollView>

      {/* Navigation en bas */}
      <View style={styles.navigation}>
        <Text style={styles.actif}>Accueil</Text>
        <Text style={styles.navTexte}>Historique</Text>
        <Text style={styles.navTexte}>Stats</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  page: {flex: 1, backgroundColor: "#F2F5F8", },
 container: { padding: 16,paddingBottom: 20,},
 carteBadge: {
    backgroundColor: "#087F78",
    padding: 12,
    marginHorizontal: -16,
    marginTop: -16,
    marginBottom: 8,
  },

  titre: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },

  lentete: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },

  mois: {
    color: "#777",
    marginVertical: 12,
  },

  carte: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    width: "100%",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },

  label: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
    fontWeight: "bold",
  },

  montant: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#087F78",
  },

  barre: {
    height: 8,
    backgroundColor: "#DCE3E5",
    borderRadius: 10,
    marginVertical: 6,
    overflow: "hidden",
  },

  progression: {
    height: 8,
    backgroundColor: "#087F78",
    borderRadius: 10,
  },

  description: {
    fontSize: 12,
    color: "#777",
  },

  ligne: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  revenu: {
    color: "#087F78",
    fontWeight: "bold",
  },

  depense: {
    color: "#B45F65",
    fontWeight: "bold",
  },

  bouton: {
    backgroundColor: "#087F78",
    color: "white",
    textAlign: "center",
    padding: 12,
    borderRadius: 10,
    fontWeight: "bold",
    marginTop: 4,
    marginBottom: 10,
    overflow: "hidden",
  },

  navigation: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "white",
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: "#DDD",
  },

  actif: {
    color: "#087F78",
    fontWeight: "bold",
  },

  navTexte: {
    color: "#777",
  },

});
