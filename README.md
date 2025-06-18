# Zonofi

This project was generated using [Nx](https://nx.dev).

<p style="text-align: center;"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="450"></p>

🔎 **Smart, Fast and Extensible Build System**

## Generate a library

Run `nx g @nx/react:lib my-lib` to generate a library.

> You can also use any of the plugins above to generate libraries as well.

Libraries are shareable across libraries and applications. They can be imported from `@zonofi/mylib`.

## Creating a new react app

Run `nx g @nx/react:application app-name` to generate a library.

> You can use `nx g @nx/react:application --help` to find out more helpful commands

Libraries are shareable across libraries and applications. They can be imported from `@zonofi/mylib`.

## Creating a new React Native app

Run `nx g @nx/react-native:application app-name` to generate a library.

> You can use `nx g @nx/react-native:application --help` to find out more helpful commands

Libraries are shareable across libraries and applications. They can be imported from `@zonofi/mylib`.

## Running the React Native App -

If you're cloning the branch for the first time -
Please run this commands on the parent folder realtive-system-path zonofi%

```
yarn install
npx nx run-android native-app
or
npx nx run-ios native-app

```

afterwards, you don't need to yarn install.

## Runnin the React Web App-

Run this command -

```
npx nx serve web-app
```

## Creating a react-native component -

Please run this command with the custom component name, if your component is common and will be an abstract component -

```
npx nx g component component-name --project=design-system
```

Please run this command with the custom component name, if your component is particular to a certain screen or stack -

```
npx nx g component component-name --project=stack-name
```

## Creating a simple folder under a lib

Run this command `npx nx g lib folder-name --directory lib-name --simple-module-name --unit-test-runner jest -d`
This will create an empty folder with simple test files.

Example `npx nx g lib home-stack --directory seller --simple-module-name`

## Creating a redux slice

Run this command `npx nx generate @nx/react:redux example-slice-name --project=store --directory=zonofi`

After running this command you will get this folder structure

```
       example-slice-name.slice.ts
       exmaple-slice-name.spec.ts
```

Please delete this file and create these files under this folder

```
example-slice-nameApi.ts
example-slice-name.interface.ts
index.ts
```

Please check the userAuth slice, for getting started with the code.

We are using RTK query & Redux Persist for state management and middleware layer.
Please go throught their documentation once - https://redux-toolkit.js.org/rtk-query/overview

## Development server

Run `nx serve my-app` for a dev server. Navigate to http://localhost:4200/. The app will automatically reload if you change any of the source files.

## Code scaffolding

Run `nx g @nx/react:component my-component --project=my-app` to generate a new component.

## Build

Run `nx build my-app` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `--prod` flag for a production build.

## Running unit tests

Run `nx test my-app` to execute the unit tests via [Jest](https://jestjs.io).

Run `nx affected:test` to execute the unit tests affected by a change.

## Running end-to-end tests

Run `ng e2e my-app` to execute the end-to-end tests via [Cypress](https://www.cypress.io).

Run `nx affected:e2e` to execute the end-to-end tests affected by a change.

## Understand your workspace

Run `nx dep-graph` to see a diagram of the dependencies of your projects.

## Further help

Visit the [Nx Documentation](https://nx.dev) to learn more.

## 🔧 Patch Management

This project uses [patch-package](https://github.com/ds300/patch-package) to apply fixes to node_modules. When patches exist, it's important to ensure versions match exactly to prevent CI failures.

### Checking Patch Compatibility

Run `yarn check-patches` to verify all patches match their corresponding package versions.

### Common Issues

- **Patch version mismatch**: If you see errors like "patch was made for version X but version Y is installed", pin the exact version in `package.json`
- **Missing patches**: When updating dependencies, patches may need to be regenerated

### Example Fix

If `@shopify/flash-list` patch fails:

```bash
# Change in package.json:
"@shopify/flash-list": "1.7.2"  // Remove ^ prefix for exact version
```

### Generating New Patches

1. Make changes to files in `node_modules/package-name/`
2. Run `npx patch-package package-name`
3. Commit the new `.patch` file

### CI Requirements

- Node.js 20+ is required (some packages like `minimatch@10.0.1` have engine requirements)
- Use `yarn install --frozen-lockfile` in CI to prevent version drift

## ☁ Nx Cloud

### Distributed Computation Caching & Distributed Task Execution

<p style="text-align: center;"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-cloud-card.png"></p>

Nx Cloud pairs with Nx in order to enable you to build and test code more rapidly, by up to 10 times. Even teams that are new to Nx can connect to Nx Cloud and start saving time instantly.

Teams using Nx gain the advantage of building full-stack applications with their preferred framework alongside Nx's advanced code generation and project dependency graph, plus a unified experience for both frontend and backend developers.

Visit [Nx Cloud](https://nx.app/) to learn more.
