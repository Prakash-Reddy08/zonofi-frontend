const { execSync } = require('child_process');
const path = require('path');

const config = {
  endpoint: process.env.HASURA_ENDPOINT,
  headers: {
    'x-hasura-admin-secret': process.env.HASURA_ADMIN_SECRET,
  },
  adminSecret: process.env.HASURA_ADMIN_SECRET,
  output:
    process.env.OUTPUT_DIR ||
    'libs/seller/graph-ql-store/src/lib/graphql-generated',
};

// Validate required variables
if (!config.endpoint) {
  console.error('Error: HASURA_ENDPOINT is not set');
  console.log(
    'Set it in config/web/.env.seller.zono-digital.qa file or environment variable'
  );
  process.exit(1);
}

if (!config.adminSecret) {
  console.error('Error: HASURA_ADMIN_SECRET is not set');
  console.log('Set it in .env file or environment variable');
  process.exit(1);
}

console.log('Generating Hasura GraphQL client...');
console.log(`Endpoint: ${config.endpoint}`);
console.log(`Output: ${config.output}\n`);

const command = `npx --yes @genql/cli --endpoint '${config.endpoint}' --output '${config.output}' --header "x-hasura-admin-secret:${config.adminSecret}"`;

try {
  execSync(command, { stdio: 'inherit', shell: true });
  console.log('\nHasura client generated successfully!');
  console.log(`Generated files in: ${config.output}`);
} catch (error) {
  console.error('\nFailed to generate Hasura client');
  console.error('Error:', error.message);
  process.exit(1);
}
