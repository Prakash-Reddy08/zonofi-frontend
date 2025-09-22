// scripts/compress-build-files.js
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const glob = require('glob');

const appName = process.argv[2];

if (!appName) {
  console.error('❌ Please provide the app name as an argument.');
  process.exit(1);
}

console.log(`📦 Compressing files for "${appName}"...`);

// Define patterns based on app
let patterns = [];

switch (appName) {
  case 'web-app':
    patterns = [`./dist/apps/web-app/*.js`];
    break;
  case 'gandalf':
    patterns = [`./dist/apps/gandalf-web-app/assets/*.js`];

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

  case 'seller-hub-app':
    patterns = [
      `./dist/apps/seller-hub-app/assets/*.js`,
      `./dist/apps/seller-hub-app/*.js`,
    ];
    break;

  default:
    patterns = [`./dist/apps/${appName}-web-app/*.js`];
    break;
}

// Utility to gzip → .gz file
function gzipFile(file) {
  return new Promise((resolve, reject) => {
    const dest = `${file}.gz`;

    const input = fs.createReadStream(file);
    const output = fs.createWriteStream(dest);
    const gzip = zlib.createGzip();

    input
      .pipe(gzip)
      .pipe(output)
      .on('finish', () => {
        try {
          fs.unlinkSync(file); // delete original file
          console.log(
            `✅ Compressed & deleted: ${path.relative(
              '.',
              file
            )} → ${path.basename(dest)}`
          );
          resolve();
        } catch (err) {
          reject(`Failed to delete ${file}: ${err.message}`);
        }
      })
      .on('error', reject);
  });
}

async function compressFiles() {
  let allFiles = [];

  // expand patterns
  for (const pattern of patterns) {
    const files = glob.sync(pattern);
    if (files.length === 0) {
      console.warn(`⚠️ No matches for pattern: ${pattern}`);
    }
    allFiles.push(...files);
  }

  // compress sequentially
  for (const file of allFiles) {
    try {
      await gzipFile(file);
    } catch (e) {
      console.error(`❌ Failed to compress ${file}:`, e);
    }
  }

  console.log(`🎉 Compression complete for "${appName}".`);
}

compressFiles();
