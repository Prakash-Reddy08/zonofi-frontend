const fs = require('fs');
var shell = require('shelljs');

const commerceContent = `
{
  "name": "commerce-web-app",
  "$schema": "../../node_modules/nx/schemas/project-schema.json",
  "sourceRoot": "apps/commerce-web-app/src",
  "projectType": "application",
  "targets": {
    "build": {
      "executor": "@nrwl/webpack:webpack",
      "outputs": ["{options.outputPath}"],
      "options": {
        "compiler": "babel",
        "outputPath": "dist/apps/commerce-web-app",
        "index": "apps/commerce-web-app/src/index.html",
        "baseHref": "/",
        "main": "apps/commerce-web-app/src/main.tsx",
        "tsConfig": "apps/commerce-web-app/tsconfig.app.json",
        "assets": [
          "apps/commerce-web-app/src/favicon.ico",
          "apps/commerce-web-app/src/assets"
        ]
      },
      "configurations": {
        "production": {
          "fileReplacements": [
            {
              "replace": "apps/commerce-web-app/src/environments/environment.ts",
              "with": "apps/commerce-web-app/src/environments/environment.prod.ts"
            }
          ],
          "optimization": true,
          "outputHashing": "all",
          "sourceMap": false,
          "namedChunks": false,
          "extractLicenses": true,
          "vendorChunk": false,
          "webpackConfig": "apps/commerce-web-app/webpack.config.prod.js"
        },
        "development": {
          "extractLicenses": false,
          "optimization": false,
          "sourceMap": true,
          "vendorChunk": true,
          "outputHashing": "none",
          "webpackConfig": "apps/commerce-web-app/webpack.config.dev.js"
        }
      }
    },
    "serve": {
      "executor": "@nrwl/react:module-federation-dev-server",
      "options": {
        "buildTarget": "commerce-web-app:build",
        "hmr": false,
        "host": "https://d27mg4ubdh0xu1.cloudfront.net",
        "port": 443
      },
      "configurations": {
        "production": {
          "buildTarget": "commerce-web-app:build:production"
        },
        "development": {
          "buildTarget": "commerce-web-app:build:development"
        }
      }
    },
    "lint": {
      "executor": "@nrwl/linter:eslint",
      "outputs": ["{options.outputFile}"],
      "options": {
        "lintFilePatterns": ["apps/commerce-web-app/**/*.{ts,tsx,js,jsx}"]
      }
    },
    "test": {
      "executor": "@nrwl/jest:jest",
      "outputs": ["{workspaceRoot}/coverage/{projectRoot}"],
      "options": {
        "jestConfig": "apps/commerce-web-app/jest.config.ts",
        "passWithNoTests": true
      }
    },
    "serve-static": {
      "executor": "@nrwl/web:file-server",
      "options": {
        "buildTarget": "commerce-web-app:build",
        "host": "https://d27mg4ubdh0xu1.cloudfront.net",
        "port": 443
      },
      "configurations": {
        "development": {
          "buildTarget": "commerce-web-app:build:development"
        },
        "production": {
          "buildTarget": "commerce-web-app:build:production"
        }
      }
    }
  },
  "tags": []
}
`;

