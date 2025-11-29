import {
  ComponentType,
  ComponentTypeEnum,
  dispatch,
  updateTemplateCategory,
  updateTemplateComponents,
  updateTemplateLanguage,
  updateTemplateName,
} from '@zonofi/seller-rtk-store';

export const resetTemplateStates = () => {
  dispatch(updateTemplateName(''));
  dispatch(updateTemplateLanguage(''));
  dispatch(updateTemplateCategory(''));
  dispatch(
    updateTemplateComponents({
      id: '',
      components: [
        {
          type: ComponentTypeEnum.BODY,
          text: '',
          example: { body_text: [] },
        },
      ],
    })
  );
};
