import Flurry from 'react-native-flurry-sdk';
// import analytics from '@react-native-firebase/analytics';
export default {
  get name() {
    return 'AnalyticsService';
  },
  start(params) {
    new Flurry.Builder()
      .withCrashReporting(true)
      .withLogEnabled(true)
      .withLogLevel(Flurry.LogLevel.DEBUG)
      .build(params);
  },

  getVersion() {
    // Example to get Flurry versions.
    Flurry.getVersions().then((versions) => {
      console.log(
        'Versions: ' +
          versions.agentVersion +
          ' : ' +
          versions.releaseVersion +
          ' : ' +
          versions.sessionId
      );
    });
  },

  setUser(user) {
    // Set user properties.
    Flurry.UserProperties.set(
      Flurry.UserProperties.PROPERTY_REGISTERED_USER,
      'True'
    );

    //userId, mobilenumber, workspaceId, workspaceName
    // console.log('setUserPreferences', user);
    const { id } = user;
    if (id) {
      Flurry.setUserId(id);
    }
  },

  async logEvent(params) {
    const { action, category } = params;
    Flurry.logEvent(action);
    // await analytics().logEvent(action, {
    //   category,
    // });
  },

  getInstance() {
    return Flurry;
  },
};
