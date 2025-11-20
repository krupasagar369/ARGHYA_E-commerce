#!/usr/bin/env node

/**
 * ARGHYA Testing Setup Verification Script
 * Checks that all testing components are properly installed and configured
 */

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function checkFile(filePath, description) {
  const exists = fs.existsSync(filePath);
  const status = exists ? '✅' : '❌';
  const message = `${status} ${description}`;
  log(message, exists ? colors.green : colors.red);
  return exists;
}

function checkDirectory(dirPath, description) {
  const exists = fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory();
  const status = exists ? '✅' : '❌';
  const message = `${status} ${description}`;
  log(message, exists ? colors.green : colors.red);
  return exists;
}

function checkPackage(packageName) {
  try {
    require.resolve(packageName);
    log(`✅ ${packageName}`, colors.green);
    return true;
  } catch (e) {
    log(`❌ ${packageName}`, colors.red);
    return false;
  }
}

async function verifySetup() {
  log('\n═══════════════════════════════════════════════════════════', colors.blue);
  log('   ARGHYA Testing Setup Verification', colors.blue);
  log('═══════════════════════════════════════════════════════════\n', colors.blue);

  let passed = 0;
  let failed = 0;

  // Configuration Files
  log('📋 Configuration Files:', colors.yellow);
  const configs = [
    ['vitest.config.js', 'Vitest configuration'],
    ['playwright.config.ts', 'Playwright configuration'],
    ['jest.config.js', 'Jest configuration'],
    ['tests/setup.js', 'Test environment setup'],
  ];
  
  configs.forEach(([file, desc]) => {
    if (checkFile(file, desc)) passed++;
    else failed++;
  });

  // Test Directories
  log('\n📁 Test Directories:', colors.yellow);
  const dirs = [
    ['tests', 'Tests root directory'],
    ['tests/unit', 'Unit tests directory'],
    ['tests/integration', 'Integration tests directory'],
    ['tests/e2e', 'E2E tests directory'],
    ['tests/mocks', 'Mocks directory'],
    ['tests/fixtures', 'Fixtures directory'],
  ];

  dirs.forEach(([dir, desc]) => {
    if (checkDirectory(dir, desc)) passed++;
    else failed++;
  });

  // Test Files
  log('\n🧪 Test Files:', colors.yellow);
  const testFiles = [
    ['tests/unit/utils.test.js', 'Utility functions tests'],
    ['tests/unit/services.test.js', 'API services tests'],
    ['tests/unit/hooks.test.js', 'Custom hooks tests'],
    ['tests/integration/components.test.js', 'Component integration tests'],
    ['tests/integration/forms.test.js', 'Form integration tests'],
    ['tests/e2e/user-flows.spec.ts', 'E2E user flow tests'],
    ['tests/mocks/handlers.js', 'MSW request handlers'],
    ['tests/mocks/mockData.js', 'Mock data'],
    ['tests/utils.js', 'Test utilities'],
  ];

  testFiles.forEach(([file, desc]) => {
    if (checkFile(file, desc)) passed++;
    else failed++;
  });

  // Documentation
  log('\n📚 Documentation:', colors.yellow);
  const docs = [
    ['TESTING_GUIDE.md', 'Testing guide (200+ lines)'],
    ['TESTING_SETUP.md', 'Setup guide (300+ lines)'],
    ['TESTING_SUMMARY.md', 'Summary document'],
    ['README_TESTING.md', 'Testing README'],
  ];

  docs.forEach(([file, desc]) => {
    if (checkFile(file, desc)) passed++;
    else failed++;
  });

  // Dependencies
  log('\n📦 Testing Dependencies:', colors.yellow);
  const packages = [
    'vitest',
    '@vitest/ui',
    '@vitest/coverage-v8',
    'jsdom',
    '@testing-library/react',
    '@testing-library/jest-dom',
    '@testing-library/user-event',
    'msw',
    '@playwright/test',
  ];

  let depsInstalled = 0;
  packages.forEach(pkg => {
    if (checkPackage(pkg)) depsInstalled++;
    else failed++;
  });
  passed += depsInstalled;

  // Package.json scripts
  log('\n🚀 NPM Scripts:', colors.yellow);
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const scripts = [
    'test',
    'test:ui',
    'test:coverage',
    'test:watch',
    'test:run',
    'e2e',
    'e2e:ui',
    'e2e:debug',
  ];

  scripts.forEach(script => {
    if (packageJson.scripts && packageJson.scripts[script]) {
      log(`✅ npm run ${script}`, colors.green);
      passed++;
    } else {
      log(`❌ npm run ${script}`, colors.red);
      failed++;
    }
  });

  // Summary
  log('\n═══════════════════════════════════════════════════════════', colors.blue);
  log('   VERIFICATION SUMMARY', colors.blue);
  log('═══════════════════════════════════════════════════════════\n', colors.blue);

  const total = passed + failed;
  const percentage = Math.round((passed / total) * 100);

  log(`Total Checks: ${total}`, colors.blue);
  log(`✅ Passed: ${passed}`, colors.green);
  log(`❌ Failed: ${failed}`, colors.red);
  log(`\nCompletion: ${percentage}%\n`, percentage === 100 ? colors.green : colors.yellow);

  if (percentage === 100) {
    log('🎉 ALL CHECKS PASSED!', colors.green);
    log('\n✨ Your testing setup is complete and ready to use!\n', colors.green);
    log('Next steps:', colors.yellow);
    log('1. Run: npm run test:watch', colors.blue);
    log('2. Run: npm run dev (in another terminal)', colors.blue);
    log('3. Start writing tests for your components!\n', colors.blue);
  } else {
    log('⚠️  Some checks failed. Please review the errors above.', colors.red);
    log('\nCommon issues:', colors.yellow);
    log('- Missing dependencies? Run: npm install', colors.blue);
    log('- Missing files? Check that all tests/ directories exist', colors.blue);
    log('- Config files? Ensure vitest.config.js, playwright.config.ts exist\n', colors.blue);
  }

  return percentage === 100;
}

// Run verification
verifySetup().then(success => {
  process.exit(success ? 0 : 1);
}).catch(err => {
  log(`Error during verification: ${err.message}`, colors.red);
  process.exit(1);
});
