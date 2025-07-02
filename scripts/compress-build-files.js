const { promisify } = require('util');
const { exec } = require('child_process');

// Promisify the exec function
const execAsync = promisify(exec);
const appName = process.argv[2];
async function compressAndRenameFiles() {
  let compressCommand;
  if (appName === 'web-app') {
    compressCommand = `gzip ./dist/apps/web-app/*.js`;
  } else if (appName === 'gandalf') {
    compressCommand = `gzip ./dist/apps/gandalf-web-app/assets/*.js`;
  } else if (appName === 'seller-hub-app') {
    compressCommand = `gzip ./dist/apps/seller-hub-app/assets/*.js ./dist/apps/seller-hub-app/registerSW.js`;
  } else {
    compressCommand = `gzip ./dist/apps/${appName}-web-app/*.js`;
  }

  try {
    // Execute compression command
    const compressResult = await execAsync(compressCommand);
    console.log('Compression Result:', compressResult.stdout);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Run the script
compressAndRenameFiles();
