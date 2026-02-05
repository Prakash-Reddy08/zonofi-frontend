// scripts/find-unused-exports.js
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// ============================================================================
// CONFIGURATION
// ============================================================================
const CONFIG = {
  libPath: 'libs/shared',
  packageName: '@zonofi/shared',
  barrelFile: 'src/index.ts',
  searchDirs: ['apps', 'libs'],
  excludePatterns: ['**/*.spec.*', '**/*.test.*', '**/node_modules/**'],
};
// ============================================================================

const BARREL_FILE_PATH = path.join(CONFIG.libPath, CONFIG.barrelFile);
const LIB_SRC_PATH = path.join(CONFIG.libPath, 'src');

console.log(`Analyzing COMPONENTS & FUNCTIONS from ${CONFIG.packageName}...`);
console.log(`Library: ${CONFIG.libPath}`);
console.log(`Barrel: ${BARREL_FILE_PATH}`);
console.log('========================================================\n');

if (!fs.existsSync(BARREL_FILE_PATH)) {
  console.error(`❌ Error: Barrel file not found at ${BARREL_FILE_PATH}`);
  process.exit(1);
}

const barrelContent = fs.readFileSync(BARREL_FILE_PATH, 'utf-8');
const exportLines = barrelContent
  .split('\n')
  .filter((line) => line.trim().startsWith('export'));

// FIXED: Track which barrel line exports which items
const barrelExportMap = new Map(); // barrel line -> Set of export names

