/**
 * @format
 */

// Must be at top — gesture handler needs to be imported before other modules
import 'react-native-gesture-handler';
import { enableScreens } from 'react-native-screens';
enableScreens();
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
