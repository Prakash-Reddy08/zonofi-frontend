import { ImportAdapter } from './slice';
import { store } from '../root';
import { EntityId, EntityState } from '@reduxjs/toolkit';

export const importSelectors = ImportAdapter.getSelectors(
  //@ts-ignore
  (state) => state.imports
);

export const importNativeSelectors = ImportAdapter.getSelectors();

export const getAllImports = (imports: any) => {
  if (!imports) {
    console.log('getAllImports', store.getState().imports);
    imports = store.getState().imports.entities;
  }
  console.log('getAllImports', importNativeSelectors.selectAll(imports));
  return importNativeSelectors.selectAll(imports);
};
export const getAllImportIds = (imports: EntityState<unknown>) => {
  return importNativeSelectors.selectIds(imports);
};
export const getImportById = (id: EntityId, imports: EntityState<unknown>) => {
  if (!imports) {
    imports = store.getState().imports;
  }
  return importNativeSelectors.selectById(imports, id);
};
export const getImportCount = (imports: EntityState<unknown>) => {
  if (!imports) {
    imports = store.getState().imports;
  }
  return importNativeSelectors.selectTotal(imports);
};
