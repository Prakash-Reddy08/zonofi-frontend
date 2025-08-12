const fs = require('fs');
const path = require('path');
const https = require('https');

const BUILD_DIR = 'dist/apps/zo-sync-electron'; // Your build folder
const PACKAGE_JSON_PATH = 'package.json'; // Existing package.json

// Recursively get all .js files
function getJsFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir, { withFileTypes: true });

  for (const file of list) {
    const fullPath = path.join(dir, file.name);
    if (file.isDirectory()) {
      results = results.concat(getJsFiles(fullPath));
    } else if (file.isFile() && file.name.endsWith('.js')) {
      results.push(fullPath);
    }
  }
  return results;
}

// Fetch latest version of a package from npm
function getLatestVersion(pkgName) {
  return new Promise((resolve) => {
    https
      .get(`https://registry.npmjs.org/${pkgName}/latest`, (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            const json = JSON.parse(data);
            resolve(json.version || 'latest');
          } catch {
            resolve('latest');
          }
        });
      })
      .on('error', () => resolve('latest'));
  });
}

async function updatePackageJsonFromBuild() {
  // Load existing package.json
  const pkgJson = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, 'utf-8'));

  // Ensure deps objects exist
  pkgJson.dependencies = pkgJson.dependencies || {};
  pkgJson.devDependencies = pkgJson.devDependencies || {};

  // Scan built files for imports
  const files = getJsFiles(BUILD_DIR);
  const deps = new Set();
  const importExportRegex = /\b(?:import|require)\s*\(?['"]([^'"]+)['"]\)?/g;

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf-8');
    let match;
    while ((match = importExportRegex.exec(content)) !== null) {
      const pkgName = match[1];
      if (!pkgName.startsWith('.') && !pkgName.startsWith('/')) {
        deps.add(pkgName);
      }
    }
  }

  console.log(`Found ${deps.size} dependencies. Fetching latest versions...`);

  // Update dependencies
  for (const dep of deps) {
    const version = await getLatestVersion(dep);
    if (dep === 'electron') {
      pkgJson.devDependencies[dep] = version;
    } else {
      pkgJson.dependencies[dep] = version;
    }
  }

  // Save updated package.json
  fs.writeFileSync(PACKAGE_JSON_PATH, JSON.stringify(pkgJson, null, 2));
  console.log(`Updated ${PACKAGE_JSON_PATH} with ${deps.size} dependencies.`);
}

updatePackageJsonFromBuild();
