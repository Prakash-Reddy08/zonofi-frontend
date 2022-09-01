import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';
// import {progressImportsSlice} from '../ProgressImports/ProgressImportslice';
// import {getProgressInvoiceById} from '../ProgressImports/ProgressImportselectors';

export const ImportAdapter = createEntityAdapter({
  // Keep the "all IDs" array sorted based on book titles
  selectId: (imports) => imports?.id,
  sortComparer: (a, b) =>
    b.creationTime.toString().localeCompare(a.creationTime.toString()),
});

export const importsSlice = createSlice({
  name: 'imports',
  initialState: ImportAdapter.getInitialState(),
  reducers: {
    addImport: ImportAdapter.addOne,
    addImports: ImportAdapter.addMany,
    updateImport: ImportAdapter.upsertOne,
    updateImports: ImportAdapter.upsertMany,
    removeImport: ImportAdapter.removeOne,
    removeImports: ImportAdapter.removeMany,
    getImportsSuccess(state, action) {
      console.log('in get Import success', state, action);
      ImportAdapter.setAll(state, action.payload);

      console.log('state', state);
      return state;
    },
    getImportsFailed(state, action) {
      console.log('in get Import failure', state, action);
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
  addImport,
  addImports,
  updateImport,
  updateImports,
  removeImport,
  removeImports,
  getImportsSuccess,
  getImportsFailed,
} = importsSlice.actions;

export default importsSlice.reducer;
