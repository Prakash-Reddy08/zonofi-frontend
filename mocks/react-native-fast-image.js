// Mock for react-native-fast-image
import moduleUtils from './module-mock';

const { createMockComponent } = moduleUtils;

// Create specific mock components for this module
const Component = createMockComponent('react-native-fast-image');

// Export components and utilities
export default Component;
export const otherExport = {};
