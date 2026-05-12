import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useMemo, useCallback } from 'react';
import Accueil from '../screens/Accueil';
import Catalogue from '../screens/Catalogue';
import Favoris from '../screens/Favoris';
import Connexion from '../screens/Connexion';
import Inscription from '../screens/Inscription';

// Création du Bottom Tab Navigator
const Tab = createBottomTabNavigator();

// Composant TabNavigator
// Affiche une barre d'onglets en bas pour naviguer entre les principaux écrans
const TabNavigator = () => {
  // useCallback : mémorise la fonction qui retourne l'icône selon le nom de l'onglet
  const getTabBarIcon = useCallback((routeName, color, size) => {
    let iconName;

    if (routeName === 'Accueil') {
      iconName = 'home';
    } else if (routeName === 'Catalogue') {
      iconName = 'book';
    } else if (routeName === 'Favoris') {
      iconName = 'star';
    } else if (routeName === 'Connexion') {
      iconName = 'log-in';
    } else if (routeName === 'Inscription') {
      iconName = 'person-add';
    }

    return <Ionicons name={iconName} size={size} color={color} />;
  }, []);

  // useCallback : mémorise screenOptions qui doit être une fonction
  const screenOptions = useCallback(
    ({ route }) => ({
      tabBarIcon: ({ color, size }) => getTabBarIcon(route.name, color, size),
      tabBarActiveTintColor: '#7c3aed',
      tabBarInactiveTintColor: '#9ca3af',
      tabBarStyle: { backgroundColor: '#ffffff', borderTopColor: '#ede9fe' },
      headerShown: false,
    }),
    [getTabBarIcon]
  );

  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen name="Accueil" component={Accueil} />
      <Tab.Screen name="Catalogue" component={Catalogue} />
      <Tab.Screen name="Favoris" component={Favoris} />
      <Tab.Screen name="Connexion" component={Connexion} />
      <Tab.Screen name="Inscription" component={Inscription} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
