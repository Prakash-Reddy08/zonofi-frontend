import Reactotron, {
  trackGlobalErrors,
  networking,
} from 'reactotron-react-native';
import { reactotronRedux } from 'reactotron-redux';

const reactotron = Reactotron.configure({
  // host: '<machine host ip>', // for ios
  name: 'ZoTok App',
})
  .use(networking({ ignoreUrls: /\/(symbolicate)$/ }))
  .use(reactotronRedux())
  .use(trackGlobalErrors())
  .connect(); // let's connect!

export default reactotron;
