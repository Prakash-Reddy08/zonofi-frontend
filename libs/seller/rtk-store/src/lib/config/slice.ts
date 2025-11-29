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
  templateComponents: ComponentType[];
}

export interface ConfigState {
  catologueView: CatalogueView;
  fieldAutomationConfig: FieldAutomationConfig;
  refreshTemplateList: boolean;
  templateCategory: TemplateCategory | '';
  templateName: string;
  templateLanguage: Languages | '';
  lastUpdated?: LastUpdated[];
  isTemplateListLoading: boolean;
  // Multi-template support
  templates: TemplateData[]; // Array of all templates
  activeTemplateId: string | null; // Currently selected template
  selectedWabaUser: any;
}

const dummyTemplates = [
  {
    id: 'template_1',
    templateComponents: [
      {
        type: ComponentTypeEnum.HEADER,
        text: 'Welcome!',
        example: { header_text: ['Welcome Header'] },
      },
      {
        type: ComponentTypeEnum.BODY,
        text: 'Hello {{1}}, thanks for joining our service.',
        example: { body_text: [['John']] },
      },
      {
        type: ComponentTypeEnum.FOOTER,
        text: 'Reply STOP to unsubscribe',
        example: { footer_text: ['STOP'] },
      },
    ],
  },
  {
    id: 'template_2',
    templateComponents: [
      {
        type: ComponentTypeEnum.HEADER,
        text: 'Order Update',
        example: { header_text: ['Order Update'] },
      },
      {
        type: ComponentTypeEnum.BODY,
        text: 'Your order #{{1}} has been shipped!',
        example: { body_text: [['12345']] },
      },
      {
        type: ComponentTypeEnum.FOOTER,
        text: 'Thanks for shopping with us!',
        example: { footer_text: ['Thanks'] },
      },
    ],
  },
  {
    id: 'template_3',
    templateComponents: [
      {
        type: ComponentTypeEnum.BODY,
        text: 'Hi {{1}}, your appointment is scheduled for {{2}}.',
        example: { body_text: [['Anna', 'Monday 10 AM']] },
      },
      {
        type: ComponentTypeEnum.FOOTER,
        text: 'See you soon!',
        example: { footer_text: ['footer example'] },
      },
    ],
  },
];

const initialState: ConfigState = {
  catologueView: CatalogueView.ListView,
  refreshTemplateList: false,
  templateCategory: 'UTILITY',
  templateLanguage: 'en',
  templateName: '',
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
    updateTemplateName(state, action: PayloadAction<string>) {
      state.templateName = action.payload;
    },

    // NEW: Update template language
    updateTemplateLanguage(state, action: PayloadAction<Languages | ''>) {
      state.templateLanguage = action.payload;
    },

    // NEW: Update template category
    updateTemplateCategory(
      state,
      action: PayloadAction<TemplateCategory | ''>
    ) {
      state.templateCategory = action.payload;
    },

    // NEW: Update template components
    updateTemplateComponents(
      state,
      action: PayloadAction<{ id: string; components: ComponentType[] }>
    ) {
      const template = state.templates.find((t) => t.id === action.payload.id);
      if (template) {
        // Deep comparison to check if components actually changed
        const oldComponentsStr = JSON.stringify(template.templateComponents);
        const newComponentsStr = JSON.stringify(action.payload.components);

        // Only update if components actually changed
        if (oldComponentsStr !== newComponentsStr) {
          template.templateComponents = action.payload.components;
        }
      }
    },

    reorderTemplates(
      state,
      action: PayloadAction<{ sourceIndex: number; destinationIndex: number }>
    ) {
      const { sourceIndex, destinationIndex } = action.payload;

      // Bounds safety check
      if (
        sourceIndex < 0 ||
        destinationIndex < 0 ||
        sourceIndex >= state.templates.length ||
        destinationIndex >= state.templates.length
      ) {
        return;
      }

      // Move the template
      const [movedTemplate] = state.templates.splice(sourceIndex, 1);
      state.templates.splice(destinationIndex, 0, movedTemplate);
    },

    // NEW: Duplicate a template
    duplicateTemplate(state, action: PayloadAction<string>) {
      const original = state.templates.find((t) => t.id === action.payload);
      if (original) {
        const duplicated: TemplateData = {
          ...original,
          id: `template_${Date.now()}`,
          templateComponents: JSON.parse(
            JSON.stringify(original.templateComponents)
          ), // Deep clone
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
  reorderTemplates,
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

export const getActiveTemplate = createSelector([getConfigState], (state) => {
  const template = state.templates.find((t) => t.id === state.activeTemplateId);
  return template || null;
});
export const getTemplateById = (id: string) =>
  createSelector(
    getConfigState,
    (state) => state.templates.find((t) => t.id === id) || null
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

export const getTemplateComponents = createSelector(
  getActiveTemplate,
  (template) => template?.templateComponents || []
);

export const getSelectedWabaUser = createSelector(
  getConfigState,
  (state) => state.selectedWabaUser
);
