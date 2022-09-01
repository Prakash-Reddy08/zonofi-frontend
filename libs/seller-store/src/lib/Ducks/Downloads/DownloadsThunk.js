import axios from 'axios';
import { userOperations } from '../User';
import { getDownloadsSuccess, addDownload } from './DownloadsSlice';
import _identity from 'lodash/identity';
import _pickBy from 'lodash/pickBy';
import { envConfig } from '../../../Config/envConfig';
import { bugsnagService } from '../../../Bugsnag/BugsnagService';

export const createDownloadTask = (payload) => async (dispatch) => {
  try {
    dispatch(addDownload(payload));
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      bugsnagService.notify({ error: 'Error in create download task' });
      console.log('error in create download Task', err);
      // ToastAndroid.showWithGravityAndOffset(
      //   'Error getting workspaces.',
      //   ToastAndroid.LONG,
      //   ToastAndroid.BOTTOM,
      //   0,
      //   150,
      // );
    }
  }
};
