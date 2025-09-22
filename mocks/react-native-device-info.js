// Mock for react-native-device-info
import moduleUtils from './module-mock';

const { createMockComponent } = moduleUtils;

// Create specific mock components for this module
const Component = createMockComponent('react-native-device-info');

// Export components and utilities
export default Component;
export const otherExport = {};
