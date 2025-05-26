const fs = require('fs');
const path = require('path');
const babelParser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const validExtensions = ['.js', '.jsx', '.ts', '.tsx'];
const results = [];

// Get CLI argument
const inputPath = process.argv[2];

if (!inputPath) {
  console.error(
    'Usage: node find-hardcoded-strings-recursive.js <file|folder>'
  );
  process.exit(1);
}

const ignoredFoldersArg = process.argv[3] || '';
const ignoredFolders = ignoredFoldersArg
  .split(',')
  .map((f) => f.trim().toLowerCase())
  .filter(Boolean);

function addLiteral(literals = {}, location = 0, value = '') {
  if (value === '') return;
  if (!literals[location]) literals[location] = [];
  if (literals[location].includes(value)) return;
  literals[location] = [...literals[location], value];
}

function isInsideStyleSheet(path) {
  return path.findParent(
    (p) =>
      p.isCallExpression() &&
      p.node.callee?.object?.name === 'StyleSheet' &&
      p.node.callee?.property?.name === 'create'
  );
}

// Recursively collect valid files
function collectFiles(dir) {
  let files = [];
  for (const file of fs.readdirSync(dir)) {
    const fullPath = path.join(dir, file);
    // Skip if folder is in ignored list
    const parts = fullPath.toLowerCase().split(path.sep);
    if (parts.some((part) => ignoredFolders.includes(part))) {
      continue;
    }

    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      files = files.concat(collectFiles(fullPath));
    } else if (validExtensions.includes(path.extname(fullPath))) {
      files.push(fullPath);
    }
  }
  return files;
}

function analyzeFile(filepath) {
  const content = fs.readFileSync(filepath, 'utf8');
  // Parse with Babel to handle JSX, TS, etc.
  let ast;
  try {
    ast = babelParser.parse(content, {
      sourceType: 'module',
      plugins: [
        'jsx',
        'typescript',
        'classProperties',
        'objectRestSpread',
        'optionalChaining',
        'nullishCoalescingOperator',
      ],
    });
  } catch (e) {
    console.error('Failed to parse file:', e.message);
    process.exit(1);
  }

  // console.log(`\n🔍 Searching hardcoded strings in ${filepath}...\n`);
  if (/index\.ts$/.test(filepath)) {
    return;
  }

  const literals = {};

  traverse(ast, {
    StringLiteral(path) {
      const { value, loc } = path.node;
      const parent = path.parent;
      const parentType = parent.type;

      // Skip strings inside import/require/console
      if (
        parentType === 'ImportDeclaration' ||
        (parentType === 'CallExpression' &&
          path.parent.callee?.name === 'require') ||
        (parentType === 'CallExpression' &&
          path.parent.callee?.object?.name === 'console') ||
        isInsideStyleSheet(path)
      ) {
        return;
      }

      // Skip if used as computed property: obj['something']
      if (
        parentType === 'MemberExpression' &&
        parent.property === path.node &&
        parent.computed
      ) {
        return;
      }

      // console.log(`Line ${loc.start.line}: "${value}"`);
      // literals[loc.start.line] = value;
      addLiteral(literals, loc.start.line, value);
    },

    TemplateLiteral(path) {
      if (isInsideStyleSheet(path)) return;

      const { quasis, expressions, loc } = path.node;

      if (expressions.length === 0 && quasis.length === 1) {
        const value = quasis[0].value.cooked.trim();
        if (value !== '') {
          // console.log(`Line ${loc.start.line}: \`${value}\``);
          // literals[loc.start.line] = value;
          addLiteral(literals, loc.start.line, value);
        }
      }
    },

    JSXAttribute(path) {
      if (isInsideStyleSheet(path)) return;

      const { value, name, loc } = path.node;
      if (value && value.type === 'StringLiteral') {
        // Optional: skip common attributes like className, id, etc.
        if (['className', 'id', 'key'].includes(name.name)) return;

        // console.log(
        //   `Line ${loc.start.line}: JSX ${name.name}="${value.value}"`
        // );
        // literals[loc.start.line] = value.value;
        addLiteral(literals, loc.start.line, value.value);
      }
    },

    JSXText(path) {
      const text = path.node.value.trim();
      if (text !== '') {
        // console.log(`Line ${path.node.loc.start.line}: JSX text "${text}"`);
        literals[path.node.loc.start.line] = text;
        addLiteral(literals, path.node.loc.start.line, text);
      }
    },
  });

  if (Object.keys(literals).length > 0) {
    results.push({
      file: path.relative(process.cwd(), filepath),
      literals,
    });
  }
}

// Process input path
const fullPath = path.resolve(inputPath);
const stat = fs.statSync(fullPath);

let filesToAnalyze = [];
if (stat.isDirectory()) {
  filesToAnalyze = collectFiles(fullPath);
} else if (validExtensions.includes(path.extname(fullPath))) {
  filesToAnalyze = [fullPath];
} else {
  console.error('❌ Not a valid file type (.js, .jsx, .ts, .tsx)');
  process.exit(1);
}

filesToAnalyze.forEach(analyzeFile);
fs.writeFileSync('hardcoded-strings.json', JSON.stringify(results, null, 2));
