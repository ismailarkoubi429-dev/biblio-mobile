import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/forms';

// Écran Connexion : authentification avec validation
const Connexion = ({ navigation }) => {
  // useState : valeurs du formulaire et erreurs
  const [formData, setFormData] = useState({
    email: '',
    motDePasse: '',
  });
  const [erreurs, setErreurs] = useState({});
  
  // useRef : référence vers le champ email pour focus automatique
  const emailRef = useRef(null);
  
  // useContext via le hook useAuth pour la fonction de connexion
  const { connecter } = useAuth();

  // useEffect : focus automatique sur le champ email au montage
  useEffect(() => {
    if (emailRef.current) {
      // Petit délai pour s'assurer que le composant est bien monté
      setTimeout(() => emailRef.current?.focus(), 300);
    }
  }, []);

  // Met à jour un champ et efface son erreur
  const handleChange = (champ, valeur) => {
    setFormData((prev) => ({ ...prev, [champ]: valeur }));
    if (erreurs[champ]) {
      setErreurs((prev) => ({ ...prev, [champ]: '' }));
    }
  };

  // Validation du formulaire
  const validerFormulaire = () => {
    const nouvellesErreurs = {};

    // Validation de l'email
    if (!formData.email.trim()) {
      nouvellesErreurs.email = "L'email est obligatoire";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nouvellesErreurs.email = "Le format de l'email est invalide";
    }

    // Validation du mot de passe
    if (!formData.motDePasse) {
      nouvellesErreurs.motDePasse = 'Le mot de passe est obligatoire';
    } else if (formData.motDePasse.length < 6) {
      nouvellesErreurs.motDePasse = 'Au moins 6 caractères requis';
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  };

  // Soumission du formulaire
  const handleSubmit = () => {
    if (validerFormulaire()) {
      const succes = connecter(formData.email, formData.motDePasse);
      if (succes) {
        Alert.alert('Succès', 'Connexion réussie !', [
          {
            text: 'OK',
            onPress: () => {
              setFormData({ email: '', motDePasse: '' });
              setErreurs({});
              navigation.navigate('Catalogue');
            },
          },
        ]);
      } else {
        Alert.alert('Erreur', 'Email ou mot de passe incorrect.');
      }
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.titre}>🔐 Connexion</Text>
          <Text style={styles.sousTitre}>Content de vous revoir !</Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.champContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              ref={emailRef}
              style={[styles.input, erreurs.email && styles.inputErreur]}
              placeholder="exemple@email.com"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              value={formData.email}
              onChangeText={(v) => handleChange('email', v)}
            />
            {erreurs.email && (
              <Text style={styles.texteErreur}>{erreurs.email}</Text>
            )}
          </View>

          <View style={styles.champContainer}>
            <Text style={styles.label}>Mot de passe</Text>
            <TextInput
              style={[styles.input, erreurs.motDePasse && styles.inputErreur]}
              placeholder="••••••••"
              placeholderTextColor="#9ca3af"
              secureTextEntry
              value={formData.motDePasse}
              onChangeText={(v) => handleChange('motDePasse', v)}
            />
            {erreurs.motDePasse && (
              <Text style={styles.texteErreur}>{erreurs.motDePasse}</Text>
            )}
          </View>

          <Pressable style={styles.bouton} onPress={handleSubmit}>
            <Text style={styles.texteBouton}>Se connecter</Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Pressable onPress={() => navigation.navigate('Inscription')}>
            <Text style={styles.texteFooter}>
              Pas de compte ? <Text style={styles.lien}>Inscrivez-vous</Text>
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Connexion;
