const fs = require('fs');

fs.writeFile('scripts/example.txt', 'content', (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('File has been written successfully.');
});

fs.writeFile('example.txt', 'contebt', (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('File has been written successfully.');
});
