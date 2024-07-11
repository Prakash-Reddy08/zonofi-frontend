const { promisify } = require('util');
const { exec } = require('child_process');

// Promisify the exec function
const execAsync = promisify(exec);
const appName = process.argv[2];
async function compressAndRenameFiles() {
  const compressCommand = `gzip  ./dist/apps/${appName}-web-app/*.js`;
  const compressCommand2 = `gzip  ./dist/apps/${appName}-web-app/*.ttf`;
  const compressCommand3 = `gzip  ./dist/apps/${appName}-web-app/*.png`;
  const compressCommand4 = `gzip  ./dist/apps/${appName}-web-app/*.svg`;

  try {
    // Execute compression command
    const compressResult = await execAsync(compressCommand);
    execAsync(compressCommand2);
    execAsync(compressCommand3);
    execAsync(compressCommand4);
    console.log('Compression Result:', compressResult.stdout);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Run the script
compressAndRenameFiles();
