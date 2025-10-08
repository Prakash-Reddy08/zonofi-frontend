// Mock for react-native
import * as ReactNativeWeb from 'react-native-web';

// Re-export react-native-web as the default export
export default {
  ...ReactNativeWeb,
  // Add any specific mocks for components/APIs not in react-native-web
  NativeModules: {
    ...ReactNativeWeb.NativeModules,
    RNFetchBlob: {
      DocumentDir: () => '',
      CacheDir: () => '',
    },
  },
};

// Export individual components/APIs
export const {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Platform,
  Dimensions,
  ScrollView,
  // Add other components as needed
} = ReactNativeWeb;
