import { WhatsappTemplateData } from '@zonofi/seller-rtk-store';
import { TemplateComponentTypeEnum } from './interface ';

export function updateTemplateWithHighlightedKeys(
  template: WhatsappTemplateData,
  highlightedKeysData: { key: string; label: string; value: string }[],
) {
  const bodyTextArray = highlightedKeysData.map((item) => {
    if (item.value === 'custom_message') return `${item.value}`;
    return `{{${item.value}}}`;
  });

  const updatedComponents = template.components.map((component) => {
    if (component.type === TemplateComponentTypeEnum.body) {
      return {
        ...component,
        example: {
          ...component.example,
          body_text: [bodyTextArray],
        },
      };
    }
    return component;
  });

  return {
    ...template,
    components: updatedComponents,
  };
}
