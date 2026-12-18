import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import { CarteActivite } from '../../components/CarteActivite';
import { activites } from '../../data/activites';

export default function ActivitesScreen() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  let liste = [...activites];
  if (categorie) liste = liste.filter((a) => a.categorie === categorie);
  if (disponibles === '1') liste = liste.filter((a) => a.capacite - a.inscrits > 0);

  return (
    <View style={styles.container}>
      <FlatList
        data={liste}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CarteActivite activite={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});