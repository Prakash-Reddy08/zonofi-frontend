import { AppRegistry } from 'react-native';
import { default as App } from './app/app';

AppRegistry.registerComponent('main', () => App);
AppRegistry.runApplication('main', {
  rootTag: document.getElementById('root'),
});
