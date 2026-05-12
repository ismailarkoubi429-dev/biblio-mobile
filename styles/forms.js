import { StyleSheet } from 'react-native';

// Styles communs aux formulaires (Connexion, Inscription)
export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
    flexGrow: 1,
  },
  header: {
    marginBottom: 24,
    marginTop: 12,
    alignItems: 'center',
  },
  titre: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#7c3aed',
    marginBottom: 8,
  },
  sousTitre: {
    fontSize: 15,
    color: '#6b7280',
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#7c3aed',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  champContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    height: 48,
    backgroundColor: '#f9fafb',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#1f2937',
  },
  inputErreur: {
    borderColor: '#ef4444',
  },
  texteErreur: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  bouton: {
    backgroundColor: '#7c3aed',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#7c3aed',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  boutonSecondaire: {
    backgroundColor: '#fbbf24',
  },
  texteBouton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  texteBoutonSecondaire: {
    color: '#78350f',
  },
  footer: {
    marginTop: 16,
    alignItems: 'center',
  },
  texteFooter: {
    fontSize: 14,
    color: '#6b7280',
  },
  lien: {
    color: '#7c3aed',
    fontWeight: '700',
  },
  messageSucces: {
    backgroundColor: '#d1fae5',
    borderColor: '#a7f3d0',
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  texteSucces: {
    color: '#065f46',
    textAlign: 'center',
    fontWeight: '600',
  },
});
