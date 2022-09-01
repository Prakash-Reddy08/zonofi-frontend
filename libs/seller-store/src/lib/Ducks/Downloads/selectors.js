import {DownloadsAdapter} from './DownloadsSlice';
import {store} from '../../../App';
import {userOperations} from '../User';

export const downloadSelectors = DownloadsAdapter.getSelectors(
  (state) => state.downloads,
);

export const downloadNativeSelectors = DownloadsAdapter.getSelectors();

export const getAllDownloads = (downloads) => {
  if (!downloads) {
    downloads = store.getState().downloadsData.downloads;
  }
  return downloadNativeSelectors.selectAll(downloads);
};
export const getAllDownloadIds = (downloads) => {
  return downloadNativeSelectors.selectIds(downloads);
};
export const getDownloadById = (id, downloads) => {
  if (!downloads) {
    downloads = store.getState().downloadsData.downloads;
  }
  return downloadNativeSelectors.selectById(downloads, id);
};
export const getDownloadCount = (downloads) => {
  if (!downloads) {
    downloads = store.getState().downloadsData.downloads;
  }
  return downloadNativeSelectors.selectTotal(downloads);
};

export const getPendingLedgerDownloadTasks = (id) => {
  let downloads = store.getState().downloadsData.downloads;
  let user = userOperations.getUser();

  let downloadEntities = downloadNativeSelectors
    .selectAll(downloads)
    .filter(
      (download) =>
        download.workspaceId === user.workspaceId &&
        download.taskType === 'ledger' &&
        download.status === 'P',
    );

  return downloadEntities;
};

export const getPendingChequeDownloadTasks = (id) => {
  const downloads = store.getState().downloadsData.downloads;
  const user = userOperations.getUser();

  const downloadEntities = downloadNativeSelectors
    .selectAll(downloads)
    .filter(
      (download) =>
        download.workspaceId === user.workspaceId &&
        download.taskType === 'PAYMENTINSTRUMENT' &&
        download.status === 'P',
    );

  return downloadEntities;
};

export const getPendingOrderDownloadTasks = (id) => {
  const downloads = store.getState().downloadsData.downloads;
  const user = userOperations.getUser();

  const downloadEntities = downloadNativeSelectors
    .selectAll(downloads)
    .filter(
      (download) =>
        download.workspaceId === user.workspaceId &&
        download.taskType === 'order' &&
        download.status === 'P',
    );

  return downloadEntities;
};
