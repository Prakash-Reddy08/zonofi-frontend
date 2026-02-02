const path = require('path');

module.exports = (root) => {
  return {
    // Core
    'react-native$': 'react-native-web',
    'react-native-linear-gradient': 'react-native-web-linear-gradient',
    'react-native-localization': 'react-localization',
    'react-native-maps': 'react-native-web-maps',
    'victory-native': 'victory',

    'react-native-vector-icons/MaterialCommunityIcons': path.resolve(
      root,
      'mocks/react-native-vector-icons.js'
    ),
    'react-native-vector-icons': path.resolve(
      root,
      'mocks/react-native-vector-icons.js'
    ),

    '@expo/vector-icons/MaterialCommunityIcons$': path.resolve(
      root,
      'mocks/react-native-vector-icons/MaterialCommunityIcons.js'
    ),
    '@react-native-vector-icons/material-design-icons$': path.resolve(
      root,
      'mocks/react-native-vector-icons/MaterialIcons.js'
    ),
    '@react-native-vector-icons/material-community-icons$': path.resolve(
      root,
      'mocks/react-native-vector-icons/MaterialCommunityIcons.js'
    ),
    '@react-native-vector-icons/MaterialCommunityIcons$': path.resolve(
      root,
      'mocks/react-native-vector-icons/MaterialCommunityIcons.js'
    ),
    '@react-native-vector-icons/fontawesome$': path.resolve(
      root,
      'mocks/react-native-vector-icons/FontAwesome5.js'
    ),
    '@react-native-vector-icons/ionicons$': path.resolve(
      root,
      'mocks/react-native-vector-icons/Ionicons.js'
    ),

    // Async storage
    '@react-native-async-storage/async-storage$': path.resolve(
      root,
      'mocks/async-storage.js'
    ),

    // Safe area
    'react-native-safe-area-context$': path.resolve(
      root,
      'mocks/react-native-safe-area-context.js'
    ),

    // Reanimated
    'react-native-reanimated$': path.resolve(
      root,
      'mocks/react-native-reanimated.js'
    ),

    // Gesture handler
    'react-native-gesture-handler$': path.resolve(
      root,
      'mocks/react-native-gesture-handler.js'
    ),

    // SVG
    'react-native-svg$': path.resolve(root, 'mocks/react-native-svg.js'),

    '@react-native-clipboard/clipboard$': path.resolve(
      root,
      'mocks/clipboard.js'
    ),

    'react-native-blob-util$': path.resolve(
      root,
      'mocks/react-native-blob-util.js'
    ),

    'reactotron-react-native$': path.resolve(root, 'mocks/reactotron.js'),

    // Easy icon
    'react-native-easy-icon$': path.resolve(
      root,
      'mocks/react-native-easy-icon.js'
    ),
  };
};
