const cloudfronts = require('./cloudfronts.json');
const fs = require('fs');
const path = require('path');
var shell = require('shelljs');
const commerece = require('../apps/commerce-web-app/project.json');
const superAdmin = require('../apps/super-admin-web-app/project.json');
const support = require('../apps/support-web-app/project.json');

const devCloudfronts = cloudfronts['devCloudfronts'];

const commereceHostUrl = `https://${devCloudfronts.commerce}.cloudfront.net`;
const superAdminHostUrl = `https://${devCloudfronts['super-admin']}.cloudfront.net`;
const supportHostUrl = `https://${devCloudfronts.support}.cloudfront.net`;


const commereceContent = {
  ...commerece,
  targets: {
    ...commerece.targets,
    serve: {
      ...commerece.targets.serve,
      options: {
        ...commerece.targets.serve.options,
        host: commereceHostUrl,
        port: 433,
      },
    },
    'serve-static': {
      ...commerece.targets['serve-static'],
      options: {
        ...commerece.targets['serve-static'].options,
        host: commereceHostUrl,
        port : 433,
      }
    },
  },
};
commerece.targets = commereceContent.targets

const superAdminContent = {
  ...superAdmin,
  targets: {
    ...superAdmin.targets,
    serve: {
      ...superAdmin.targets.serve,
      options: {
        ...superAdmin.targets.serve.options,
        host: superAdminHostUrl,
        port: 433,
      },
    },
    'serve-static': {
      ...superAdmin.targets['serve-static'],
      options: {
        ...superAdmin.targets['serve-static'].options,
        host: superAdminHostUrl,
        port : 433,
      }
    },
  },
}
superAdmin.targets = superAdminContent.targets

const supportContent = {
  ...support,
  targets: {
    ...support.targets,
    serve: {
      ...support.targets.serve,
      options: {
        ...support.targets.serve.options,
        host: supportHostUrl,
        port: 433,
      },
    },
    'serve-static': {
      ...support.targets['serve-static'],
      options: {
        ...support.targets['serve-static'].options,
        host: supportHostUrl,
        port : 433,
      }
    },
  },
};
support.targets = supportContent.targets



const filePath = (mApp) => path.join(__dirname, `../apps/${mApp}-web-app/project.json`) ;
const directoryPath = (mApp) => `apps/${mApp}-web-app`;

if (!fs.existsSync(directoryPath('commerce'))) {
  fs.mkdirSync(directoryPath('commerce'), { recursive: true });
}

fs.writeFile(filePath('commerce'), JSON.stringify(commereceContent), (err) => {
  if (err) throw err;
  console.log(`File "${filePath('commerce')}" has been created successfully.`);
});

if (!fs.existsSync(directoryPath('support'))) {
  fs.mkdirSync(directoryPath('support'), { recursive: true });
}

fs.writeFile(filePath('support'), JSON.stringify(supportContent), (err) => {
  if (err) throw err;
  console.log(`File "${filePath('support')}" has been created successfully.`);
});

if (!fs.existsSync(directoryPath('super-admin'))) {
  fs.mkdirSync(directoryPath('super-admin'), { recursive: true });
}

fs.writeFile(filePath('super-admin'), JSON.stringify(superAdminContent), (err) => {
  if (err) throw err;
  console.log(
    `File "${filePath('super-admin')}" has been created successfully.`
  );
});
