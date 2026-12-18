import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function AccueilScreen() {
  const total = activites.length;
  const completes = activites.filter((a) => a.capacite - a.inscrits === 0).length;
  const placesRestantes = activites.reduce((somme, a) => somme + (a.capacite - a.inscrits), 0);

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text>Nombre d'activités : {total}</Text>
      <Text>Activités complètes : {completes}</Text>
      <Text>Places restantes : {placesRestantes}</Text>

      <Link href="/activites" style={styles.lien}>Toutes les activités</Link>
      <Link href="/activites?categorie=atelier&disponibles=1" style={styles.lien}>
        Ateliers disponibles
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  titre: { fontSize: 22, fontWeight: 'bold' },
  lien: { padding: 12, borderWidth: 1, textAlign: 'center', marginTop: 6 },
});