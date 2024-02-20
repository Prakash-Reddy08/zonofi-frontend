const fs = require('fs');
const path = require('path');

const appName = process.argv[2];

const directoryPath = `./dist/apps/${appName}-web-app`; // replace with your actual directory path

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
