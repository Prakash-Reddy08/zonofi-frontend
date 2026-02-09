const { execSync } = require('child_process');

const envFiles = {
  qa: 'config/web/.env.seller.zono-digital.qa',
  prod: 'config/web/.env.seller.zono-digital.prod',
  local: 'config/web/.env.seller.zono-digital.local',
};

const args = process.argv.slice(2);

const envArgs = args.find((x) => x.startsWith('--env'));
const env = envArgs.slice(envArgs.indexOf('--env=') + '--env='.length);

const devRemotesArg = args.find((x) => x.startsWith('--devRemotes'));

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
