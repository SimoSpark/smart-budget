import { Redirect } from "expo-router";

// Au démarrage, on va directement sur l'onglet Accueil
export default function Index() {
  return <Redirect href="/accueil" />;
}