const superAdminContent = `
{
  "name": "super-admin-web-app",
  "$schema": "../../node_modules/nx/schemas/project-schema.json",
  "sourceRoot": "apps/super-admin-web-app/src",
  "projectType": "application",
  "targets": {
    "build": {
      "executor": "@nrwl/webpack:webpack",
      "outputs": ["{options.outputPath}"],
      "defaultConfiguration": "production",
      "options": {
        "compiler": "babel",
        "outputPath": "dist/apps/super-admin-web-app",
        "index": "apps/super-admin-web-app/src/index.html",
        "baseHref": "/",
        "main": "apps/super-admin-web-app/src/main.ts",
        "polyfills": "apps/super-admin-web-app/src/polyfills.ts",
        "tsConfig": "apps/super-admin-web-app/tsconfig.app.json",
        "assets": [
          "apps/super-admin-web-app/src/favicon.ico",
          "apps/super-admin-web-app/src/assets"
        ],
        "styles": [],
        "scripts": [],
        "webpackConfig": "apps/super-admin-web-app/webpack.config.js"
      },
      "configurations": {
        "development": {
          "extractLicenses": false,
          "optimization": false,
          "sourceMap": true,
          "vendorChunk": true,
          "outputHashing": "none"
        },
        "production": {
          "fileReplacements": [
            {
              "replace": "apps/super-admin-web-app/src/environments/environment.ts",
              "with": "apps/super-admin-web-app/src/environments/environment.prod.ts"
            }
          ],
          "optimization": true,
          "outputHashing": "all",
          "sourceMap": false,
          "namedChunks": false,
          "extractLicenses": true,
          "vendorChunk": false,
          "webpackConfig": "apps/super-admin-web-app/webpack.config.prod.js"
        }
      }
    },
    "serve": {
      "executor": "@nrwl/react:module-federation-dev-server",
      "defaultConfiguration": "development",
      "options": {
        "buildTarget": "super-admin-web-app:build",
        "hmr": false,
        "host": "https://d228ti1llry7i0.cloudfront.net",
        "port": 443
      },
      "configurations": {
        "development": {
          "buildTarget": "super-admin-web-app:build:development"
        },
        "production": {
          "buildTarget": "super-admin-web-app:build:production"
        }
      }
    },
    "lint": {
      "executor": "@nrwl/linter:eslint",
      "outputs": ["{options.outputFile}"],
      "options": {
        "lintFilePatterns": ["apps/super-admin-web-app/**/*.{ts,tsx,js,jsx}"]
      }
    },
    "test": {
      "executor": "@nrwl/jest:jest",
      "outputs": ["{workspaceRoot}/coverage/{projectRoot}"],
      "options": {
        "jestConfig": "apps/super-admin-web-app/jest.config.ts",
        "passWithNoTests": true
      }
    },
    "serve-static": {
      "executor": "@nrwl/web:file-server",
      "defaultConfiguration": "development",
      "options": {
        "buildTarget": "super-admin-web-app:build",
        "host": "https://d228ti1llry7i0.cloudfront.net",
        "port": 443
      },
      "configurations": {
        "development": {
          "buildTarget": "super-admin-web-app:build:development"
        },
        "production": {
          "buildTarget": "super-admin-web-app:build:production"
        }
      }
    }
  },
  "tags": []
}
`;

const supportContent = `
{
  "name": "support-web-app",
  "$schema": "../../node_modules/nx/schemas/project-schema.json",
  "sourceRoot": "apps/support-web-app/src",
  "projectType": "application",
  "targets": {
    "build": {
      "executor": "@nrwl/webpack:webpack",
      "outputs": ["{options.outputPath}"],
      "options": {
        "compiler": "babel",
        "outputPath": "dist/apps/support-web-app",
        "index": "apps/support-web-app/src/index.html",
        "baseHref": "/",
        "main": "apps/support-web-app/src/main.ts",
        "polyfills": "apps/support-web-app/src/polyfills.ts",
        "tsConfig": "apps/support-web-app/tsconfig.app.json",
        "assets": [
          "apps/support-web-app/src/favicon.ico",
          "apps/support-web-app/src/assets"
        ],
        "styles": [],
        "scripts": []
      },
      "configurations": {
        "production": {
          "fileReplacements": [
            {
              "replace": "apps/support-web-app/src/environments/environment.ts",
              "with": "apps/support-web-app/src/environments/environment.prod.ts"
            }
          ],
          "optimization": false,
          "outputHashing": "all",
          "sourceMap": false,
          "namedChunks": false,
          "extractLicenses": true,
          "vendorChunk": false,
          "webpackConfig": "apps/support-web-app/webpack.config.prod.js"
        },
        "development": {
          "extractLicenses": false,
          "optimization": false,
          "sourceMap": true,
          "vendorChunk": true,
          "outputHashing": "none",
          "webpackConfig": "apps/support-web-app/webpack.config.dev.js"
        }
      }
    },
    "serve": {
      "executor": "@nrwl/react:module-federation-dev-server",
      "defaultConfiguration": "development",
      "options": {
        "buildTarget": "support-web-app:build",
        "hmr": false,
        "host": "https://d2ct2suxggqa8s.cloudfront.net",
        "port": 443
      },
      "configurations": {
        "development": {
          "buildTarget": "support-web-app:build:development"
        },
        "production": {
          "buildTarget": "support-web-app:build:production",
          "hmr": false
        }
      }
    },
    "lint": {
      "executor": "@nrwl/linter:eslint",
      "outputs": ["{options.outputFile}"],
      "options": {
        "lintFilePatterns": ["apps/support-web-app/**/*.{ts,tsx,js,jsx}"]
      }
    },
    "test": {
      "executor": "@nrwl/jest:jest",
      "outputs": ["{workspaceRoot}/coverage/{projectRoot}"],
      "options": {
        "jestConfig": "apps/support-web-app/jest.config.ts",
        "passWithNoTests": true
      }
    },
    "serve-static": {
      "executor": "@nrwl/web:file-server",
      "defaultConfiguration": "development",
      "options": {
        "buildTarget": "support-web-app:build",
        "host": "https://d2ct2suxggqa8s.cloudfront.net",
        "port": 443
      },
      "configurations": {
        "development": {
          "buildTarget": "support-web-app:build:development"
        },
        "production": {
          "buildTarget": "support-web-app:build:production"
        }
      }
    }
  },
  "tags": []
}
`;

