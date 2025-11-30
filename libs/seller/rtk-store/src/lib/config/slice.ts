import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  CatalogueView,
  ComponentType,
  ComponentTypeEnum,
  ConfigModule,
  FieldAutomationConfig,
  Languages,
  TemplateCategory,
} from './model';
import { configApi } from './api';
import { RootState } from '../root/root-types';

const CONFIQ_FEATURE_KEY = 'ConfigSettings';

export interface LastUpdated {
  lastUpdated: string;
  updatedDate: string;
}

export interface TemplatesData {
  id: string;
  templateComponents: ComponentType[];
}
const dummyTemplates: TemplatesData[] = [
  {
    id: 'template_1',
    templateComponents: [
      {
        type: ComponentTypeEnum.HEADER,
        text: 'Welcome!',
        example: { header_handle: ['Welcome Header'] },
        format: 'TEXT', // ✅ REQUIRED
      },
      {
        type: ComponentTypeEnum.BODY,
        text: 'Hello {{1}}, thanks for joining our service.',
        example: { body_text: [['John']] },
        // ❗ Add if required by BodyComponent
      },
      {
        type: ComponentTypeEnum.FOOTER,
        text: 'Reply STOP to unsubscribe',
      },
    ],
  },
  {
    id: 'template_2',
    templateComponents: [
      {
        type: ComponentTypeEnum.HEADER,
        text: 'Order Update',
        example: { header_handle: ['Order Update'] },
        format: 'TEXT',
      },
      {
        type: ComponentTypeEnum.BODY,
        text: 'Your order #{{1}} has been shipped!',
        example: { body_text: [['12345']] },
      },
      {
        type: ComponentTypeEnum.FOOTER,
        text: 'Thanks for shopping with us!',
      },
    ],
  },
];

export interface ConfigState {
  catologueView: CatalogueView;
  fieldAutomationConfig: FieldAutomationConfig;
  refreshTemplateList: boolean;
  lastUpdated?: LastUpdated[];
  isTemplateListLoading: boolean;
  templateName: string;
  templateCategory: TemplateCategory | '';
  templateLanguage: Languages | '';
  templates: TemplatesData[];
  activeTemplateId: string | undefined;
  selectedWabaUser: any;
}

const initialState: ConfigState = {
  catologueView: CatalogueView.ListView,
  refreshTemplateList: false,
  lastUpdated: [],
  templateCategory: 'UTILITY',
  templateLanguage: 'en',
  templateName: '',
  templates: dummyTemplates,
  // templateComponents: [
  //   {
  //     type: ComponentTypeEnum.BODY,
  //     text: '',
  //     example: { body_text: [] },
  //   },
  // ],
  activeTemplateId: undefined,
  fieldAutomationConfig: {
    enableGeoTagging: false,
    geoFencingRadius: 100,
    enableTripStockEntry: false,
    disableRetailingWithoutCheckIn: false,
  },
  isTemplateListLoading: false,
  selectedWabaUser: {},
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
    updateTemplateName(state, action: PayloadAction<string>) {
      state.templateName = action.payload;
    },
    updateTemplateLanguage(state, action: PayloadAction<Languages | ''>) {
      state.templateLanguage = action.payload;
    },
    updateTemplateCategory(
      state,
      action: PayloadAction<TemplateCategory | ''>
    ) {
      state.templateCategory = action.payload;
    },
    updateTemplateComponents(state, action: PayloadAction<ComponentType[]>) {
      const template = state.templates?.find(
        (t) => t.id === state.activeTemplateId
      );
      if (template) {
        template.templateComponents = action.payload;
      }
    },
    updateSelectedWabaUser(state, action: PayloadAction<string>) {
      state.selectedWabaUser = action.payload;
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
    createTemplate(
      state,
      action: PayloadAction<{ id: string; templateComponents: ComponentType[] }>
    ) {
      state.templates.push(action.payload);
    },
    setActiveTemplate(state, action: PayloadAction<string | undefined>) {
      state.activeTemplateId = action.payload;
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
  updateTemplateName,
  updateTemplateCategory,
  updateTemplateLanguage,
  updateSelectedWabaUser,
  updateTemplateComponents,
  setActiveTemplate,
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
export const getTemplateName = createSelector(
  getConfigState,
  (state) => state.templateName
);
export const getTemplateCategory = createSelector(
  getConfigState,
  (state) => state.templateCategory
);
export const getTemplateLanguage = createSelector(
  getConfigState,
  (state) => state.templateLanguage
);
export const getTemplateComponents = createSelector(getConfigState, (state) => {
  const active = state.templates.find((t) => t.id === state.activeTemplateId);
  return active?.templateComponents || [];
});

export const getSelectedWabaUser = createSelector(
  getConfigState,
  (state) => state.selectedWabaUser
);

export const getAllTemplate = createSelector(
  getConfigState,
  (state) => state.templates
);
export const getActiveTemplateId = createSelector(
  getConfigState,
  (state) => state.activeTemplateId
);
