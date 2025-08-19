const { promisify } = require('util');
const { exec } = require('child_process');
const execAsync = promisify(exec);

const appName = process.argv[2];

if (!appName) {
  console.error('❌ Please provide the app name as an argument.');
  process.exit(1);
}

async function compressAndRenameFiles() {
  let compressCommand;

  switch (appName) {
    case 'web-app':
      compressCommand = `gzip ./dist/apps/web-app/*.js`;
      break;

    case 'gandalf':
      compressCommand = `gzip ./dist/apps/gandalf-web-app/assets/*.js`;
      break;

    case 'chat-simulator-app':
      compressCommand = [
        `gzip "./dist/apps/chat-simulator-app/*.js"`,
        `gzip "./dist/apps/chat-simulator-app/assets/*.js"`,
      ].join(' && ');
      break;

    case 'seller-hub-app':
      compressCommand = [
        `gzip "./dist/apps/seller-hub-app/assets/*.js"`,
        `gzip "./dist/apps/seller-hub-app/registerSW.js"`,
        `gzip "./dist/apps/seller-hub-app/sw.js"`,
        `gzip "./dist/apps/seller-hub-app/workbox-*.js"`,
      ].join(' && ');
      break;

    default:
      compressCommand = `gzip ./dist/apps/${appName}-web-app/*.js`;
      break;
  }

  try {
    console.log(`📦 Compressing files for "${appName}"...`);
    const { stdout, stderr } = await execAsync(compressCommand, {
      shell: '/bin/sh',
    });

    if (stdout) console.log(stdout.trim());
    if (stderr) console.warn(stderr.trim());

    console.log(`✅ Compression complete for "${appName}".`);
  } catch (error) {
    console.error(`❌ Compression failed: ${error.message}`);
  }
}

compressAndRenameFiles();
