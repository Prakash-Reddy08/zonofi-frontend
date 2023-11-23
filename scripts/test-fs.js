const fs = require('fs');

fs.writeFile('scripts/example.txt', supportContent, (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('File has been written successfully.');
});

fs.writeFile('example.txt', supportContent, (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('File has been written successfully.');
});
