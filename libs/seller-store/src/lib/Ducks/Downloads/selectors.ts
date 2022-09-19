import { DownloadsAdapter } from './DownloadsSlice';
import { store } from '../../root/ReduxStore';
import { userOperations } from '../User';

export const downloadSelectors = DownloadsAdapter.getSelectors(
  //@ts-ignore
  (state) => state.downloads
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
  const downloads = store.getState().downloadsData.downloads;
  const user = userOperations.getUser();

  const downloadEntities = downloadNativeSelectors.selectAll(downloads).filter(
    (download) =>
      //@ts-ignore
      download.workspaceId === user.workspaceId &&
      //@ts-ignore
      download.taskType === 'ledger' &&
      //@ts-ignore
      download.status === 'P'
  );

  return downloadEntities;
};

export const getPendingChequeDownloadTasks = (id) => {
  const downloads = store.getState().downloadsData.downloads;
  const user = userOperations.getUser();

  const downloadEntities = downloadNativeSelectors.selectAll(downloads).filter(
    (download) =>
      //@ts-ignore
      download.workspaceId === user.workspaceId &&
      //@ts-ignore
      download.taskType === 'PAYMENTINSTRUMENT' &&
      //@ts-ignore
      download.status === 'P'
  );

  return downloadEntities;
};

export const getPendingOrderDownloadTasks = (id) => {
  const downloads = store.getState().downloadsData.downloads;
  const user = userOperations.getUser();

  const downloadEntities = downloadNativeSelectors.selectAll(downloads).filter(
    (download) =>
      //@ts-ignore
      download.workspaceId === user.workspaceId &&
      //@ts-ignore
      download.taskType === 'order' &&
      //@ts-ignore
      download.status === 'P'
  );

  return downloadEntities;
};
