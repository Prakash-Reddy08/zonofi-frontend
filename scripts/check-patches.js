#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Read package.json
const packageJsonPath = path.join(__dirname, '..', 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

// Get all dependencies
const allDeps = {
  ...packageJson.dependencies,
  ...packageJson.devDependencies,
};

// Read patches directory
const patchesDir = path.join(__dirname, '..', 'patches');
if (!fs.existsSync(patchesDir)) {
  console.log('No patches directory found.');
  process.exit(0);
}

const patchFiles = fs.readdirSync(patchesDir);
let hasIssues = false;

console.log('🔍 Checking patch compatibility...\n');

patchFiles.forEach((patchFile) => {
  if (!patchFile.endsWith('.patch')) return;

  // Parse patch filename: @scope+package+version.patch or package+version.patch
  const match = patchFile.match(/^(@[^+]+\+)?([^+]+)\+(.+)\.patch$/);
  if (!match) return;

  const scope = match[1] ? match[1].slice(0, -1) : ''; // Remove trailing +
  const packageName = scope ? `${scope}/${match[2]}` : match[2];
  const patchVersion = match[3];

  const installedVersion = allDeps[packageName];

  if (!installedVersion) {
    console.log(
      `⚠️  Patch found for ${packageName} (likely a transitive dependency)`
    );
    return;
  }

  // Remove version prefixes (^, ~, etc.)
  const cleanInstalledVersion = installedVersion.replace(/^[^\d]*/, '');

  if (cleanInstalledVersion !== patchVersion) {
    console.log(`❌ Version mismatch for ${packageName}:`);
    console.log(`   Patch version: ${patchVersion}`);
    console.log(`   Package.json:  ${installedVersion}`);
    console.log(
      `   Fix: Change package.json to exact version "${patchVersion}"`
    );
    console.log('');
    hasIssues = true;
  } else {
    console.log(`✅ ${packageName} patch version matches`);
  }
});

if (hasIssues) {
  console.log(
    '\n❌ Patch version mismatches found. Please fix the versions above.'
  );
  process.exit(1);
} else {
  console.log('\n✅ All patches have matching versions!');
  process.exit(0);
}
