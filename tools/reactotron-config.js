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
  .use(
    reactotronRedux({
      // Ensure all actions are captured with state
      onStateChange: (state) => {
        // Return the state to be logged
        return state;
      },
      // Filter out redux-persist actions if they're too noisy
      isActionImportant: (action) => {
        return !action.type.startsWith('persist/REHYDRATE');
      },
    })
  )
  .use(trackGlobalErrors())
  .connect(); // let's connect!

// Clear on startup in development
if (__DEV__) {
  reactotron.clear();
}

export default reactotron;
