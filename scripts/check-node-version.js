#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function getRequiredNodeVersion() {
  const nvmrcPath = path.resolve(process.cwd(), '.nvmrc');
  if (!fs.existsSync(nvmrcPath)) return null;
  return fs.readFileSync(nvmrcPath, 'utf8').trim().replace(/^v/, '');
}

function getCurrentNodeVersion() {
  return process.versions.node; // e.g. "18.20.2"
}

function main() {
  const required = getRequiredNodeVersion();
  if (!required) {
    console.log('ℹ️  No .nvmrc found, skipping Node.js version check.');
    return;
  }

  const current = getCurrentNodeVersion();

  if (current !== required) {
    console.error('❌ Wrong Node.js version!');
    console.error(`   Required: v${required}`);
    console.error(`   Current: v${current}`);
    console.error('');
    console.error('👉 Please run `nvm use` (or install the correct version).');
    process.exit(1);
  } else {
    console.log(`✅ Node.js version v${current} matches .nvmrc`);
  }
}

main();
