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

// New interface for individual template
export interface TemplateData {
  id: string; // Unique identifier for each template
  templateName: string;
  templateCategory: TemplateCategory | '';
  templateLanguage: Languages | '';
  templateComponents: ComponentType[];
}

export interface ConfigState {
  catologueView: CatalogueView;
  fieldAutomationConfig: FieldAutomationConfig;
  refreshTemplateList: boolean;
  lastUpdated?: LastUpdated[];
  isTemplateListLoading: boolean;

  // Multi-template support
  templates: TemplateData[]; // Array of all templates
  activeTemplateId: string | null; // Currently selected template

  selectedWabaUser: any;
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
  templates: [],
  activeTemplateId: null,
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

    // NEW: Add a new template
    addTemplate(state, action: PayloadAction<Partial<TemplateData>>) {
      const newTemplate: TemplateData = {
        id: action.payload.id || `template_${Date.now()}`,
        templateName: action.payload.templateName || '',
        templateCategory: action.payload.templateCategory || 'UTILITY',
        templateLanguage: action.payload.templateLanguage || 'en',
        templateComponents: action.payload.templateComponents || [
          {
            type: ComponentTypeEnum.BODY,
            text: '',
            example: { body_text: [[]] },
          },
        ],
      };
      state.templates.push(newTemplate);
      state.activeTemplateId = newTemplate.id;
    },

    // NEW: Remove a template
    removeTemplate(state, action: PayloadAction<string>) {
      const index = state.templates.findIndex((t) => t.id === action.payload);
      if (index !== -1) {
        state.templates.splice(index, 1);
        // If removed template was active, set active to first template or null
        if (state.activeTemplateId === action.payload) {
          state.activeTemplateId =
            state.templates.length > 0 ? state.templates[0].id : null;
        }
      }
    },

    // NEW: Set active template
    setActiveTemplate(state, action: PayloadAction<string>) {
      state.activeTemplateId = action.payload;
    },

    // NEW: Update specific template field
    updateTemplate(
      state,
      action: PayloadAction<{
        id: string;
        updates: Partial<TemplateData>;
      }>
    ) {
      const template = state.templates.find((t) => t.id === action.payload.id);
      if (template) {
        Object.assign(template, action.payload.updates);
      }
    },

    // NEW: Update template name
    updateTemplateName(
      state,
      action: PayloadAction<{ id: string; name: string }>
    ) {
      const template = state.templates.find((t) => t.id === action.payload.id);
      if (template) {
        template.templateName = action.payload.name;
      }
    },

    // NEW: Update template language
    updateTemplateLanguage(
      state,
      action: PayloadAction<{ id: string; language: Languages | '' }>
    ) {
      const template = state.templates.find((t) => t.id === action.payload.id);
      if (template) {
        template.templateLanguage = action.payload.language;
      }
    },

    // NEW: Update template category
    updateTemplateCategory(
      state,
      action: PayloadAction<{ id: string; category: TemplateCategory | '' }>
    ) {
      const template = state.templates.find((t) => t.id === action.payload.id);
      if (template) {
        template.templateCategory = action.payload.category;
      }
    },

    // NEW: Update template components
    updateTemplateComponents(
      state,
      action: PayloadAction<{ id: string; components: ComponentType[] }>
    ) {
      const template = state.templates.find((t) => t.id === action.payload.id);
      if (template) {
        template.templateComponents = action.payload.components;
      }
    },

    // NEW: Duplicate a template
    duplicateTemplate(state, action: PayloadAction<string>) {
      const original = state.templates.find((t) => t.id === action.payload);
      if (original) {
        const duplicated: TemplateData = {
          ...original,
          id: `template_${Date.now()}`,
          templateName: `${original.templateName}_copy`,
        };
        state.templates.push(duplicated);
        state.activeTemplateId = duplicated.id;
      }
    },

    // NEW: Clear all templates
    clearAllTemplates(state) {
      state.templates = [];
      state.activeTemplateId = null;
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
  addTemplate,
  removeTemplate,
  setActiveTemplate,
  updateTemplate,
  updateTemplateName,
  updateTemplateLanguage,
  updateTemplateCategory,
  updateTemplateComponents,
  duplicateTemplate,
  clearAllTemplates,
  updateSelectedWabaUser,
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

// NEW SELECTORS
export const getAllTemplates = createSelector(
  getConfigState,
  (state) => state.templates
);

export const getActiveTemplateId = createSelector(
  getConfigState,
  (state) => state.activeTemplateId
);

export const getActiveTemplate = createSelector(
  getConfigState,
  (state) =>
    state.templates.find((t) => t.id === state.activeTemplateId) || null
);

export const getTemplateById = (id: string) =>
  createSelector(
    getConfigState,
    (state) => state.templates.find((t) => t.id === id) || null
  );

export const getTemplateName = createSelector(
  getActiveTemplate,
  (template) => template?.templateName || ''
);

export const getTemplateCategory = createSelector(
  getActiveTemplate,
  (template) => template?.templateCategory || ''
);

export const getTemplateLanguage = createSelector(
  getActiveTemplate,
  (template) => template?.templateLanguage || ''
);

export const getTemplateComponents = createSelector(
  getActiveTemplate,
  (template) => template?.templateComponents || []
);

export const getSelectedWabaUser = createSelector(
  getConfigState,
  (state) => state.selectedWabaUser
);
