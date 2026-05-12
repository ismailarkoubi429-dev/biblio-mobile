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

// Écran Inscription : création d'un compte avec validation complète
const Inscription = ({ navigation }) => {
  // useState : données du formulaire et erreurs
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    motDePasse: '',
    confirmation: '',
  });
  const [erreurs, setErreurs] = useState({});
  
  // useRef : référence vers le champ nom pour focus auto
  const nomRef = useRef(null);
  
  // useContext via le hook useAuth pour la fonction d'inscription
  const { inscrire } = useAuth();

  // useEffect : focus automatique sur le champ nom au montage
  useEffect(() => {
    if (nomRef.current) {
      setTimeout(() => nomRef.current?.focus(), 300);
    }
  }, []);

  // Met à jour un champ
  const handleChange = (champ, valeur) => {
    setFormData((prev) => ({ ...prev, [champ]: valeur }));
    if (erreurs[champ]) {
      setErreurs((prev) => ({ ...prev, [champ]: '' }));
    }
  };

  // Validation complète du formulaire
  const validerFormulaire = () => {
    const nouvellesErreurs = {};

    // Nom
    if (!formData.nom.trim()) {
      nouvellesErreurs.nom = 'Le nom est obligatoire';
    } else if (formData.nom.trim().length < 3) {
      nouvellesErreurs.nom = 'Au moins 3 caractères';
    }

    // Email
    if (!formData.email.trim()) {
      nouvellesErreurs.email = "L'email est obligatoire";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nouvellesErreurs.email = "Format d'email invalide";
    }

    // Mot de passe : 6 car + majuscule + chiffre + symbole
    if (!formData.motDePasse) {
      nouvellesErreurs.motDePasse = 'Le mot de passe est obligatoire';
    } else if (formData.motDePasse.length < 6) {
      nouvellesErreurs.motDePasse = 'Au moins 6 caractères';
    } else if (!/[A-Z]/.test(formData.motDePasse)) {
      nouvellesErreurs.motDePasse = 'Doit contenir une majuscule';
    } else if (!/\d/.test(formData.motDePasse)) {
      nouvellesErreurs.motDePasse = 'Doit contenir un chiffre';
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.motDePasse)) {
      nouvellesErreurs.motDePasse = 'Doit contenir un symbole';
    }

    // Confirmation
    if (!formData.confirmation) {
      nouvellesErreurs.confirmation = 'Veuillez confirmer';
    } else if (formData.confirmation !== formData.motDePasse) {
      nouvellesErreurs.confirmation = 'Les mots de passe ne correspondent pas';
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  };

  // Soumission du formulaire
  const handleSubmit = () => {
    if (validerFormulaire()) {
      const ok = inscrire(formData.nom, formData.email, formData.motDePasse);
      if (ok) {
        Alert.alert('Succès', 'Inscription réussie ! Vous pouvez maintenant vous connecter.', [
          {
            text: 'OK',
            onPress: () => {
              setFormData({ nom: '', email: '', motDePasse: '', confirmation: '' });
              setErreurs({});
              navigation.navigate('Connexion');
            },
          },
        ]);
      } else {
        Alert.alert('Erreur', 'Cet email est déjà utilisé.');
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
          <Text style={styles.titre}>✍️ Inscription</Text>
          <Text style={styles.sousTitre}>Créez votre compte BiblioApp</Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.champContainer}>
            <Text style={styles.label}>Nom</Text>
            <TextInput
              ref={nomRef}
              style={[styles.input, erreurs.nom && styles.inputErreur]}
              placeholder="Votre nom"
              placeholderTextColor="#9ca3af"
              value={formData.nom}
              autoCapitalize="words"
              onChangeText={(v) => handleChange('nom', v)}
            />
            {erreurs.nom && <Text style={styles.texteErreur}>{erreurs.nom}</Text>}
          </View>

          <View style={styles.champContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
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
              placeholder="6+ car., majuscule, chiffre, symbole"
              placeholderTextColor="#9ca3af"
              secureTextEntry
              value={formData.motDePasse}
              onChangeText={(v) => handleChange('motDePasse', v)}
            />
            {erreurs.motDePasse && (
              <Text style={styles.texteErreur}>{erreurs.motDePasse}</Text>
            )}
          </View>

          <View style={styles.champContainer}>
            <Text style={styles.label}>Confirmer mot de passe</Text>
            <TextInput
              style={[styles.input, erreurs.confirmation && styles.inputErreur]}
              placeholder="••••••••"
              placeholderTextColor="#9ca3af"
              secureTextEntry
              value={formData.confirmation}
              onChangeText={(v) => handleChange('confirmation', v)}
            />
            {erreurs.confirmation && (
              <Text style={styles.texteErreur}>{erreurs.confirmation}</Text>
            )}
          </View>

          <Pressable
            style={[styles.bouton, styles.boutonSecondaire]}
            onPress={handleSubmit}
          >
            <Text style={[styles.texteBouton, styles.texteBoutonSecondaire]}>
              S'inscrire
            </Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Pressable onPress={() => navigation.navigate('Connexion')}>
            <Text style={styles.texteFooter}>
              Déjà un compte ? <Text style={styles.lien}>Connectez-vous</Text>
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Inscription;
