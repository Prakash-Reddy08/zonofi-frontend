import { ImportAdapter } from './importsSlice';
import { store } from '../../root/ReduxStore';

export const importSelectors = ImportAdapter.getSelectors(
  //@ts-ignore
  (state) => state.imports
);

export const importNativeSelectors = ImportAdapter.getSelectors();

export const getAllImports = (imports) => {
  if (!imports) {
    console.log('getAllImports', store.getState().importsData.imports);
    imports = store.getState().importsData.imports;
  }
  console.log('getAllImports', importNativeSelectors.selectAll(imports));
  return importNativeSelectors.selectAll(imports);
};
export const getAllImportIds = (imports) => {
  return importNativeSelectors.selectIds(imports);
};
export const getImportById = (id, imports) => {
  if (!imports) {
    imports = store.getState().importsData.imports;
  }
  return importNativeSelectors.selectById(imports, id);
};
export const getImportCount = (imports) => {
  if (!imports) {
    imports = store.getState().importsData.imports;
  }
  return importNativeSelectors.selectTotal(imports);
};
