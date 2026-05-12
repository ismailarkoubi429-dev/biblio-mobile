import { View, Text, FlatList, TextInput, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { livres as livresData } from '../data/livres';
import LivreCard from '../components/LivreCard';
import styles from '../styles/style';

// Écran Catalogue : affiche tous les livres avec barre de recherche
const Catalogue = () => {
  // useState : liste complète des livres
  const [livres, setLivres] = useState([]);
  
  // useState : terme de recherche
  const [recherche, setRecherche] = useState('');
  
  // useState : état de chargement
  const [chargement, setChargement] = useState(true);

  // useEffect : simule un chargement asynchrone au montage du composant
  useEffect(() => {
    const timer = setTimeout(() => {
      setLivres(livresData);
      setChargement(false);
    }, 500);

    // Nettoyage : on annule le timer si le composant est démonté
    return () => clearTimeout(timer);
  }, []);

  // useMemo : filtre les livres seulement quand la recherche ou la liste change
  const livresFiltres = useMemo(() => {
    if (!recherche.trim()) {
      return livres;
    }
    return livres.filter(
      (livre) =>
        livre.titre.toLowerCase().includes(recherche.toLowerCase()) ||
        livre.auteur.toLowerCase().includes(recherche.toLowerCase())
    );
  }, [livres, recherche]);

  // useCallback : mémorise la fonction renderItem pour éviter les re-renders de la FlatList
  const renderItem = useCallback(
    ({ item }) => <LivreCard livre={item} />,
    []
  );

  // useCallback : mémorise keyExtractor
  const keyExtractor = useCallback((item) => item.id, []);

  // useMemo : composant séparateur entre les items
  const ItemSeparator = useMemo(
    () => () => <View style={styles.separator} />,
    []
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titre}>📖 Catalogue</Text>
      <Text style={styles.sousTitre}>
        Découvrez nos livres et ajoutez-les en favoris
      </Text>

      {/* Barre de recherche */}
      <TextInput
        style={styles.rechercheInput}
        placeholder="🔍 Rechercher par titre ou auteur..."
        placeholderTextColor="#9ca3af"
        value={recherche}
        onChangeText={setRecherche}
        autoCapitalize="none"
        autoCorrect={false}
      />

      {/* Affichage selon l'état */}
      {chargement ? (
        <View style={styles.videContainer}>
          <ActivityIndicator size="large" color="#7c3aed" />
          <Text style={[styles.videTexte, { marginTop: 12 }]}>
            Chargement des livres...
          </Text>
        </View>
      ) : (
        <FlatList
          data={livresFiltres}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ItemSeparatorComponent={ItemSeparator}
          contentContainerStyle={styles.liste}
          ListEmptyComponent={
            <View style={styles.videContainer}>
              <Text style={styles.videTexte}>Aucun livre trouvé.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default Catalogue;
