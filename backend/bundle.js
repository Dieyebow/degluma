const fs = require('fs-extra');
const path = require('path');

async function main() {
  const src = path.join(__dirname, '../website/dist');
  const dest = path.join(__dirname, 'public');

  try {
    await fs.ensureDir(dest);
    await fs.emptyDir(dest);
    await fs.copy(src, dest);
    console.log(`Successfully copied ${src} to ${dest}`);
  } catch (err) {
    console.error("Error during bundling static files:", err);
  }
}

main();
