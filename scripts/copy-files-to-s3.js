const { execSync } = require('child_process');
const invalidationIds = require('./invalidationIds.json');

// Retrieve command-line arguments
const env = process.argv[2];
const appName = process.argv[3];
const pod = process.argv[4];
const invalidationId = invalidationIds[pod][env][appName];

// Define S3 bucket and region
let s3Domain;
if (pod === 'zono-digital') {
  s3Domain = 'zono.digital';
} else {
  s3Domain = 'beta.pharmconnect.com';
}

let s3Bucket = `s3://app-${env}.${s3Domain}`;
const region = 'ap-southeast-1';


if (appName !== 'seller') {
  s3Bucket = s3Bucket + `/apps/${appName}`;
}

// Define AWS CLI commands
const command1 = `aws s3 cp dist/apps/${appName}-web-app/ ${s3Bucket} \
  --cache-control max-age=0 \
  --recursive \
  --exclude '*.js' \
  --region ${region}`;

const command2 = `aws s3 cp dist/apps/${appName}-web-app/ ${s3Bucket} \
  --cache-control max-age=0 \
  --recursive \
  --exclude '*' \
  --include '*.js' \
  --region ${region} \
  --content-encoding gzip`;

const command3 = `aws cloudfront create-invalidation \
  --distribution-id ${invalidationId} \
  --paths "/*"`;

try {
  // Execute the first command
  execSync(command1, { stdio: 'inherit' });

  // Execute the second command
  execSync(command2, { stdio: 'inherit' });

  // Execute the third command
  execSync(command3, { stdio: 'inherit' });

  // Display success message
  console.log('Upload and invalidation completed successfully.');
} catch (error) {
  // Display error message on failure
  console.error('Error during upload or invalidation:', error.message);
}
