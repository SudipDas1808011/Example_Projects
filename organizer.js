const fs = require('fs/promises');
const path = require('path');

const folderPath = path.join(__dirname, 'files');

async function organizeFiles() {
  try {
    const files = await fs.readdir(folderPath);

    for (const file of files) {
      const ext = path.extname(file).slice(1);
      const targetDir = path.join(folderPath, ext);

      await fs.mkdir(targetDir, { recursive: true });

      const oldPath = path.join(folderPath, file);
      const newPath = path.join(targetDir, file);

      await fs.rename(oldPath, newPath);
      console.log(`Moved ${file} to ${ext}/`);
    }
  } catch (err) {
    console.error('Error organizing files:', err);
  }
}

organizeFiles();
