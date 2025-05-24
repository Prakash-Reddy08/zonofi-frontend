// Polyfill for global object used by React Navigation
window.global = window;
window.process = window.process || {};
window.process.env = window.process.env || {};

// Add any other polyfills needed for React Native libraries 