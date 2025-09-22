// Mock for react-native-safe-area-context
import moduleUtils from './module-mock';

const { createMockComponent } = moduleUtils;

// Create specific mock components for this module
const Component = createMockComponent('react-native-safe-area-context');

// Export components and utilities
export default Component;
export const otherExport = {};
