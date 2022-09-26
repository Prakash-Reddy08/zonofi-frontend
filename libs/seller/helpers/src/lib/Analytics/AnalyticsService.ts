// import ReactGA from 'react-ga';
import GA4React from 'ga-4-react';
import { envConfig } from '../envConfig';
// import { firebaseApp } from '../FCM/Firebase';

const ga4react = new GA4React(
  envConfig.getConfigValue('GA_API_MEASUREMENT_ID')
);

export default {
  get name() {
    return 'AnalyticsService';
  },
  start(user) {
    ga4react
      .initialize()
      .then((ga) => {
        ga.gtag('set', 'user_properties', {
          userId: user?.id,
          mobile: user?.mobile,
          workspaceId: user?.workspaceId,
        });
      })
      .catch((err) => {
        console.error(err);
      });
    this.setUser(user);
  },

  setUser(user) {
    // ga4react.set(user);
    // console.log('isInitialized', GA4React.isInitialized());
    switch (GA4React.isInitialized()) {
      case true:
        const ga4 = GA4React.getGA4React();
        if (ga4) {
          ga4.gtag('set', 'user_properties', {
            userId: user?.id,
            mobile: user?.mobile,
            workspaceId: user?.workspaceId,
          });
        }
        break;
      default:
      case false:
        ga4react
          .initialize()
          .then((ga) => {
            // console.log('set', user);
            ga.gtag('set', 'user_properties', {
              userId: user?.id,
              mobile: user?.mobile,
              workspaceId: user?.workspaceId,
            });
          })
          .catch((err) => {
            console.error(err);
          });
        break;
    }
    // firebaseApp.analytics().setUserProperties({
    //   userId: user?.id,
    //   mobile: user?.mobile,
    //   workspaceId: user?.workspaceId
    // });
  },

  logEvent(event) {
    const { category, action } = event;
    switch (GA4React.isInitialized()) {
      case true:
        const ga4 = GA4React.getGA4React();
        if (ga4) {
          ga4.gtag('event', action, { category });
        }
        break;
      default:
      case false:
        ga4react
          .initialize()
          .then((ga) => {
            // console.log('event', action, category);
            ga.gtag('event', action, { category });
          })
          .catch((err) => {
            console.error(err);
          });
        break;
    }
    // firebaseApp.analytics().logEvent(action);
    // console.log('logEvent web', event);
  },

  pageView(path) {
    const { pathName, location, title } = path;
    switch (GA4React.isInitialized()) {
      case true:
        const ga4 = GA4React.getGA4React();
        if (ga4) {
          ga4.pageview(pathName, location, title);
        }
        break;
      default:
      case false:
        ga4react
          .initialize()
          .then((ga) => {
            // console.log('props inside', path);
            ga.pageview(pathName, location, title);
          })
          .catch((err) => {
            console.error(err);
          });
        break;
    }
    // firebaseApp.analytics().setCurrentScreen(pathName);
  },

  getInstance() {
    return GA4React;
  },
};
