var ncp = require('ncp').ncp;

module.exports = {
  on_env: async function (env) {
    const basePath = `./config/${env.APP}`;
    const environmentsBasePath = `${basePath}/environments/${env.NX_ENV}`;
    const configCommonBasePath = `${basePath}/common`;

    console.log(
      `Running rnuc for this app ${env.APP} and this environment ${env.NX_ENV}`
    );
    //Android
    //Replace Google-Serives Json
    const googleServicesSourceEnvironmentFile = `${environmentsBasePath}/google-services.json`;
    const googleServicesDestEnvironmentFile = `./apps/zono-mobile-app/android/app/google-services.json`;

    ncp(
      googleServicesSourceEnvironmentFile,
      googleServicesDestEnvironmentFile,
      (err) => {
        if (err) {
          return console.error(err);
        }
        console.log('copied android resources!');
      }
    );

    // Copy Android res folder
    const resSourceFolder = `${configCommonBasePath}/android/res`;
    const resDestFolder = './apps/zono-mobile-app/android/app/src/main/res/';
    ncp(resSourceFolder, resDestFolder, (err) => {
      if (err) {
        return console.error(err);
      }
      console.log('copied android assets!');
    });

    //IOS
    //Replace Google-Serives Plist
    const googleServicesIOSSourceEnvironmentFile = `${environmentsBasePath}/GoogleService-Info.plist`;
    const googleServicesIOSDestEnvironmentFile = `./apps/zono-mobile-app/ios/GoogleService-Info.plist`;

    ncp(
      googleServicesIOSSourceEnvironmentFile,
      googleServicesIOSDestEnvironmentFile,
      (err) => {
        if (err) {
          return console.error(err);
        }
        console.log('copied android resources!');
      }
    );

    // Copy iOS icon set
    const xcassetsSourceFolder = `${configCommonBasePath}/ios/AppIcon.appiconset/`;
    const xcassetsDestFolder =
      './apps/zono-mobile-app/ios/Pharmconnect2/Images.xcassets/AppIcon.appiconset/';
    ncp(xcassetsSourceFolder, xcassetsDestFolder, (err) => {
      if (err) {
        return console.error(err);
      }
      console.log('copied ios xcassets!');
    });
  },
};
