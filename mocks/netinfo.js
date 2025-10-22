// Mock for @react-native-community/netinfo
import moduleUtils from './module-mock';

const { createMockComponent } = moduleUtils;

// Create specific mock components for this module
const Component = createMockComponent('netinfo');

// Export components and utilities
export default Component;
export const otherExport = {};
