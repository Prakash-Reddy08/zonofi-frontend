import { AppRegistry } from 'react-native';
import { default as App } from './app/app';

console.warn = () => {};
AppRegistry.registerComponent('main', () => App);
AppRegistry.runApplication('main', {
  rootTag: document.getElementById('root'),
});
