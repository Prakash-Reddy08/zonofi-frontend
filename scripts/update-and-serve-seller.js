const remotes = require('./remotes.json');

const envFiles = {
  qa: 'config/web/.env.seller.zono-digital.qa',
  prod: 'config/web/.env.seller.zono-digital.prod',
};

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const args = process.argv.slice(2);

const projectJsonPath = path.resolve(
  __dirname,
  '../apps/seller-web-app/project.json'
);
const projectJsonRaw = fs.readFileSync(projectJsonPath, 'utf-8');
const projectJson = JSON.parse(projectJsonRaw);

// Get existing values
const existingDevRemotes = projectJson.targets.serve.options.devRemotes || [];
const existingSkipRemotes = projectJson.targets.serve.options.skipRemotes || [];

// Compare arrays regardless of order
const areArraysEqual = (a, b) =>
  a.length === b.length && a.every((val) => b.includes(val));

const envArgs = args.find((x) => x.startsWith('--env'));
const env = envArgs.slice(envArgs.indexOf('--env=') + '--env='.length);

const devRemotesArg = args.find((x) => x.startsWith('--devRemotes'));

const devRemotes =
  devRemotesArg
    ?.slice(devRemotesArg?.indexOf('--devRemotes=') + '--devRemotes='.length)
    ?.split(',')
    ?.map((r) => r.trim())
    .filter((x) => x.length !== 0) || [];

const allRemotes = [
  'commerce-web-app',
  'comms-web-app',
  'super-admin-web-app',
  'support-web-app',
];

const staticRemotes = allRemotes.filter((r) => !devRemotes.includes(r));

const shouldUpdate =
  !areArraysEqual(devRemotes, existingDevRemotes) ||
  !areArraysEqual(staticRemotes, existingSkipRemotes);

// 1. Update remotes-map.ts
const remotesMapPath = path.resolve(
  __dirname,
  '../apps/seller-web-app/remotes-map.json'
);

const getHostUrl = (CDN) => {
  return `https://${CDN}.cloudfront.net/remoteEntry.js`;
};

const getLocalhostUrl = (port) => {
  return `http://localhost:${port}/remoteEntry.js`;
};

const generateRemotesMapContent = () => {
  const remotesMap = {};

  // Add dev remotes
  for (const remote of devRemotes) {
    remotesMap[remote] = getLocalhostUrl(remotes['localhost'][remote]);
  }

  // Add static remotes
  for (const remote of staticRemotes) {
    remotesMap[remote] = getHostUrl(remotes[env][remote]);
  }

  // Pretty-print the object like a JSON file (2-space indentation)
  return JSON.stringify(remotesMap, null, 2);
};

if (shouldUpdate) {
  fs.writeFileSync(remotesMapPath, generateRemotesMapContent());
  console.log(
    `Updated remotes-map.ts with devRemotes: ${devRemotes.join(', ')}`
  );

  // 2. Update host/project.json serve target
  projectJson.targets.serve.options.devRemotes = devRemotes;
  projectJson.targets.serve.options.skipRemotes = staticRemotes;

  fs.writeFileSync(projectJsonPath, JSON.stringify(projectJson, null, 2));
  console.log(
    `Updated project.json serve target with devRemotes and skipRemotes`
  );

  // --- Run nx reset ---
  try {
    console.log('🔁 Running nx reset...');
    execSync('npx nx reset', { stdio: 'inherit' });
  } catch (err) {
    console.error('❌ Error running nx reset:', err);
  }
}
const envFile = envFiles[env];

// --- Run nx serve ---
try {
  console.log(`🚀 Serving ${env}...`);
  execSync(
    `NODE_OPTIONS=\"--max-old-space-size=28000\" npx env-cmd -f ${envFile} nx serve seller-web-app --configuration=development`,
    { stdio: 'inherit' }
  );
} catch (err) {
  console.error(`❌ Error serving:`, err);
}
