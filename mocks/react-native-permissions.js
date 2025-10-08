// Mock for react-native-permissions
import moduleUtils from './module-mock';

const { createMockComponent } = moduleUtils;

// Create specific mock components for this module
const Component = createMockComponent('react-native-permissions');

// Export components and utilities
export default Component;
export const otherExport = {};
