# 📱 BiblioApp - Version Mobile (React Native + Expo)

Application mobile de bibliothèque en ligne pour découvrir et gérer ses livres favoris, développée avec **React Native** et **Expo**.

## 📖 Description

BiblioApp Mobile est l'application mobile qui permet de :
- Parcourir un catalogue de livres
- Ajouter ses livres préférés aux favoris
- Créer un compte et se connecter
- Consulter son profil personnel
- Naviguer via un menu latéral (Drawer) et des onglets (Bottom Tabs)

## 🛠️ Prérequis

- **Node.js** version 18 ou plus (https://nodejs.org)
- **npm** (installé avec Node.js)
- **Expo Go** sur votre téléphone (App Store / Google Play) OU un émulateur Android/iOS
- (Optionnel) **Expo CLI** : `npm install -g expo-cli`

## 🚀 Installation

1. Cloner le dépôt (ou dézipper le projet) :
```bash
git clone <url-de-votre-depot>
cd biblio-mobile
```

2. Installer les dépendances :
```bash
npm install
```

## ▶️ Lancement

Démarrer le serveur de développement Expo :
```bash
npx expo start
```

Puis :
- **Sur votre téléphone** : scannez le QR code avec l'app **Expo Go**
- **Émulateur Android** : appuyez sur `a`
- **Simulateur iOS** : appuyez sur `i`
- **Navigateur web** : appuyez sur `w`

## ✨ Fonctionnalités

- 🏠 **Accueil** : page d'accueil avec message personnalisé selon connexion
- 📖 **Catalogue** : liste de 8 livres avec barre de recherche, chargement asynchrone simulé
- ⭐ **Favoris** : gestion des livres favoris (ajout/suppression)
- 🔐 **Connexion** : authentification avec validation et focus automatique
- ✍️ **Inscription** : création de compte avec validation complète
- 👤 **Profil** : affichage des infos utilisateur et statistiques (accessible via Drawer)

## 🎣 Hooks React utilisés

| Hook | Utilisation |
|------|-------------|
| `useState` | Gestion des formulaires, recherche, chargement dans tous les écrans |
| `useEffect` | Chargement initial du catalogue, focus automatique des champs |
| `useContext` | Partage de l'utilisateur et favoris via `AuthContext` (utilisé dans Profil, Favoris, Navbar...) |
| `useRef` | Focus automatique sur le champ email (Connexion) et nom (Inscription) |
| `useCallback` | Optimisation des fonctions `renderItem`, `keyExtractor` dans FlatList et les navigateurs |
| `useMemo` | Optimisation du filtrage des livres, mémorisation des styles dynamiques |

## 🗺️ Navigation (React Navigation)

L'application utilise **React Navigation v7** avec :
- **Drawer Navigator** (`@react-navigation/drawer`) : menu latéral avec Menu Principal + Profil
- **Bottom Tab Navigator** (`@react-navigation/bottom-tabs`) : onglets en bas (Accueil / Catalogue / Favoris / Connexion / Inscription)
- **NavigationContainer** englobant toute l'application

Architecture :
```
NavigationContainer
└── DrawerNavigator
    ├── Menu Principal → TabNavigator
    │   ├── Accueil
    │   ├── Catalogue
    │   ├── Favoris
    │   ├── Connexion
    │   └── Inscription
    └── Profil
```

## 📂 Structure du projet

```
biblio-mobile/
├── package.json
├── app.json
├── App.js                    # Composant racine
├── index.js                  # Point d'entrée Expo
├── README.md
├── context/
│   └── AuthContext.jsx       # Contexte global (utilisateur + favoris)
├── navigation/
│   ├── DrawerNavigator.jsx   # Menu latéral
│   └── TabNavigator.jsx      # Onglets du bas
├── screens/
│   ├── Accueil.jsx
│   ├── Catalogue.jsx
│   ├── Favoris.jsx
│   ├── Connexion.jsx
│   ├── Inscription.jsx
│   └── Profil.jsx
├── components/
│   └── LivreCard.jsx         # Carte d'un livre
├── data/
│   └── livres.js             # Données des livres (8 livres)
└── styles/
    ├── style.js              # Styles communs
    └── forms.js              # Styles des formulaires
```

## 🎨 Thème

- Couleur principale : **violet** (#7c3aed)
- Couleur d'accent : **doré** (#fbbf24)

## 🧪 Test de l'application

1. Aller dans l'onglet **Inscription** et créer un compte (ex : `test@test.com` / `Test123!`)
2. Aller dans **Connexion** et se connecter avec ces identifiants
3. Aller dans **Catalogue** et ajouter quelques livres aux favoris
4. Vérifier dans l'onglet **Favoris** que les livres apparaissent
5. Ouvrir le menu latéral (Drawer) en glissant depuis la gauche et aller sur **Profil**

## ⚠️ Notes

- Les données (utilisateurs, favoris) sont stockées **en mémoire** uniquement. Elles disparaissent au redémarrage de l'application.
- Aucun backend nécessaire pour faire fonctionner l'application.

---

Projet réalisé dans le cadre d'un devoir scolaire (Module React Native).
