import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';
// import {progressImportsSlice} from '../ProgressImports/ProgressImportslice';
// import {getProgressInvoiceById} from '../ProgressImports/ProgressImportselectors';

export const DownloadsAdapter = createEntityAdapter({
  // Keep the "all IDs" array sorted based on book titles
  selectId: (download) => download?.id,
  // sortComparer: (a, b) =>
  //   b.creationTime.toString().localeCompare(a.creationTime.toString()),
});

export const downloadsSlice = createSlice({
  name: 'downloads',
  initialState: DownloadsAdapter.getInitialState(),
  reducers: {
    addDownload: DownloadsAdapter.addOne,
    addDownloads: DownloadsAdapter.addMany,
    updateDownload: DownloadsAdapter.upsertOne,
    updateDownloads: DownloadsAdapter.upsertMany,
    removeDownload: DownloadsAdapter.removeOne,
    removeDownloads: DownloadsAdapter.removeMany,
    getDownloadsSuccess(state, action) {
      console.log('in get Download success', state, action);

      DownloadsAdapter.upsertMany(state, action.payload);

      console.log('state', state);
      return state;
    },
    getDownloadsFailed(state, action) {
      console.log('in get Download failure', state, action);
    },
  },
  //   extraReducers: {
  //     [progressImportslice.actions.uploadImportsuccess]: (state, action) => {
  //       const id = action.payload;
  //       const Import = getProgressInvoiceById(id);
  //       console.log('in Import add success Import slice', id, Import);
  //       ImportAdapter.upsertOne(state, Import);
  //       return state;
  //     },
  //   },
});

export const {
  addDownload,
  addDownloads,
  updateDownload,
  updateDownloads,
  removeDownload,
  removeDownloads,
  getDownloadsSuccess,
  getDownloadsFailed,
} = downloadsSlice.actions;

export default downloadsSlice.reducer;
