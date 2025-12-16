const fs = require('fs/promises');
const path = require('path');

const appName = process.argv[2];

if (!appName) {
  console.error('❌ Please provide the app name as an argument.');
  process.exit(1);
}

let directoryPath = [];
if (appName === 'web-app') {
  directoryPath.push(path.resolve('./dist/apps/web-app'));
} else if (appName === 'gandalf') {
  directoryPath.push(path.resolve('./dist/apps/gandalf-web-app/assets'));
} else if (appName === 'seller-hub-app') {
  directoryPath.push(path.resolve('./dist/apps/seller-hub-app/assets'));
  directoryPath.push(path.resolve('./dist/apps/seller-hub-app'));
} else if (appName === 'field-ops-app') {
  directoryPath.push(path.resolve('./dist/apps/field-ops-app/assets'));
  directoryPath.push(path.resolve('./dist/apps/field-ops-app'));
} else {
  directoryPath.push(path.resolve(`./dist/apps/${appName}`));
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

async function run() {
  for (const dir of directoryPath) {
    await renameGzFilesInDir(dir);
  }
}

run();
