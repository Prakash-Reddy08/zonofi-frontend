import { AppRegistry } from 'react-native';
import 'react-native-gesture-handler';
import { App } from './app/App';

AppRegistry.registerComponent('main', () => App);
AppRegistry.runApplication('main', {
  rootTag: document.getElementById('root'),
});
