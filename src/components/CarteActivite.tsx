import { Link } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import type { Activite } from '../data/activites';

export function CarteActivite({ activite }: { activite: Activite }) {
  const restantes = activite.capacite - activite.inscrits;

  return (
    <Link href={`/activites/${activite.id}`} style={styles.carte}>
      <Text style={styles.titre}>{activite.titre} — </Text>
      <Text>{activite.categorie} — </Text>
      <Text>{restantes === 0 ? 'Complet' : `${restantes} places restantes`}</Text>
    </Link>
  );
}

const styles = StyleSheet.create({
  carte: { padding: 12, borderWidth: 1, marginBottom: 8 },
  titre: { fontWeight: 'bold' },
});