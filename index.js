import 'react-native-gesture-handler';
import { registerRootComponent } from 'expo';
import App from './App';

// registerRootComponent appelle AppRegistry.registerComponent('main', () => App)
// Garantit que l'environnement soit bien initialisé que ce soit en Expo Go ou en build natif
registerRootComponent(App);
