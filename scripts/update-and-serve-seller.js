const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const allRemotes = [
  'commerce',
  'comms',
  'super_admin',
  'support',
  'turnover-schemes',
];

const envFiles = {
  qa: 'config/web/.env.seller.zono-digital.qa',
  prod: 'config/web/.env.seller.zono-digital.prod',
};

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
    ?.map((r) => r.trim()) || [];

const staticRemotes = allRemotes.filter((r) => !devRemotes.includes(r));

const shouldUpdate =
  !areArraysEqual(devRemotes, existingDevRemotes) ||
  !areArraysEqual(staticRemotes, existingSkipRemotes);

// 1. Update module-federation.manifest.json
try {
  execSync(
    `node scripts/update-remotes.js ${envArgs} ${
      devRemotesArg ? devRemotesArg : ''
    }`,
    {
      stdio: 'inherit',
    }
  );
  console.log('Updated module-federation.manifest.json');
} catch (error) {
  console.error('❌ Error updating remotes:', error);
}

if (shouldUpdate) {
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
    `NODE_OPTIONS=\"--max-old-space-size=16384\" npx env-cmd -f ${envFile} nx serve seller-web-app --configuration=development`,
    { stdio: 'inherit' }
  );
} catch (err) {
  console.error(`❌ Error serving:`, err);
}
