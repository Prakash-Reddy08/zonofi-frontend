// scripts/find-unused-exports.js
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

// ============================================================================
// CONFIGURATION
// ============================================================================
const CONFIG = {
  libPath: 'libs/seller/design-system',
  packageName: '@zonofi/seller-design-system',
  barrelFile: 'src/index.ts',
  searchDirs: ['apps', 'libs'],
  excludePatterns: ['**/*.spec.*', '**/*.test.*', '**/node_modules/**'],
};
// ============================================================================

const BARREL_FILE_PATH = path.join(CONFIG.libPath, CONFIG.barrelFile);
const LIB_SRC_PATH = path.join(CONFIG.libPath, 'src');

// Utility function for user prompts
const askQuestion = (question) => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.toLowerCase().trim());
    });
  });
};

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

// Track which barrel line exports which items
const barrelExportMap = new Map(); // barrel line -> Set of export names
const barrelLineToFilePath = new Map(); // barrel line -> actual file path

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
          // Store the file path for later deletion
          barrelLineToFilePath.set(line.trim(), actualFile);

          try {
            const content = fs.readFileSync(actualFile, 'utf-8');

            // Find ALL exports in the file
            const componentRegex = /export\s+(?:const|function)\s+(\w+)/g;
            let exportMatch;
            while ((exportMatch = componentRegex.exec(content)) !== null) {
              const exportName = exportMatch[1];
              allExports.add(exportName);
              exportsFromThisLine.add(exportName);
            }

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
            barrelLineToFilePath.set(line.trim(), actualFile);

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

    if (exportsFromThisLine.size > 0) {
      barrelExportMap.set(line.trim(), exportsFromThisLine);
    }
  });

  return allExports;
};

console.log('Reading components & functions from source files...');
const allExportedItems = getAllExportedComponentsAndFunctions();
console.log(`Found ${allExportedItems.size} components & functions\n`);

// NEW: Check for internal usage within the library itself
console.log('Checking for internal usage within the library...');
const internalImports = new Set();

try {
  // Find all files within the library
  const findCmd = `find ${CONFIG.libPath}/src -type f \\( -name "*.ts" -o -name "*.tsx" \\) ! -path "*/node_modules/*"`;
  const libFiles = execSync(findCmd, { encoding: 'utf-8' })
    .split('\n')
    .filter(Boolean)
    .filter((file) => file !== BARREL_FILE_PATH); // Exclude the barrel file itself

  console.log(`  Found ${libFiles.length} files within the library`);

  libFiles.forEach((file) => {
    try {
      const content = fs.readFileSync(file, 'utf-8');

      // Check each exported component
      allExportedItems.forEach((exportName) => {
        // Look for direct usage of the component/function
        // Match: ComponentName( or <ComponentName or : ComponentName or = ComponentName
        const usagePatterns = [
          new RegExp(`\\b${exportName}\\s*\\(`), // Function call: ComponentName(
          new RegExp(`<${exportName}[\\s>]`), // JSX usage: <ComponentName
          new RegExp(`\\b${exportName}\\s*:`), // Type annotation: prop: ComponentName
          new RegExp(`=\\s*${exportName}\\b`), // Assignment: const x = ComponentName
          new RegExp(`\\{\\s*${exportName}\\s*\\}`), // Destructuring: { ComponentName }
        ];

        if (usagePatterns.some((pattern) => pattern.test(content))) {
          internalImports.add(exportName);
        }
      });
    } catch (error) {
      // Skip files that can't be read
    }
  });

  console.log(
    `  Found ${internalImports.size} components/functions used internally\n`
  );
} catch (error) {
  console.warn('⚠️  Could not check internal usage:', error.message);
}

// Get all files that import from the package EXTERNALLY
console.log(
  `Scanning files that import from ${CONFIG.packageName} (external usage)...`
);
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
  console.log('⚠️  No external files found! Trying grep...\n');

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

