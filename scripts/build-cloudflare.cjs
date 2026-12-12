// Publish only the quiz files, never the repository, screenshots or server code.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
require('./build-catalog.cjs');
const destination = path.join(root, '.cloudflare-public');
if (path.dirname(destination) !== root || path.basename(destination) !== '.cloudflare-public') {
  throw new Error('Unexpected output directory');
}
if (fs.existsSync(destination) && fs.lstatSync(destination).isSymbolicLink()) {
  throw new Error('Output directory must not be a symbolic link');
}
fs.rmSync(destination, { recursive: true, force: true });
fs.mkdirSync(destination);
for (const file of ['index.html', 'sw.js']) fs.copyFileSync(path.join(root, file), path.join(destination, file));
for (const [dir, extension] of [['css', '.css'], ['data', '.js'], ['js', '.js']]) {
  fs.mkdirSync(path.join(destination, dir));
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(extension)) {
      fs.copyFileSync(path.join(root, dir, entry.name), path.join(destination, dir, entry.name));
    }
  }
}
console.log('Cloudflare assets prepared: index.html, sw.js, css/, data/, js/.');
