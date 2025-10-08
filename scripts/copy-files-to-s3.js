const { execSync } = require('child_process');
const invalidationIds = require('./invalidationIds.json');

// Retrieve command-line arguments
const env = process.argv[2];
let appName = process.argv[3];
const pod = process.argv[4];
let invalidationId = invalidationIds[pod][env][appName];

// Define S3 bucket and region
let s3Domain;
if (pod === 'zono-digital') {
  s3Domain = 'zono.digital';
} else {
  s3Domain = 'beta.pharmconnect.com';
}

let s3Bucket = `s3://app-${env}.${s3Domain}`;
const region = 'ap-southeast-1';

if (appName === 'gandalf') {
  s3Bucket = s3Bucket + `/apps/signup`;
}

if (appName === 'chat-simulator-app') {
  s3Bucket = s3Bucket + `/apps/chat-simulator`;
}

if (appName === 'super_admin') {
  s3Bucket = s3Bucket + `/apps/super-admin`;
}

if (
  !['seller-web-app', 'gandalf', 'chat-simulator-app', 'super_admin'].includes(
    appName
  )
) {
  s3Bucket = s3Bucket + `/apps/${appName}`;
}

if (appName === 'web' && env === 'qa') {
  s3Bucket = `s3://stage.app.zono.money`;
  appName = '';
  invalidationId = 'E17GARU5VVYD71';
} else if (appName === 'web' && env === 'prod') {
  s3Bucket = `s3://app.zono.money`;
  appName = '';
  invalidationId = 'E13R5WA1R0NV16';
}

if (appName === 'seller-hub-app' && env === 'qa') {
  s3Bucket = `s3://stage.app.zono.money/seller`;
  appName = 'seller-hub-app';
  invalidationId = 'E27K3YZF80Q5LX';
} else if (appName === 'seller-hub-app' && env === 'prod') {
  s3Bucket = `s3://app.zono.money/seller`;
  appName = 'seller-hub-app';
  invalidationId = 'E3TYZII8GE4RBI';
}

// Define AWS CLI commands
let command1 = `aws s3 cp dist/apps/${appName}/ ${s3Bucket} \
  --cache-control max-age=0 \
  --recursive \
  --exclude '*.js' \
  --region ${region}`;

let command2 = `aws s3 cp dist/apps/${appName}/ ${s3Bucket} \
  --cache-control max-age=0 \
  --recursive \
  --exclude '*' \
  --include '*.js' \
  --region ${region} \
  --content-encoding gzip`;

const command3 = `aws cloudfront create-invalidation \
  --distribution-id ${invalidationId} \
  --paths "/*"`;

if (appName === '') {
  // Modify commands for web app case
  command1 = `aws s3 cp dist/apps/web-app/ ${s3Bucket} \
    --cache-control max-age=0 \
    --recursive \
    --exclude '*.js' \
    --region ${region}`;

  command2 = `aws s3 cp dist/apps/web-app/ ${s3Bucket} \
    --cache-control max-age=0 \
    --recursive \
    --exclude '*' \
    --include '*.js' \
    --region ${region} \
    --content-encoding gzip`;
}

let command4 = '';

if (appName === 'seller-hub-app') {
  // Modify commands for web app case
  command1 = `aws s3 cp dist/apps/seller-hub-app/ ${s3Bucket} \
    --cache-control max-age=0 \
    --recursive \
    --exclude '*.js' \
    --region ${region}`;

  command2 = `aws s3 cp dist/apps/seller-hub-app/ ${s3Bucket} \
    --cache-control max-age=0 \
    --recursive \
    --exclude '*' \
    --include '*.js' \
    --region ${region} \
    --content-encoding gzip`;

  command4 = `aws s3 cp dist/apps/seller-hub-app/index.html ${s3Bucket} \
    --cache-control "no-cache, no-store, must-revalidate" \
    --content-type text/html \
    --region ${region}`;
}

if (appName === 'chat-simulator-app') {
  command1 = `aws s3 cp dist/apps/chat-simulator-app/ ${s3Bucket} \
    --cache-control max-age=0 \
    --recursive \
    --exclude '*.js' \
    --region ${region}`;

  command2 = `aws s3 cp dist/apps/chat-simulator-app/ ${s3Bucket} \
    --cache-control max-age=0 \
    --recursive \
    --exclude '*' \
    --include '*.js' \
    --region ${region} \
    --content-encoding gzip`;
}

try {
  // Execute the first command
  execSync(command1, { stdio: 'inherit' });

  // Execute the second command
  execSync(command2, { stdio: 'inherit' });

  // Execute the third command
  execSync(command3, { stdio: 'inherit' });

  // Execute the fourth command
  if (command4.length > 0) execSync(command4, { stdio: 'inherit' });

  // Display success message
  console.log('Upload and invalidation completed successfully.');
} catch (error) {
  // Display error message on failure
  console.error('Error during upload or invalidation:', error.message);
}
