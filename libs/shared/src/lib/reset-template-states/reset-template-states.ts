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
    updateTemplateComponents([
      { type: ComponentTypeEnum.BODY, text: '' },
      {
        type: ComponentTypeEnum.CAROUSEL,
        cards: [
          {
            components: [
              { type: ComponentTypeEnum.BODY, text: '' },
              {
                type: ComponentTypeEnum.HEADER,
                format: 'IMAGE',
                example: { header_handle: [] },
              },
            ],
          },
        ],
      },
    ] as ComponentType[])
  );
};
