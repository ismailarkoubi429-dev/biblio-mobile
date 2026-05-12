import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';

// Écran d'accueil de l'application mobile
const Accueil = ({ navigation }) => {
  // useContext via le hook useAuth pour récupérer l'utilisateur connecté
  const { utilisateur } = useAuth();

  return (
    <SafeAreaView style={stylesLocal.container}>
      <View style={stylesLocal.contenu}>
        <Text style={stylesLocal.emoji}>📚</Text>
        <Text style={stylesLocal.titre}>Bienvenue sur BiblioApp</Text>
        <Text style={stylesLocal.sousTitre}>
          {utilisateur
            ? `Ravi de vous revoir, ${utilisateur.nom} !`
            : 'Votre bibliothèque en ligne'}
        </Text>
        <Text style={stylesLocal.description}>
          Découvrez notre collection de livres et créez votre liste de favoris personnalisée.
        </Text>

        <Pressable
          style={stylesLocal.boutonPrincipal}
          onPress={() => navigation.navigate('Catalogue')}
        >
          <Text style={stylesLocal.texteBoutonPrincipal}>Explorer le catalogue</Text>
        </Pressable>

        {!utilisateur && (
          <Pressable
            style={stylesLocal.boutonSecondaire}
            onPress={() => navigation.navigate('Inscription')}
          >
            <Text style={stylesLocal.texteBoutonSecondaire}>Créer un compte</Text>
          </Pressable>
        )}

        <Text style={stylesLocal.aide}>
          💡 Utilisez les onglets en bas ou le menu latéral pour naviguer
        </Text>
      </View>
    </SafeAreaView>
  );
};

const stylesLocal = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  contenu: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emoji: {
    fontSize: 60,
    marginBottom: 12,
  },
  titre: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#7c3aed',
    marginBottom: 12,
    textAlign: 'center',
  },
  sousTitre: {
    fontSize: 18,
    color: '#fbbf24',
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
    paddingHorizontal: 16,
  },
  boutonPrincipal: {
    backgroundColor: '#7c3aed',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
    width: '100%',
    alignItems: 'center',
  },
  texteBoutonPrincipal: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  boutonSecondaire: {
    backgroundColor: '#fbbf24',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  texteBoutonSecondaire: {
    color: '#78350f',
    fontSize: 16,
    fontWeight: 'bold',
  },
  aide: {
    marginTop: 24,
    fontSize: 13,
    color: '#9ca3af',
    textAlign: 'center',
  },
});

export default Accueil;
