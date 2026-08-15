const fs = require('fs');
const path = require('path');

// Check tailwindcss
try {
  const twPkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'node_modules/tailwindcss/package.json'), 'utf8'));
  console.log('tailwindcss version:', twPkg.version);
} catch(e) {
  console.log('tailwindcss NOT FOUND:', e.message);
}

// Check @tailwindcss/vite
try {
  const vitePkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'node_modules/@tailwindcss/vite/package.json'), 'utf8'));
  console.log('@tailwindcss/vite version:', vitePkg.version);
} catch(e) {
  console.log('@tailwindcss/vite NOT FOUND:', e.message);
}

// Check if lightningcss is present (TW4 depends on it)
try {
  const lcPkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'node_modules/lightningcss/package.json'), 'utf8'));
  console.log('lightningcss version:', lcPkg.version);
} catch(e) {
  console.log('lightningcss NOT FOUND:', e.message);
}

// Check @tailwindcss/oxide (TW4 native engine)
try {
  const oxidePkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'node_modules/@tailwindcss/oxide/package.json'), 'utf8'));
  console.log('@tailwindcss/oxide version:', oxidePkg.version);
} catch(e) {
  console.log('@tailwindcss/oxide NOT FOUND:', e.message);
}

// Check for platform-specific native binaries
const platform = process.platform;
const arch = process.arch;
console.log('\nPlatform:', platform, arch);

// Check for native binding
const nativeBindings = [
  `@tailwindcss/oxide-win32-x64-msvc`,
  `@tailwindcss/oxide-${platform}-${arch}`,
  `lightningcss-win32-x64-msvc`,
  `lightningcss-${platform}-${arch}`,
];

for (const binding of nativeBindings) {
  try {
    const p = path.join(__dirname, 'node_modules', binding, 'package.json');
    if (fs.existsSync(p)) {
      console.log(`${binding}: FOUND`);
    }
  } catch(e) {
    // skip
  }
}
