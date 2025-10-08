// Mock for react-native-gesture-handler
import moduleUtils from './module-mock';

const { createMockComponent } = moduleUtils;

// Create specific mock components for this module
const Component = createMockComponent('react-native-gesture-handler');

// Export components and utilities
export default Component;
export const otherExport = {};
