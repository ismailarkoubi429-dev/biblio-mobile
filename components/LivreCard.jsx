import { View, Text, Image, Pressable } from 'react-native';
import { memo, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/style';

// Composant carte de livre (mobile)
// React.memo : évite les re-renders inutiles si les props ne changent pas
const LivreCard = memo(({ livre, modeFavori = false }) => {
  // useContext via le hook useAuth
  const { favoris, ajouterFavori, retirerFavori } = useAuth();

  // useMemo : vérifie si le livre est en favori (recalcul uniquement quand favoris change)
  const estFavori = useMemo(
    () => favoris.some((l) => l.id === livre.id),
    [favoris, livre.id]
  );

  // Action sur le bouton (ajouter ou retirer selon le contexte)
  const gererAction = () => {
    if (modeFavori || estFavori) {
      retirerFavori(livre.id);
    } else {
      ajouterFavori(livre);
    }
  };

  return (
    <View style={styles.carteLivre}>
      <Image source={{ uri: livre.image }} style={styles.imageLivre} />
      <View style={styles.infoLivre}>
        <View>
          <Text style={styles.titreLivre} numberOfLines={1}>
            {livre.titre}
          </Text>
          <Text style={styles.auteurLivre} numberOfLines={1}>
            {livre.auteur}
          </Text>
          <Text style={styles.prixLivre}>{livre.prix}</Text>
        </View>
        <Pressable
          style={[
            styles.boutonFavori,
            (modeFavori || estFavori) && styles.boutonRetirer,
          ]}
          onPress={gererAction}
        >
          <Text
            style={[
              styles.texteBoutonFavori,
              (modeFavori || estFavori) && styles.texteBoutonRetirer,
            ]}
          >
            {modeFavori || estFavori ? '🗑️ Retirer' : '⭐ Favori'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
});

LivreCard.displayName = 'LivreCard';

export default LivreCard;
