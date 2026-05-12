import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';

// Écran Profil : utilisation directe de useContext pour afficher l'utilisateur
const Profil = ({ navigation }) => {
  // useContext via le hook useAuth pour récupérer toutes les données partagées
  const { utilisateur, favoris, deconnecter } = useAuth();

  // Si l'utilisateur n'est pas connecté
  if (!utilisateur) {
    return (
      <SafeAreaView style={stylesLocal.container}>
        <View style={stylesLocal.videContainer}>
          <Text style={stylesLocal.videEmoji}>🔒</Text>
          <Text style={stylesLocal.videTitre}>Non connecté</Text>
          <Text style={stylesLocal.videTexte}>
            Connectez-vous pour accéder à votre profil
          </Text>
          <Pressable
            style={stylesLocal.bouton}
            onPress={() =>
              navigation.navigate('Menu Principal', { screen: 'Connexion' })
            }
          >
            <Text style={stylesLocal.texteBouton}>Aller à la connexion</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // Gestion de la déconnexion
  const handleDeconnexion = () => {
    deconnecter();
    navigation.navigate('Menu Principal', { screen: 'Accueil' });
  };

  return (
    <SafeAreaView style={stylesLocal.container}>
      <ScrollView contentContainerStyle={stylesLocal.scrollContent}>
        <View style={stylesLocal.avatar}>
          <Text style={stylesLocal.avatarTexte}>
            {utilisateur.nom.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text style={stylesLocal.nom}>Bonjour, {utilisateur.nom} ! 👋</Text>
        <Text style={stylesLocal.email}>{utilisateur.email}</Text>

        <View style={stylesLocal.statCarte}>
          <Text style={stylesLocal.statNombre}>{favoris.length}</Text>
          <Text style={stylesLocal.statLabel}>
            Livre{favoris.length > 1 ? 's' : ''} en favori
            {favoris.length > 1 ? 's' : ''}
          </Text>
        </View>

        <View style={stylesLocal.actions}>
          <Pressable
            style={stylesLocal.bouton}
            onPress={() =>
              navigation.navigate('Menu Principal', { screen: 'Catalogue' })
            }
          >
            <Text style={stylesLocal.texteBouton}>📖 Voir le catalogue</Text>
          </Pressable>

          <Pressable
            style={[stylesLocal.bouton, stylesLocal.boutonOr]}
            onPress={() =>
              navigation.navigate('Menu Principal', { screen: 'Favoris' })
            }
          >
            <Text style={[stylesLocal.texteBouton, stylesLocal.texteBoutonOr]}>
              ⭐ Mes favoris
            </Text>
          </Pressable>

          <Pressable
            style={[stylesLocal.bouton, stylesLocal.boutonGris]}
            onPress={handleDeconnexion}
          >
            <Text style={[stylesLocal.texteBouton, stylesLocal.texteBoutonGris]}>
              🚪 Se déconnecter
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const stylesLocal = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollContent: {
    padding: 24,
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#7c3aed',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
    shadowColor: '#7c3aed',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  avatarTexte: {
    color: '#ffffff',
    fontSize: 44,
    fontWeight: 'bold',
  },
  nom: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7c3aed',
    marginBottom: 4,
  },
  email: {
    fontSize: 15,
    color: '#6b7280',
    marginBottom: 24,
  },
  statCarte: {
    backgroundColor: '#ede9fe',
    paddingHorizontal: 32,
    paddingVertical: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 32,
    minWidth: 200,
  },
  statNombre: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#7c3aed',
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  actions: {
    width: '100%',
    gap: 12,
  },
  bouton: {
    backgroundColor: '#7c3aed',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  boutonOr: {
    backgroundColor: '#fbbf24',
  },
  boutonGris: {
    backgroundColor: '#f3f4f6',
  },
  texteBouton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  texteBoutonOr: {
    color: '#78350f',
  },
  texteBoutonGris: {
    color: '#4b5563',
  },
  videContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  videEmoji: {
    fontSize: 60,
    marginBottom: 12,
  },
  videTitre: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#7c3aed',
    marginBottom: 8,
  },
  videTexte: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
  },
});

export default Profil;
