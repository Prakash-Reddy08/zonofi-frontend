#!/usr/bin/env node
/**
 * This script helps identify and create mocks for React Native modules
 * causing issues in a web environment.
 */

const fs = require('fs');
const path = require('path');

// Path constants
const MOCKS_DIR = path.resolve(__dirname, '../mocks');
const VITE_CONFIG_PATH = path.resolve(
  __dirname,
  '../apps/chat-simulator-app/vite.config.ts'
);

// Ensure mocks directory exists
if (!fs.existsSync(MOCKS_DIR)) {
  fs.mkdirSync(MOCKS_DIR, { recursive: true });
  console.log('Created mocks directory:', MOCKS_DIR);
}

// List of React Native modules to mock (add more as needed)
const modulesToMock = [
  'react-native-blob-util',
  'react-native-linear-gradient',
  'react-native-fast-image',
  'react-native-svg',
  'react-native-gesture-handler',
  'react-native-reanimated',
  'react-native-safe-area-context',
  '@react-native-async-storage/async-storage',
  '@react-native-community/netinfo',
  'react-native-device-info',
  'react-native-permissions',
];

// Template for creating mock files
const createSimpleMockTemplate = (moduleName) => `// Mock for ${moduleName}
import moduleUtils from './module-mock';

const { createMockComponent } = moduleUtils;

// Create specific mock components for this module
const Component = createMockComponent('${moduleName.split('/').pop()}');

// Export components and utilities
export default Component;
export const otherExport = {};
`;

// Create mock files for each module
modulesToMock.forEach((moduleName) => {
  const mockFilePath = path.join(
    MOCKS_DIR,
    `${moduleName.split('/').pop()}.js`
  );

  // Skip if the mock already exists
  if (fs.existsSync(mockFilePath)) {
    console.log(`Mock for ${moduleName} already exists at ${mockFilePath}`);
    return;
  }

  try {
    fs.writeFileSync(mockFilePath, createSimpleMockTemplate(moduleName));
    console.log(`Created mock for ${moduleName} at ${mockFilePath}`);
  } catch (error) {
    console.error(`Error creating mock for ${moduleName}:`, error);
  }
});

// Update vite.config.ts with aliases
try {
  let viteConfigContent = fs.readFileSync(VITE_CONFIG_PATH, 'utf8');

  // Check if we need to add aliases
  if (!viteConfigContent.includes('alias: {')) {
    console.error(
      'Vite config does not contain aliases section. Please update manually.'
    );
    process.exit(1);
  }

  // Generate alias entries
  const aliasEntries = modulesToMock
    .map(
      (moduleName) =>
        `      '${moduleName}': '/home/vinayjampana/Projects/zonofi/mocks/${moduleName
          .split('/')
          .pop()}.js',`
    )
    .join('\n');

  // Find position to insert
  const aliasPosition =
    viteConfigContent.indexOf('alias: {') + 'alias: {'.length;

  // Check if aliases are already added
  const existingAliases = modulesToMock.filter((moduleName) =>
    viteConfigContent.includes(`'${moduleName}'`)
  );

  if (existingAliases.length === modulesToMock.length) {
    console.log('All aliases already added to vite.config.ts');
  } else {
    // Filter out already added aliases
    const newAliasEntries = modulesToMock
      .filter((moduleName) => !viteConfigContent.includes(`'${moduleName}'`))
      .map(
        (moduleName) =>
          `      '${moduleName}': '/home/vinayjampana/Projects/zonofi/mocks/${moduleName
            .split('/')
            .pop()}.js',`
      )
      .join('\n');

    // Insert new aliases
    if (newAliasEntries) {
      const newViteConfigContent =
        viteConfigContent.slice(0, aliasPosition) +
        '\n' +
        newAliasEntries +
        viteConfigContent.slice(aliasPosition);

      fs.writeFileSync(VITE_CONFIG_PATH, newViteConfigContent);
      console.log('Updated vite.config.ts with new aliases');
    }
  }

  console.log('All mocks created and configured successfully!');
} catch (error) {
  console.error('Error updating vite.config.ts:', error);
}
