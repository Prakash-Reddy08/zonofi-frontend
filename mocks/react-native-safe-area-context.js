// Mock for react-native-safe-area-context
import React from 'react';

// Mock SafeAreaProvider component
export const SafeAreaProvider = ({ children, ...props }) => {
  return React.createElement('div', props, children);
};

// Mock SafeAreaConsumer component
export const SafeAreaConsumer = ({ children }) => {
  const insets = {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  };
  return children(insets);
};

// Mock SafeAreaView component
export const SafeAreaView = ({ children, ...props }) => {
  return React.createElement('div', props, children);
};

// Mock useSafeAreaInsets hook
export const useSafeAreaInsets = () => ({
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
});

// Mock useSafeAreaFrame hook
export const useSafeAreaFrame = () => ({
  x: 0,
  y: 0,
  width: window.innerWidth || 0,
  height: window.innerHeight || 0,
});

// Mock initialWindowMetrics
export const initialWindowMetrics = {
  insets: {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  frame: {
    x: 0,
    y: 0,
    width: window.innerWidth || 0,
    height: window.innerHeight || 0,
  },
};

// Mock SafeAreaInsetsContext
export const SafeAreaInsetsContext = React.createContext({
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
});

// Mock SafeAreaFrameContext
export const SafeAreaFrameContext = React.createContext({
  x: 0,
  y: 0,
  width: window.innerWidth || 0,
  height: window.innerHeight || 0,
});

// Mock withSafeAreaInsets HOC
export const withSafeAreaInsets = (Component) => {
  const WithSafeAreaInsets = (props) => {
    const insets = useSafeAreaInsets();
    return React.createElement(Component, { ...props, insets });
  };
  WithSafeAreaInsets.displayName = `withSafeAreaInsets(${
    Component.displayName || Component.name || 'Component'
  })`;
  return WithSafeAreaInsets;
};

// Default export
export default {
  SafeAreaProvider,
  SafeAreaConsumer,
  SafeAreaView,
  useSafeAreaInsets,
  useSafeAreaFrame,
  initialWindowMetrics,
  SafeAreaInsetsContext,
  SafeAreaFrameContext,
  withSafeAreaInsets,
};