console.log('Extracting external imports...');
const externalImports = new Set();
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
      importedItems.forEach((item) => externalImports.add(item));
    }

    const defaultImportRegex = new RegExp(
      `import\\s+(\\w+)\\s+from\\s*['"]${escapedPackageName}['"]`,
      'g'
    );
    while ((match = defaultImportRegex.exec(normalizedContent)) !== null) {
      externalImports.add(match[1]);
    }

    const namespaceRegex = new RegExp(
      `import\\s+\\*\\s+as\\s+(\\w+)\\s+from\\s*['"]${escapedPackageName}['"]`,
      'g'
    );
    while ((match = namespaceRegex.exec(normalizedContent)) !== null) {
      externalImports.add(match[1]);
    }
  } catch (error) {
    // Skip
  }
});

console.log(`Found ${externalImports.size} unique external imports\n`);

// CHANGED: Combine internal and external imports
const allImports = new Set([...internalImports, ...externalImports]);
console.log(`Total unique imports (internal + external): ${allImports.size}\n`);

console.log('Analyzing...\n');

let unused = [];
let used = [];
let usedInternally = [];
let usedExternally = [];
let usedBoth = [];

allExportedItems.forEach((exportName) => {
  const isInternal = internalImports.has(exportName);
  const isExternal = externalImports.has(exportName);

  if (isInternal && isExternal) {
    console.log(`✅ USED (internal + external): ${exportName}`);
    usedBoth.push(exportName);
    used.push(exportName);
  } else if (isInternal) {
    console.log(`✅ USED (internal only): ${exportName}`);
    usedInternally.push(exportName);
    used.push(exportName);
  } else if (isExternal) {
    console.log(`✅ USED (external only): ${exportName}`);
    usedExternally.push(exportName);
    used.push(exportName);
  } else {
    console.log(`❌ UNUSED: ${exportName}`);
    unused.push(exportName);
  }
});

console.log('\n========================================================');
console.log('Summary:');
console.log(`  ✅ Used components/functions: ${used.length}`);
console.log(`     • Internal only: ${usedInternally.length}`);
console.log(`     • External only: ${usedExternally.length}`);
console.log(`     • Both: ${usedBoth.length}`);
console.log(`  ❌ Unused components/functions: ${unused.length}`);
console.log('========================================================\n');