const getAllExportedComponentsAndFunctions = () => {
  const allExports = new Set();

  exportLines.forEach((line) => {
    const exportsFromThisLine = new Set();

    // For export * from './lib/...'
    if (line.includes('export *')) {
      const match = line.match(/from\s+['"](.+)['"]/);
      if (match) {
        const relativePath = match[1].replace(/^\.\//, '');
        const filePath = path.join(LIB_SRC_PATH, relativePath + '.ts');
        const tsxPath = path.join(LIB_SRC_PATH, relativePath + '.tsx');

        let actualFile = null;
        if (fs.existsSync(filePath)) {
          actualFile = filePath;
        } else if (fs.existsSync(tsxPath)) {
          actualFile = tsxPath;
        }

        if (actualFile) {
          try {
            const content = fs.readFileSync(actualFile, 'utf-8');

            // FIXED: Find ALL exports in the file, not just the first one
            // Match: export const X, export function Y
            const componentRegex = /export\s+(?:const|function)\s+(\w+)/g;
            let exportMatch;
            while ((exportMatch = componentRegex.exec(content)) !== null) {
              const exportName = exportMatch[1];
              allExports.add(exportName);
              exportsFromThisLine.add(exportName);
            }

            // Also catch: export const X: React.FC
            const reactComponentRegex =
              /export\s+const\s+(\w+)\s*:\s*React\.FC/g;
            while ((exportMatch = reactComponentRegex.exec(content)) !== null) {
              const exportName = exportMatch[1];
              allExports.add(exportName);
              exportsFromThisLine.add(exportName);
            }
          } catch (error) {
            console.warn(`⚠️  Could not read file: ${actualFile}`);
          }
        }
      }
    }
    // For export { Name } from './lib/...'
    else if (line.includes('export {')) {
      const namedMatch = line.match(/export\s+{\s*([^}]+)\s*}/);
      if (namedMatch) {
        const names = namedMatch[1]
          .split(',')
          .map((n) => n.trim())
          .filter((n) => n);

        const pathMatch = line.match(/from\s+['"](.+)['"]/);
        if (pathMatch) {
          const relativePath = pathMatch[1].replace(/^\.\//, '');
          const filePath = path.join(LIB_SRC_PATH, relativePath + '.ts');
          const tsxPath = path.join(LIB_SRC_PATH, relativePath + '.tsx');

          let actualFile = null;
          if (fs.existsSync(filePath)) {
            actualFile = filePath;
          } else if (fs.existsSync(tsxPath)) {
            actualFile = tsxPath;
          }

          if (actualFile) {
            try {
              const content = fs.readFileSync(actualFile, 'utf-8');
              names.forEach((name) => {
                const isComponent = content.match(
                  new RegExp(`export\\s+(?:const|function)\\s+${name}\\b`)
                );
                if (isComponent) {
                  allExports.add(name);
                  exportsFromThisLine.add(name);
                }
              });
            } catch (error) {
              names.forEach((name) => {
                allExports.add(name);
                exportsFromThisLine.add(name);
              });
            }
          } else {
            names.forEach((name) => {
              allExports.add(name);
              exportsFromThisLine.add(name);
            });
          }
        }
      }
    }

    // Store the mapping
    if (exportsFromThisLine.size > 0) {
      barrelExportMap.set(line.trim(), exportsFromThisLine);
    }
  });

  return allExports;
};

console.log('Reading components & functions from source files...');
const allExportedItems = getAllExportedComponentsAndFunctions();
console.log(`Found ${allExportedItems.size} components & functions\n`);

// Show what each barrel line exports
console.log('Barrel export map (showing first 5):');
let count = 0;
for (const [line, exports] of barrelExportMap) {
  if (count++ >= 5) break;
  console.log(`  ${line}`);
  console.log(`    → Exports: ${Array.from(exports).join(', ')}\n`);
}
console.log('');

// Get all files that import from the package
console.log(`Scanning files that import from ${CONFIG.packageName}...`);
const excludeFlags = CONFIG.excludePatterns.map((p) => `-g '!${p}'`).join(' ');
const libExclude = `-g '!${CONFIG.libPath}/**'`;
const searchDirsStr = CONFIG.searchDirs.join(' ');
const cmd = `rg "${CONFIG.packageName}" ${searchDirsStr} -g '*.ts' -g '*.tsx' ${libExclude} ${excludeFlags} --files-with-matches 2>/dev/null || true`;

let importingFiles = [];
try {
  importingFiles = execSync(cmd, {
    encoding: 'utf-8',
    maxBuffer: 10 * 1024 * 1024,
  })
    .split('\n')
    .filter(Boolean);
} catch (error) {
  console.error('Error finding files:', error.message);
}

console.log(`Found ${importingFiles.length} files\n`);

if (importingFiles.length === 0) {
  console.log('⚠️  No files found! Trying grep...\n');

  try {
    const excludeArgs = CONFIG.excludePatterns
      .map((p) => p.replace('**/', '').replace('.*', '.*'))
      .map((p) => `--exclude="${p}"`)
      .join(' ');

    const grepCmd = `grep -r "${CONFIG.packageName}" ${searchDirsStr} --include="*.ts" --include="*.tsx" --exclude-dir="node_modules" ${excludeArgs} -l`;
    importingFiles = execSync(grepCmd, {
      encoding: 'utf-8',
      maxBuffer: 10 * 1024 * 1024,
    })
      .split('\n')
      .filter(Boolean)
      .filter((file) => !file.includes(CONFIG.libPath));

    console.log(`Found ${importingFiles.length} files using grep\n`);
  } catch (error) {
    console.error('Error with grep too:', error.message);
  }
}

console.log('Extracting imports...');
const allImports = new Set();
const escapedPackageName = CONFIG.packageName.replace(
  /[.*+?^${}()|[\]\\]/g,
  '\\$&'
);

importingFiles.forEach((file) => {
  try {
    const content = fs.readFileSync(file, 'utf-8');
    const normalizedContent = content
      .replace(/\r?\n/g, ' ')
      .replace(/\s+/g, ' ');

    const importRegex = new RegExp(
      `import\\s*{\\s*([^}]+)\\s*}\\s*from\\s*['"]${escapedPackageName}['"]`,
      'g'
    );
    let match;

    while ((match = importRegex.exec(normalizedContent)) !== null) {
      const importedItems = match[1]
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item.length > 0);
      importedItems.forEach((item) => allImports.add(item));
    }

    const defaultImportRegex = new RegExp(
      `import\\s+(\\w+)\\s+from\\s*['"]${escapedPackageName}['"]`,
      'g'
    );
    while ((match = defaultImportRegex.exec(normalizedContent)) !== null) {
      allImports.add(match[1]);
    }

    const namespaceRegex = new RegExp(
      `import\\s+\\*\\s+as\\s+(\\w+)\\s+from\\s*['"]${escapedPackageName}['"]`,
      'g'
    );
    while ((match = namespaceRegex.exec(normalizedContent)) !== null) {
      allImports.add(match[1]);
    }
  } catch (error) {
    // Skip
  }
});

console.log(`Found ${allImports.size} unique imports\n`);
console.log('Analyzing...\n');

let unused = [];
let used = [];

allExportedItems.forEach((exportName) => {
  if (allImports.has(exportName)) {
    console.log(`✅ USED: ${exportName}`);
    used.push(exportName);
  } else {
    console.log(`❌ UNUSED: ${exportName}`);
    unused.push(exportName);
  }
});

console.log('\n========================================================');
console.log('Summary:');
console.log(`  ✅ Used components/functions: ${used.length}`);
console.log(`  ❌ Unused components/functions: ${unused.length}`);
console.log('========================================================\n');

if (unused.length > 0) {
  console.log('🗑️  UNUSED Components & Functions:');
  console.log('-----------------------------------');
  unused.sort().forEach((name) => {
    console.log(`  - ${name}`);
  });

  // FIXED: Analyze which barrel lines are safe to remove
  console.log('\n\n📋 Barrel Export Analysis:');
  console.log('---------------------------');

  const unusedSet = new Set(unused);
  const safeToRemove = [];
  const partiallyUsed = [];

  for (const [line, exports] of barrelExportMap) {
    const exportsArray = Array.from(exports);
    const allUnused = exportsArray.every((exp) => unusedSet.has(exp));
    const someUnused = exportsArray.some((exp) => unusedSet.has(exp));

    if (allUnused) {
      safeToRemove.push({ line, exports: exportsArray });
    } else if (someUnused) {
      const unusedFromLine = exportsArray.filter((exp) => unusedSet.has(exp));
      const usedFromLine = exportsArray.filter((exp) => !unusedSet.has(exp));
      partiallyUsed.push({ line, unused: unusedFromLine, used: usedFromLine });
    }
  }

  if (safeToRemove.length > 0) {
    console.log('\n✅ Safe to remove (all exports unused):');
    console.log('----------------------------------------');
    safeToRemove.forEach(({ line, exports }) => {
      console.log(`  ${line}`);
      console.log(`    Unused: ${exports.join(', ')}`);
    });
  }

  if (partiallyUsed.length > 0) {
    console.log('\n\n⚠️  Partially used (KEEP these lines):');
    console.log('--------------------------------------');
    partiallyUsed.forEach(({ line, unused, used }) => {
      console.log(`  ${line}`);
      console.log(`    ✅ Used: ${used.join(', ')}`);
      console.log(`    ❌ Unused: ${unused.join(', ')}`);
    });
  }
}

console.log('\n');
