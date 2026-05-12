import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './context/AuthContext';
import DrawerNavigator from './navigation/DrawerNavigator';

// Composant principal de l'application
// On enveloppe l'app dans AuthProvider pour partager l'utilisateur connecté via useContext
// NavigationContainer gère la navigation pour toute l'application
const App = () => {
  return (
    <AuthProvider>
      <NavigationContainer>
        <DrawerNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
};

export default App;
