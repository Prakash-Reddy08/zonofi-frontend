const cloudfronts = require('./cloudfronts.json');
const fs = require('fs');
const path = require('path');
var shell = require('shelljs');
const commerce = require('../apps/commerce-web-app/project.json');
const superAdmin = require('../apps/super-admin-web-app/project.json');
const support = require('../apps/support-web-app/project.json');
const comms = require('../apps/comms-web-app/project.json');


const podName = process.argv[2];

const devCloudfronts = cloudfronts[podName]['devCloudfronts'];


const getHostUrl = (CDN) => {
  return `https://${CDN}.cloudfront.net`;
};

const getContent = (jsonObj, CDN) => {
  return {
    ...jsonObj,
    targets: {
      ...jsonObj.targets,
      serve: {
        ...jsonObj.targets.serve,
        options: {
          ...jsonObj.targets.serve.options,
          host: getHostUrl(CDN),
          port: 443,
        },
      },
      'serve-static': {
        ...jsonObj.targets['serve-static'],
        options: {
          ...jsonObj.targets['serve-static'].options,
          host: getHostUrl(CDN),
          port: 443,
        },
      },
    },
  };
};

const filePath = (mApp) =>
  path.join(__dirname, `../apps/${mApp}-web-app/project.json`);
const directoryPath = (mApp) => path.join(__dirname, `..apps/${mApp}-web-app`);

if (!fs.existsSync(directoryPath('commerce'))) {
  fs.mkdirSync(directoryPath('commerce'), { recursive: true });
}

fs.writeFile(
  filePath('commerce'),
  JSON.stringify(getContent(commerce, devCloudfronts.commerce), null, 2),
  (err) => {
    if (err) throw err;
    console.log(
      `File "${filePath('commerce')}" has been created successfully.`
    );
  }
);

if (!fs.existsSync(directoryPath('support'))) {
  fs.mkdirSync(directoryPath('support'), { recursive: true });
}

fs.writeFile(
  filePath('support'),
  JSON.stringify(getContent(support, devCloudfronts.support), null, 2),
  (err) => {
    if (err) throw err;
    console.log(`File "${filePath('support')}" has been created successfully.`);
  }
);

if (!fs.existsSync(directoryPath('super-admin'))) {
  fs.mkdirSync(directoryPath('super-admin'), { recursive: true });
}

fs.writeFile(
  filePath('super-admin'),
  JSON.stringify(
    getContent(superAdmin, devCloudfronts['super-admin']),
    null,
    2
  ),
  (err) => {
    if (err) throw err;
    console.log(
      `File "${filePath('super-admin')}" has been created successfully.`
    );
  }
);


fs.writeFile(
  filePath('comms'),
  JSON.stringify(getContent(comms, devCloudfronts['comms']), null, 2),
  (err) => {
    if (err) throw err;
    console.log(`File "${filePath('comms')}" has been created successfully.`);
  }
);
