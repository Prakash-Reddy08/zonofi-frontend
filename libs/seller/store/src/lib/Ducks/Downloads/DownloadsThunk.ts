import { addDownload } from './DownloadsSlice';
import _identity from 'lodash/identity';
import _pickBy from 'lodash/pickBy';
import { bugsnagService } from '@zonofi/seller-utilities';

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
