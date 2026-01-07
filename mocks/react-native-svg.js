// Mock for react-native-svg
import moduleUtils from './module-mock';

const { createMockComponent } = moduleUtils;

// Create specific mock components for this module
const Component = createMockComponent('react-native-svg');

const Mock = () => createMockComponent('react-native-svg');

// Common SVG primitives
export const Svg = Mock;
export const Circle = Mock;
export const Rect = Mock;
export const Path = Mock;
export const G = Mock;
export const Defs = Mock;
export const ClipPath = Mock;
export const LinearGradient = Mock;
export const Stop = Mock;
export const Polygon = Mock;
export const Polyline = Mock;
export const Ellipse = Mock;
export const Line = Mock;
export const Use = Mock;
export const Symbol = Mock;
export const Text = Mock;
export const TSpan = Mock;

// Export components and utilities
export default Component;
export const otherExport = {};