// const filePath = (mApp) => `../apps/${mApp}-web-app/project.json`;
// const directoryPath = (mApp) => `../apps/${mApp}-web-app`;

// if (!fs.existsSync(directoryPath('commerce'))) {
//   fs.mkdirSync(directoryPath('commerce'), { recursive: true });
// }

// fs.writeFile(filePath('commerce'), commerceContent, (err) => {
//   if (err) throw err;
//   console.log(`File "${filePath('commerce')}" has been created successfully.`);
// });

// if (!fs.existsSync(directoryPath('support'))) {
//   fs.mkdirSync(directoryPath('support'), { recursive: true });
// }

// fs.writeFile(filePath('support'), supportContent, (err) => {
//   if (err) throw err;
//   console.log(`File "${filePath('support')}" has been created successfully.`);
// });

// if (!fs.existsSync(directoryPath('super-admin'))) {
//   fs.mkdirSync(directoryPath('super-admin'), { recursive: true });
// }

// fs.writeFile(filePath('super-admin'), superAdminContent, (err) => {
//   if (err) throw err;
//   console.log(
//     `File "${filePath('super-admin')}" has been created successfully.`
//   );
// });

// shell.echo(commerceContent).to(directoryPath('commerce'));
// shell.echo(supportContent).to(directoryPath('support'));
// shell.echo(superAdminContent).to(directoryPath('super-admin'));

// fs.readFile(filePath('support'), 'utf8', function (err, data) {
//   let searchString = 'host';
//   let re = new RegExp('^.*' + searchString + '.*$', 'gm');
//   let formatted = data.replace(re, '5633');
//   fs.writeFile(filePath('support'), formatted, 'utf8', function (err) {
//     if (err) return console.log(err);
//   });
// });

// function updateLineInFile(filePath, lineNumber, newContent) {
//   // Escape special characters in the newContent variable
//   const escapedNewContent = shell
//     .echo(newContent)
//     .sed(/[\\"']/g, '\\$&')
//     .toString();

//   console.log('Escaped new content:', escapedNewContent);

//   // Use sed to replace the content of a specific line in the file
//   const sedCommand = `sed -i '${lineNumber}s/.*/${newContent}/' ${filePath}`;
//   console.log(sedCommand);

//   // Execute the sed command using shell.exec
//   const result = shell.exec(sedCommand);

//   // Check for errors
//   if (result.code !== 0) {
//     console.error(`Error updating line in file: ${result.stderr}`);
//     shell.exit(1);
//   }
// }

// // Example usage
// const filePath2 = '../apps/support-web-app/project.json';
// const lineNumber1 = 57;
// const lineNumber2 = 91;
// const newContent = `"host": "https://d228ti1llry7i0.cloudfront.net"`;
// updateLineInFile(filePath2, lineNumber1, newContent);
// updateLineInFile(filePath2, lineNumber2, newContent);

fs.writeFile('scripts/example.txt', supportContent, (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('File has been written successfully.');
});
