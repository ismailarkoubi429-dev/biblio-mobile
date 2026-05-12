import { StyleSheet } from 'react-native';

// Styles communs aux écrans (catalogue, favoris, cartes)
export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  titre: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#7c3aed',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 4,
  },
  sousTitre: {
    fontSize: 14,
    color: '#6b7280',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  liste: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  separator: {
    height: 12,
  },
  // Carte d'un livre
  carteLivre: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#7c3aed',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  imageLivre: {
    width: 80,
    height: 110,
    borderRadius: 8,
  },
  infoLivre: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  titreLivre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#7c3aed',
  },
  auteurLivre: {
    fontSize: 13,
    color: '#6b7280',
    fontStyle: 'italic',
    marginTop: 2,
  },
  prixLivre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fbbf24',
    marginTop: 4,
  },
  boutonFavori: {
    backgroundColor: '#7c3aed',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  boutonRetirer: {
    backgroundColor: '#fbbf24',
  },
  texteBoutonFavori: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 13,
  },
  texteBoutonRetirer: {
    color: '#78350f',
  },
  // Barre de recherche
  rechercheInput: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 2,
    borderColor: '#ede9fe',
  },
  // Conteneur vide
  videContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  videTexte: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 16,
  },
});
