// Mock for react-native-reanimated
import moduleUtils from './module-mock';

const { createMockComponent } = moduleUtils;

// Create specific mock components for this module
const Component = createMockComponent('react-native-reanimated');

// Export components and utilities
export default Component;
export const otherExport = {};
