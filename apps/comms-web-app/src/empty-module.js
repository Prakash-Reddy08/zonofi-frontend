// This file provides mock implementations for React Native components
// to allow the web app to build without errors

const emptyComponent = () => null;
const emptyObject = {};
const emptyFunction = () => {};

// Mock for codegenNativeComponent
export function codegenNativeComponent(componentName) {
  return componentName;
}

// React Navigation Context exports
export const NavigationContext = { Provider: emptyComponent, Consumer: emptyComponent };
export const NavigationRouteContext = { Provider: emptyComponent, Consumer: emptyComponent };
export const NavigationStateContext = { Provider: emptyComponent, Consumer: emptyComponent };
export const SafeAreaFrameContext = { Provider: emptyComponent, Consumer: emptyComponent };
export const SafeAreaInsetsContext = { Provider: emptyComponent, Consumer: emptyComponent };
export const SafeAreaContext = { Provider: emptyComponent, Consumer: emptyComponent };
export const SafeAreaProvider = emptyComponent;
export const initialWindowMetrics = { 
  frame: { x: 0, y: 0, width: 0, height: 0 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 }
};
export const useNavigationState = emptyFunction;
export const useFocusEffect = emptyFunction;
export const useIsFocused = () => false;
export const useScrollToTop = emptyFunction;
export const useSafeAreaInsets = () => ({ top: 0, right: 0, bottom: 0, left: 0 });
export const useSafeAreaFrame = () => ({ x: 0, y: 0, width: 0, height: 0 });
export const useTheme = () => ({ colors: {}, dark: false });
export const useLinkTo = () => emptyFunction;
export const useLinkProps = () => ({ href: '#', onPress: emptyFunction });
export const useLinkBuilder = () => (path) => `#${path}`;
export const CommonActions = {
  navigate: () => ({ type: 'NAVIGATE', payload: {} }),
  reset: () => ({ type: 'RESET', payload: {} }),
  goBack: () => ({ type: 'GO_BACK' }),
  setParams: () => ({ type: 'SET_PARAMS', payload: {} })
};
export const DrawerActions = {
  openDrawer: () => ({ type: 'OPEN_DRAWER' }),
  closeDrawer: () => ({ type: 'CLOSE_DRAWER' }),
  toggleDrawer: () => ({ type: 'TOGGLE_DRAWER' })
};

// React Navigation Drawer exports
export const DrawerContentScrollView = emptyComponent;
export const DrawerItem = emptyComponent;
export const DrawerItemList = emptyComponent;
export const createDrawerNavigator = () => ({
  Navigator: emptyComponent,
  Screen: emptyComponent,
});

// React Native Gesture Handler exports
export const PinchGestureHandler = emptyComponent;
export const TapGestureHandler = emptyComponent;
export const PanGestureHandler = emptyComponent;
export const GestureHandlerRootView = emptyComponent;
export const State = { ACTIVE: 'ACTIVE', END: 'END' };
export const GestureDetector = emptyComponent;
export const Gesture = {
  Pan: () => ({ onUpdate: () => ({}) }),
  Pinch: () => ({ onUpdate: () => ({}) }),
  Tap: () => ({ onEnd: () => ({}) }),
};

// Mock common React Native components and APIs
export const View = emptyComponent;
export const Text = emptyComponent;
export const Image = emptyComponent;
export const ScrollView = emptyComponent;
export const FlatList = emptyComponent;
export const TouchableOpacity = emptyComponent;
export const KeyboardAwareScrollView = emptyComponent;
export const KeyboardAwareInterface = {};
export const withDecay = emptyFunction;
export const WithDecayConfig = {};

// SVG components
export const Svg = emptyComponent;
export const Circle = emptyComponent;
export const Rect = emptyComponent;
export const Path = emptyComponent;
export const G = emptyComponent;
export const Defs = emptyComponent;
export const LinearGradient = emptyComponent;
export const Stop = emptyComponent;

// React Native Utilities
export const StyleSheet = {
  create: (styles) => styles,
  flatten: (styles) => styles,
};

// Shimmer placeholder mock
export const createShimmerPlaceholder = (component) => {
  const ShimmerComponent = (props) => {
    // Return the original component or a div for web
    return component ? component(props) : null;
  };
  ShimmerComponent.displayName = 'ShimmerPlaceholder';
  return ShimmerComponent;
};

