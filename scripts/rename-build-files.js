const fs = require('fs');
const path = require('path');

const appName = process.argv[2];

let directoryPath;
if (appName === 'web-app') {
  directoryPath = `./dist/apps/web-app`;
} else if (appName === 'gandalf') {
  directoryPath = `./dist/apps/gandalf-web-app/assets`;
} else if (appName === 'seller-hub-app') {
  directoryPath = `./dist/apps/seller-hub-app/assets`;
} else {
  directoryPath = `./dist/apps/${appName}-web-app`;
}

// For seller-hub-app, also handle registerSW.js.gz in the parent directory
if (appName === 'seller-hub-app') {
  const registerSWGzPath = path.join(
    './dist/apps/seller-hub-app',
    'registerSW.js.gz'
  );
  const registerSWPath = path.join(
    './dist/apps/seller-hub-app',
    'registerSW.js'
  );
  fs.access(registerSWGzPath, fs.constants.F_OK, (err) => {
    if (!err) {
      fs.rename(registerSWGzPath, registerSWPath, (renameErr) => {
        if (renameErr) {
          console.error(`Error renaming registerSW.js.gz:`, renameErr);
        } else {
          console.log(`Renamed registerSW.js.gz to registerSW.js`);
        }
      });
    }
  });
}

fs.readdir(directoryPath, (err, files) => {
  if (err) {
    console.error('Error reading directory:', err);
    return;
  }

  files.forEach((file) => {
    const filePath = path.join(directoryPath, file);

    // Check if the file has a '.gz' extension
    if (path.extname(file).toLowerCase() === '.gz') {
      console.log(file);
      const fileNameWithoutExtension = path.parse(file).name;

      // Rename the file without the extension
      fs.rename(
        filePath,
        path.join(directoryPath, fileNameWithoutExtension),
        (err) => {
          if (err) {
            console.error(`Error renaming ${file}:`, err);
          } else {
            console.log(`Renamed ${file} to ${fileNameWithoutExtension}`);
          }
        }
      );
    }
  });
});
