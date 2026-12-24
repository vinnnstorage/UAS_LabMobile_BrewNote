const fs = require('fs');
const path = require('path');

const cmakePath = path.join(
  __dirname,
  '..',
  'node_modules',
  'expo-modules-core',
  'android',
  'cmake',
  'worklets.cmake'
);

if (!fs.existsSync(cmakePath)) {
  process.exit(0);
}

const content = fs.readFileSync(cmakePath, 'utf8');
if (content.includes('WORKLETS_STABLE_API_TARGET')) {
  console.log('[patch-worklets-cmake] Already patched.');
  process.exit(0);
}

const patch = `
target_compile_definitions(
  expo-modules-worklets
  PRIVATE
  "WORKLETS_STABLE_API_TARGET=\\"0.15.0\\""
)
`;

fs.writeFileSync(cmakePath, content + patch, 'utf8');
console.log('[patch-worklets-cmake] Patched expo-modules-core worklets.cmake successfully.');