// Code input field mock (commonly used for OTP/PIN inputs)
export const CodeField = emptyComponent;

// Cursor mock (commonly used for text input cursor styling)
export const Cursor = emptyComponent;

export const useBlurOnFulfill = emptyFunction;
export const useClearByFocusCell = emptyFunction;

export const Animated = {
  View: emptyComponent,
  createAnimatedComponent: (component) => component,
  timing: emptyFunction,
  spring: emptyFunction,
  Value: function() { return { interpolate: emptyFunction }; },
};

export const Dimensions = {
  get: () => ({ width: 0, height: 0 }),
};

export const Platform = {
  OS: 'web',
  select: (obj) => obj.web || obj.default || emptyObject,
};

// For react-native-svg
export const RNSVGSvgViewManager = {};
export const RNSVGPathManager = {};
export const RNSVGCircleManager = {};
export const RNSVGRectManager = {};

// For React Navigation
// export const createDrawerNavigator = () => ({
//   Navigator: emptyComponent,
//   Screen: emptyComponent,
// });

export const useNavigation = () => ({
  navigate: emptyFunction,
  goBack: emptyFunction,
  setOptions: emptyFunction,
});

export const useRoute = () => ({
  params: {},
});

export const NavigationContainer = emptyComponent;

// For react-native-screens
export const Screen = emptyComponent;
export const ScreenContainer = emptyComponent;
export const ScreenStack = emptyComponent;
export const ScreenStackHeaderConfig = emptyComponent;

// Add these exports for react-native-vector-icons
export const createIconSet = () => {
  const EmptyComponent = () => null;
  EmptyComponent.Button = () => null;
  return EmptyComponent;
};

export const createIconSetFromFontello = () => {
  const EmptyComponent = () => null;
  EmptyComponent.Button = () => null;
  return EmptyComponent;
};

export const createMultiStyleIconSet = () => {
  const EmptyComponent = () => null;
  EmptyComponent.Button = () => null;
  return EmptyComponent;
};

export const createIconButtonComponent = () => {
  return () => null;
};

// Export common icon sets
export const AntDesign = () => null;
export const Entypo = () => null;
export const EvilIcons = () => null;
export const Feather = () => null;
export const FontAwesome = () => null;
export const FontAwesome5 = () => null;
export const Fontisto = () => null;
export const Foundation = () => null;
export const Ionicons = () => null;
export const MaterialCommunityIcons = () => null;
export const MaterialIcons = () => null;
export const Octicons = () => null;
export const SimpleLineIcons = () => null;
export const Zocial = () => null;

// Add Button components to each icon set
AntDesign.Button = () => null;
Entypo.Button = () => null;
EvilIcons.Button = () => null;
Feather.Button = () => null;
FontAwesome.Button = () => null;
FontAwesome5.Button = () => null;
Fontisto.Button = () => null;
Foundation.Button = () => null;
Ionicons.Button = () => null;
MaterialCommunityIcons.Button = () => null;
MaterialIcons.Button = () => null;
Octicons.Button = () => null;
SimpleLineIcons.Button = () => null;
Zocial.Button = () => null;

// Keep only one default export at the end
const EmptyDefault = () => null;
EmptyDefault.Button = () => null;

const iconSets = {
  AntDesign,
  Entypo,
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  Fontisto,
  Foundation,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
  SimpleLineIcons,
  Zocial
};

Object.entries(iconSets).forEach(([name, component]) => {
  component.displayName = name;
  component.Button = () => null;

  // Ensure ESM compatibility for imports like `import MaterialCommunityIcons from ...`
  Object.defineProperty(component, '__esModule', { value: true });
  Object.defineProperty(component, 'default', { value: component });
});

// React Native Animatable mocks
export const initializeRegistryWithDefinitions = emptyFunction;
export const createAnimatableComponent = (component) => component;
export const registerAnimation = emptyFunction;

// Animatable object with all required methods
export const animatable = {
  initializeRegistryWithDefinitions: emptyFunction,
  createAnimatableComponent: (component) => component,
  registerAnimation: emptyFunction,
  View: emptyComponent,
  Text: emptyComponent,
  Image: emptyComponent,
};

// React Native Modal mocks
export const Modal = emptyComponent;

export default EmptyDefault; 