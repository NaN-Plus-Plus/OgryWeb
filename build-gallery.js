const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'img', 'photos', 'gallery');
const files = fs.readdirSync(dir)
  .filter(f => /\.(jpe?g|png|webp|avif|gif)$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

fs.writeFileSync(
  path.join(__dirname, 'public', 'gallery.js'),
  'window.GALLERY = ' + JSON.stringify(files, null, 2) + ';\n'
);

console.log(files.length);
