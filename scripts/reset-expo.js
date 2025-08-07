const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Directories to clean
const directoriesToClean = [
  '.expo',
  'node_modules',
  '.expo-shared'
];

// Files to remove
const filesToRemove = [
  'package-lock.json',
  'yarn.lock'
];

// Clean directories
directoriesToClean.forEach(dir => {
  const dirPath = path.join(__dirname, '..', dir);
  if (fs.existsSync(dirPath)) {
    console.log(`Removing ${dir}...`);
    fs.rmSync(dirPath, { recursive: true, force: true });
  }
});

// Remove files
filesToRemove.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  if (fs.existsSync(filePath)) {
    console.log(`Removing ${file}...`);
    fs.unlinkSync(filePath);
  }
});

// Clear Metro bundler cache
console.log('Clearing Metro bundler cache...');
try {
  execSync('npm start -- --clear', { stdio: 'inherit' });
} catch (error) {
  console.error('Error clearing Metro bundler cache:', error);
}

// Reinstall dependencies
console.log('Reinstalling dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
} catch (error) {
  console.error('Error reinstalling dependencies:', error);
}

console.log('Reset complete! You can now start your app with "npm start"');