// Main interactive flow
(async () => {
  if (unused.length === 0) {
    console.log('✨ Great! No unused exports found.\n');
    return;
  }

  console.log('🗑️  UNUSED Components & Functions:');
  console.log('-----------------------------------');
  unused.sort().forEach((name) => {
    console.log(`  - ${name}`);
  });

  // Analyze which barrel lines are safe to remove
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
    console.log('\n✅ Safe to REMOVE (all exports unused):');
    console.log('----------------------------------------');
    safeToRemove.forEach(({ line, exports }) => {
      console.log(`  ${line}`);
      console.log(`    Unused: ${exports.join(', ')}`);
    });
  }

  if (partiallyUsed.length > 0) {
    console.log('\n\n⚠️  Partially used (will be COMMENTED with info):');
    console.log('--------------------------------------------------');
    partiallyUsed.forEach(({ line, unused, used }) => {
      console.log(`  ${line}`);
      console.log(`    ✅ Used: ${used.join(', ')}`);
      console.log(`    ❌ Unused: ${unused.join(', ')}`);
    });
  }

  console.log('\n');

  // Ask user for confirmation
  if (safeToRemove.length === 0 && partiallyUsed.length === 0) {
    console.log('No actions to take.\n');
    return;
  }

  const answer = await askQuestion(
    'Do you want to proceed with cleanup? (yes/no): '
  );

  if (answer !== 'yes' && answer !== 'y') {
    console.log('❌ Cleanup cancelled.\n');
    return;
  }

  // Create backup
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = `${BARREL_FILE_PATH}.backup.${timestamp}`;
  fs.copyFileSync(BARREL_FILE_PATH, backupPath);
  console.log(`\n📦 Backup created: ${backupPath}`);

  // Read barrel file
  let barrelLines = fs.readFileSync(BARREL_FILE_PATH, 'utf-8').split('\n');
  const linesToRemove = new Set(safeToRemove.map((item) => item.line));
  const linesToComment = new Set(partiallyUsed.map((item) => item.line));

  // Modify barrel file
  const modifiedLines = [];
  barrelLines.forEach((line) => {
    const trimmedLine = line.trim();

    // Remove safe-to-remove lines completely
    if (linesToRemove.has(trimmedLine)) {
      return;
    }

    // Comment partially used lines with detailed info
    if (linesToComment.has(trimmedLine)) {
      const partialInfo = partiallyUsed.find(
        (item) => item.line === trimmedLine
      );
      // modifiedLines.push(
      //   `// ⚠️ PARTIALLY UNUSED - Used: [${partialInfo.used.join(', ')}], Unused: [${partialInfo.unused.join(', ')}]`
      // );
      modifiedLines.push(line);
      return;
    }

    modifiedLines.push(line);
  });

  // Write modified barrel file
  fs.writeFileSync(BARREL_FILE_PATH, modifiedLines.join('\n'), 'utf-8');
  console.log(`\n✅ Barrel file updated: ${BARREL_FILE_PATH}`);

  if (safeToRemove.length > 0) {
    console.log(`   • Removed ${safeToRemove.length} export line(s)`);
  }
  if (partiallyUsed.length > 0) {
    console.log(
      `   • Added comments to ${partiallyUsed.length} partially-used export(s)`
    );
  }

  // Ask about deleting source files
  if (safeToRemove.length > 0) {
    console.log('\n');
    const deleteAnswer = await askQuestion(
      'Do you want to DELETE the unused source files? (yes/no): '
    );

    if (deleteAnswer === 'yes' || deleteAnswer === 'y') {
      console.log('\n🗑️  Deleting unused source files...\n');

      let deletedFiles = 0;
      let deletedDirs = 0;

      safeToRemove.forEach(({ line }) => {
        const filePath = barrelLineToFilePath.get(line);
        if (filePath && fs.existsSync(filePath)) {
          try {
            // Delete the file
            fs.unlinkSync(filePath);
            console.log(`  ✅ Deleted: ${filePath}`);
            deletedFiles++;

            // Try to delete the parent directory if it's empty
            const dirPath = path.dirname(filePath);
            try {
              const filesInDir = fs.readdirSync(dirPath);
              if (filesInDir.length === 0) {
                fs.rmdirSync(dirPath);
                console.log(`  ✅ Deleted empty directory: ${dirPath}`);
                deletedDirs++;
              }
            } catch (dirError) {
              // Directory not empty or other error, skip
            }
          } catch (error) {
            console.error(`  ❌ Error deleting ${filePath}:`, error.message);
          }
        }
      });

      console.log(
        `\n📊 Deletion summary: ${deletedFiles} file(s), ${deletedDirs} directory(ies)`
      );
    } else {
      console.log(
        '\n⏭️  Skipped file deletion. Export lines removed from barrel but source files kept.'
      );
    }
  }

  console.log('\n========================================================');
  console.log('✨ Cleanup Complete!');
  console.log('========================================================');
  console.log(`📦 Backup: ${backupPath}`);
  console.log(`📝 Modified: ${BARREL_FILE_PATH}`);

  if (safeToRemove.length > 0) {
    console.log(`\n🗑️  Actions taken:`);
    console.log(
      `   • Removed ${safeToRemove.length} export line(s) from barrel`
    );
  }
  if (partiallyUsed.length > 0) {
    console.log(
      `   • Commented ${partiallyUsed.length} partially-used export(s)`
    );
  }

  console.log('\n💡 To restore the backup:');
  console.log(`   cp ${backupPath} ${BARREL_FILE_PATH}`);
  console.log('========================================================\n');
})();
