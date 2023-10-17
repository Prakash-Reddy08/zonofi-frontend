const fs = require('fs');
const path = require('path');

// Define the path to the app directory where the app's package.json is located
const appDirectory = './apps/zono-mobile-app'; // Update with your app's directory

// Read the app's package.json file
const appPackageJsonPath = path.join(appDirectory, 'package.json');
const appPackageJson = require(appPackageJsonPath);

// Read the main package.json file
const mainPackageJsonPath = './package.json';
const mainPackageJson = require(mainPackageJsonPath);

const dependenciesToUpdate = { ...appPackageJson.dependencies };

// Update dependencies
Object.keys(dependenciesToUpdate).forEach((dependencyName) => {
  if (appPackageJson.dependencies[dependencyName]) {
    const installedVersion = mainPackageJson.dependencies[dependencyName];
    dependenciesToUpdate[dependencyName] = installedVersion;
  }
});

// Update the main package.json with the specific versions
appPackageJson.dependencies = dependenciesToUpdate;

// Write the modified main package.json back to the file
fs.writeFileSync(appPackageJson, JSON.stringify(appPackageJson, null, 2));

console.log('Dependencies in main package.json updated.');

// Optionally, you can log or perform other actions as needed.
