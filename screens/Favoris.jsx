import { View, Text, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCallback, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import LivreCard from '../components/LivreCard';
import styles from '../styles/style';

// Écran Favoris : affiche les livres ajoutés aux favoris
const Favoris = ({ navigation }) => {
  // useContext via le hook useAuth pour récupérer la liste des favoris
  const { favoris } = useAuth();

  // useCallback : mémorise les fonctions pour la FlatList
  const renderItem = useCallback(
    ({ item }) => <LivreCard livre={item} modeFavori={true} />,
    []
  );

  const keyExtractor = useCallback((item) => item.id, []);

  // useMemo : composant séparateur
  const ItemSeparator = useMemo(
    () => () => <View style={styles.separator} />,
    []
  );

  // useMemo : style du bouton "Aller au catalogue"
  const boutonStyle = useMemo(
    () => ({
      backgroundColor: '#7c3aed',
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 10,
      marginTop: 12,
    }),
    []
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titre}>⭐ Mes Favoris</Text>
      <Text style={styles.sousTitre}>
        {favoris.length} livre{favoris.length > 1 ? 's' : ''} en favori{favoris.length > 1 ? 's' : ''}
      </Text>

      {favoris.length === 0 ? (
        <View style={styles.videContainer}>
          <Text style={styles.videTexte}>
            Aucun livre en favori pour le moment.
          </Text>
          <Pressable
            style={boutonStyle}
            onPress={() => navigation.navigate('Catalogue')}
          >
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>
              Découvrir le catalogue
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={favoris}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ItemSeparatorComponent={ItemSeparator}
          contentContainerStyle={styles.liste}
        />
      )}
    </SafeAreaView>
  );
};

export default Favoris;
