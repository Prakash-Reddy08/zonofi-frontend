const fs = require('fs/promises');
const path = require('path');
const glob = require('glob');
const util = require('util');

const globAsync = util.promisify(glob);
const appName = process.argv[2];

if (!appName) {
  console.error('❌ Please provide the app name as an argument.');
  process.exit(1);
}

let directoryPath;
if (appName === 'web-app') {
  directoryPath = path.resolve('./dist/apps/web-app');
} else if (appName === 'gandalf') {
  directoryPath = path.resolve('./dist/apps/gandalf-web-app/assets');
} else if (appName === 'seller-hub-app') {
  directoryPath = path.resolve('./dist/apps/seller-hub-app/assets');
} else if (appName === 'chat-simulator-app') {
  directoryPath = path.resolve('./dist/apps/chat-simulator-app/assets');
} else {
  directoryPath = path.resolve(`./dist/apps/${appName}-web-app`);
}

async function renameGzFilesInDir(dir) {
  try {
    const files = await fs.readdir(dir);

    for (const file of files) {
      if (path.extname(file).toLowerCase() === '.gz') {
        const gzPath = path.join(dir, file);
        const targetPath = path.join(dir, path.basename(file, '.gz'));

        try {
          await fs.rename(gzPath, targetPath);
          console.log(`✅ Renamed ${file} → ${path.basename(targetPath)}`);
        } catch (err) {
          console.error(`❌ Error renaming ${file}:`, err);
        }
      }
    }
  } catch (err) {
    console.error(`❌ Error reading directory "${dir}":`, err);
  }
}

async function renameSpecialFilesForSellerHub() {
  const parentDir = path.resolve('./dist/apps/seller-hub-app');
  const staticFiles = ['registerSW.js.gz', 'sw.js.gz'];

  for (const fileName of staticFiles) {
    const gzPath = path.join(parentDir, fileName);
    const targetPath = gzPath.replace(/\.gz$/, '');

    try {
      await fs.rename(gzPath, targetPath);
      console.log(`✅ Renamed ${fileName} → ${path.basename(targetPath)}`);
    } catch (err) {
      if (err.code === 'ENOENT') {
        console.warn(`⚠️ ${fileName} not found, skipping.`);
      } else {
        console.error(`❌ Error renaming ${fileName}:`, err);
      }
    }
  }

  // Handle workbox-*.js.gz files
  try {
    const workboxFiles = await globAsync(
      path.join(parentDir, 'workbox-*.js.gz')
    );

    if (workboxFiles.length === 0) {
      console.warn('⚠️ No workbox-*.js.gz files found.');
    }

    for (const gzPath of workboxFiles) {
      const targetPath = gzPath.replace(/\.gz$/, '');
      try {
        await fs.rename(gzPath, targetPath);
        console.log(
          `✅ Renamed ${path.basename(gzPath)} → ${path.basename(targetPath)}`
        );
      } catch (err) {
        console.error(`❌ Error renaming ${path.basename(gzPath)}:`, err);
      }
    }
  } catch (err) {
    console.error('❌ Error searching for workbox files:', err);
  }
}

async function run() {
  await renameGzFilesInDir(directoryPath);

  if (appName === 'seller-hub-app') {
    await renameSpecialFilesForSellerHub();
  }
}

run();
