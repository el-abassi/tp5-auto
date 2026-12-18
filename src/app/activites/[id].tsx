import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function DetailActiviteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const activite = activites.find((a) => a.id === id);

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text>Activité introuvable.</Text>
      </View>
    );
  }

  const restantes = activite.capacite - activite.inscrits;

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text>Catégorie : {activite.categorie}</Text>
      <Text>Lieu : {activite.lieu}</Text>
      <Text>{activite.description}</Text>
      <Text>{restantes === 0 ? 'Complet' : `${restantes} places restantes`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  titre: { fontSize: 22, fontWeight: 'bold' },
});