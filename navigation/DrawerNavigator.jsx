import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useMemo, useCallback } from 'react';
import TabNavigator from './TabNavigator';
import Profil from '../screens/Profil';

// Création du Drawer Navigator (menu latéral)
const Drawer = createDrawerNavigator();

// Composant DrawerNavigator
// Englobe le TabNavigator et ajoute un écran Profil accessible depuis le menu latéral
const DrawerNavigator = () => {
  // useCallback : mémorise les fonctions d'icône pour éviter les re-renders
  const getMenuPrincipalIcon = useCallback(
    ({ color, size }) => <Ionicons name="library-outline" size={size} color={color} />,
    []
  );

  const getProfilIcon = useCallback(
    ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
    []
  );

  // useMemo : mémorise les options pour éviter les recalculs
  const menuPrincipalOptions = useMemo(
    () => ({
      drawerIcon: getMenuPrincipalIcon,
      title: 'Menu Principal',
    }),
    [getMenuPrincipalIcon]
  );

  const profilOptions = useMemo(
    () => ({
      drawerIcon: getProfilIcon,
      title: 'Profil',
    }),
    [getProfilIcon]
  );

  // Options globales du Drawer (couleurs de l'application)
  const screenOptions = useMemo(
    () => ({
      drawerActiveTintColor: '#7c3aed',
      drawerInactiveTintColor: '#6b7280',
      drawerActiveBackgroundColor: '#ede9fe',
      headerStyle: { backgroundColor: '#7c3aed' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
    }),
    []
  );

  return (
    <Drawer.Navigator initialRouteName="Menu Principal" screenOptions={screenOptions}>
      {/* L'entrée Menu Principal du Drawer affiche le TabNavigator */}
      <Drawer.Screen
        name="Menu Principal"
        component={TabNavigator}
        options={menuPrincipalOptions}
      />
      <Drawer.Screen name="Profil" component={Profil} options={profilOptions} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
