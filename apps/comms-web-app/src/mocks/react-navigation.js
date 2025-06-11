// Mock implementation for React Navigation
export const createNavigatorFactory = () => () => null;
export const useNavigation = () => ({
  navigate: () => {},
  goBack: () => {},
  setOptions: () => {},
  dispatch: () => {},
  addListener: () => ({ remove: () => {} }),
  isFocused: () => true,
});

export const useRoute = () => ({
  params: {},
  name: '',
  key: '',
});

export const useIsFocused = () => true;

// Add getDefaultHeaderHeight function
export const getDefaultHeaderHeight = (dimensions, statusBarHeight, stackPresentation) => {
  return 56; // Default header height in most mobile apps
};

// Add other commonly used exports
export const Header = () => null;
export const HeaderTitle = () => null;
export const HeaderBackButton = () => null;
export const HeaderBackground = () => null;

export default {
  createNavigatorFactory,
  useNavigation,
  useRoute,
  useIsFocused,
  getDefaultHeaderHeight,
  Header,
  HeaderTitle,
  HeaderBackButton,
  HeaderBackground,
}; 