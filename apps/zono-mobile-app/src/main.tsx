import { AppRegistry } from 'react-native';
import 'react-native-gesture-handler';
import 'react-native-get-random-values';
import App from './app/App';
import NewRelic from 'newrelic-react-native-agent';
import * as appVersion from '../package.json';
import { getConfigValue, isIos } from '@zonofi/common';
import Bugsnag from '@bugsnag/react-native';

let appToken;

if (isIos()) {
  appToken = getConfigValue('NEW_RELIC_IOS_TOKEN');
} else {
  appToken = getConfigValue('NEW_RELIC_ANDROID_TOKEN');
}

// Only run in dev mode
if (__DEV__) {
  // Hook fetch to log requests
  global._fetch = global._fetch ?? fetch;
  global.fetch = async (uri, options, ...args) => {
    const response = await global._fetch!(uri, options, ...args);

    const clonedResponse = response.clone();
    let parsedBody: any;
    try {
      parsedBody = await clonedResponse.json();
    } catch (e) {
      try {
        parsedBody = await clonedResponse.text();
      } catch {
        parsedBody = '<unreadable>';
      }
    }

    console.log(`Fetch ${uri?.url} `, {
      request: { uri, options, ...args },
      status: response.status,
      ok: response.ok,
      response: parsedBody,
    });

    return response;
  };
}

const agentConfiguration = {
  //Android Specific
  // Optional:Enable or disable collection of event data.
  analyticsEventEnabled: true,

  // Optional:Enable or disable crash reporting.
  crashReportingEnabled: true,

  // Optional:Enable or disable interaction tracing. Trace instrumentation still occurs, but no traces are harvested. This will disable default and custom interactions.
  interactionTracingEnabled: true,

  // Optional:Enable or disable reporting successful HTTP requests to the MobileRequest event type.
  networkRequestEnabled: true,

  // Optional:Enable or disable reporting network and HTTP request errors to the MobileRequestError event type.
  networkErrorRequestEnabled: true,

  // Optional:Enable or disable capture of HTTP response bodies for HTTP error traces, and MobileRequestError events.
  httpResponseBodyCaptureEnabled: true,

  // Optional:Enable or disable agent logging.
  loggingEnabled: true,

  // Optional:Specifies the log level. Omit this field for the default log level.
  // Options include: ERROR (least verbose), WARNING, INFO, VERBOSE, AUDIT (most verbose).
  logLevel: NewRelic.LogLevel.INFO,

  // iOS Specific
  // Optional:Enable/Disable automatic instrumentation of WebViews
  webViewInstrumentation: true,

  // Optional:Set a specific collector address for sending data. Omit this field for default address.
  // collectorAddress: "",

  // Optional:Set a specific crash collector address for sending crashes. Omit this field for default address.
  // crashCollectorAddress: ""
};

const env = getConfigValue('ENV');

if (!__DEV__) {
  try {
    NewRelic.startAgent(appToken, agentConfiguration);
    NewRelic.setJSAppVersion(appVersion.version);
    if (env === 'prod') Bugsnag.start();
  } catch (err) {
    console.error('Failed to start New Relic agent', err);
  }
}

AppRegistry.registerComponent('ZoTok', () => App);
