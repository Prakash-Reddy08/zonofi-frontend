//import Bugsnag from '@bugsnag/js';

class BugsnagService {
  // start = (params) => {
  //   Bugsnag.start(params);
  // };
  // notify = ({ error, metadata = null, severity = 'error' }) => {
  //   const customError = new Error(error);
  //   console.log('notifying bugsnag...', customError.message);
  //   Bugsnag.notify(customError, (event) => {
  //     event.severity = severity;
  //     if (metadata) {
  //       event.addMetadata(metadata.key, metadata.value);
  //     }
  //   });
  // };
  // getInstance = () => {
  //   return Bugsnag;
  // };

  start = (params) => {
    console.log('shit');
  };
  notify = ({ error, metadata = null, severity = 'error' }) => {
    console.log('shit');
  };
  getInstance = () => {
    return 'Bugsnag';
  };
}

export const bugsnagService = new BugsnagService();
