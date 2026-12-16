const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, 'public', 'img', 'photos', 'gallery');

const pad = name => name.split('.').map(n => n.padStart(2, '0')).join('.');

const dateDirs = fs.readdirSync(root, { withFileTypes: true })
  .filter(e => e.isDirectory())
  .map(e => e.name)
  .sort((a, b) => {
    const [da, ma] = a.split('.').map(Number);
    const [db, mb] = b.split('.').map(Number);
    return (mb - ma) || (db - da);
  });

const gallery = {};

dateDirs.forEach(date => {
  const dir = path.join(root, date);
  gallery[pad(date)] = fs.readdirSync(dir)
    .filter(f => /\.(jpe?g|png|webp|avif|gif)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
});

fs.writeFileSync(
  path.join(__dirname, 'public', 'gallery.js'),
  'window.GALLERY = ' + JSON.stringify(gallery, null, 2) + ';\n'
);

console.log(Object.keys(gallery).map(d => d + ': ' + gallery[d].length).join(', '));