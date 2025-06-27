const fs = require('fs');
const path = require('path');

const appName = process.argv[2];

let directoryPath;
if (appName === 'web-app') {
  directoryPath = `./dist/apps/web-app`;
} else if (appName === 'gandalf') {
  directoryPath = `./dist/apps/gandalf-web-app/assets`;
} else if (appName === 'zotok-seller-app') {
  directoryPath = `./dist/apps/zotok-seller-app/assets`;
} else {
  directoryPath = `./dist/apps/${appName}-web-app`;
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
