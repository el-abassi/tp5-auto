import { StyleSheet, Text, View } from 'react-native';

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Informations</Text>
      <Text>Faculté des Sciences Appliquées - Ouarzazate (FSA)</Text>
      <Text>Module : IAIL S5</Text>
      <Text>Données locales uniquement.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  titre: { fontSize: 20, fontWeight: 'bold' },
});