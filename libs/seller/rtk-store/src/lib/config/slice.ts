import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CatalogueView, ConfigModule, FieldAutomationConfig } from './model';
import { configApi } from './api';
import { RootState } from '../root';

const CONFIQ_FEATURE_KEY = 'ConfigSettings';

interface LastUpdated {
  lastUpdated: string;
  updatedDate: string;
}

interface ConfigState {
  catologueView: CatalogueView;
  fieldAutomationConfig: FieldAutomationConfig;
  refreshTemplateList: boolean;
  lastUpdated?: LastUpdated[];
  isTemplateListLoading: boolean;
}

const initialState: ConfigState = {
  catologueView: CatalogueView.ListView,
  refreshTemplateList: false,
  lastUpdated: [],
  fieldAutomationConfig: {
    enableGeoTagging: false,
    geoFencingRadius: 100,
    enableTripStockEntry: false,
    disableRetailingWithoutCheckIn: false,
  },
  isTemplateListLoading: false,
};

export const configSlice = createSlice({
  name: CONFIQ_FEATURE_KEY,
  initialState,
  reducers: {
    updateCatalogConfig(state, action: PayloadAction<CatalogueView>) {
      state.catologueView = action.payload;
    },
    updateFieldAutomationConfig(
      state,
      action: PayloadAction<Partial<FieldAutomationConfig>>
    ) {
      const oldConfig = state.fieldAutomationConfig || {
        enableGeoTagging: false,
        geoFencingRadius: 100,
        enableTripStockEntry: false,
        disableRetailingWithoutCheckIn: false,
      };
      state.fieldAutomationConfig = {
        ...oldConfig,
        ...action.payload,
      };
    },
    updateRefreshTemplateList(state, action: PayloadAction<boolean>) {
      state.refreshTemplateList = action.payload;
    },
    updateIsTemplateListLoading(state, action: PayloadAction<boolean>) {
      state.isTemplateListLoading = action.payload;
    },
    updateLastUpdated(
      state,
      action: PayloadAction<{ lastUpdated: string; updatedDate: string }>
    ) {
      const { lastUpdated, updatedDate } = action.payload;
      const existingEntryIndex = state.lastUpdated?.findIndex(
        (entry) => entry.updatedDate === updatedDate
      );
      if (existingEntryIndex && existingEntryIndex !== -1) {
        if (state.lastUpdated && state.lastUpdated[existingEntryIndex]) {
          state.lastUpdated[existingEntryIndex] = {
            ...state.lastUpdated[existingEntryIndex],
            lastUpdated,
          };
        }
      } else {
        state.lastUpdated?.push({ lastUpdated, updatedDate });
      }
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      configApi.endpoints.getConfigDetails.matchFulfilled,
      (state, action) => {
        const originalArgs = action.meta.arg.originalArgs;
        const config = action?.payload?.config;
        switch (originalArgs.module) {
          case ConfigModule.CATALOGUE: {
            configSlice.caseReducers.updateCatalogConfig(state, {
              ...action,
              payload: config?.catalogueView ?? CatalogueView.ListView,
            });
            break;
          }
          case ConfigModule.FIELD_AUTOMATION: {
            configSlice.caseReducers.updateFieldAutomationConfig(state, {
              ...action,
              payload: {
                enableGeoTagging: config.enableGeoTagging,
                disableRetailingWithoutCheckIn:
                  config.disableRetailingWithoutCheckIn,
                enableTripStockEntry: config.enableTripStockEntry,
                geoFencingRadius: config.geoFencingRadius,
              },
            });
            break;
          }
          default:
            break;
        }
      }
    );
  },
});

export const {
  updateCatalogConfig,
  updateRefreshTemplateList,
  updateLastUpdated,
  updateIsTemplateListLoading,
} = configSlice.actions;

export const getConfigState = (rootState: RootState): ConfigState =>
  rootState[CONFIQ_FEATURE_KEY];

export const getCatalogConfig = createSelector(
  getConfigState,
  (state) => state.catologueView
);

export const getFieldAutomationConfig = createSelector(
  getConfigState,
  (state) => state.fieldAutomationConfig
);

export const getRefreshTemplateList = createSelector(
  getConfigState,
  (state) => state.refreshTemplateList
);

export const getLastUpdated = createSelector(
  getConfigState,
  (state) => state.lastUpdated
);

export const getIsTemplateListLoading = createSelector(
  getConfigState,
  (state) => state.isTemplateListLoading
);
