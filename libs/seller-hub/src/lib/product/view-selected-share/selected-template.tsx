import React from 'react';
import { View } from '../../common';
import { templates } from '../../constants';
import { CustomRadio } from '../../components';
import { SelectedTemplateType } from '@zonofi/zono-money-store';

interface SelectedTemplateProps {
  selectedTemplate: SelectedTemplateType;
  onSelectTemplate: (template: SelectedTemplateType) => void;
}
export const SelectedTemplate: React.FC<SelectedTemplateProps> = ({
  selectedTemplate,
  onSelectTemplate,
}) => {
  return (
    <View className="select-template-screen">
      <View className="select-template-screen-content">
        {templates.map((template) => (
          <View
            className="select-template-screen-content-item"
            key={template?.template}
            onPress={() => onSelectTemplate(template?.template)}
          >
            <View className="select-template-screen-content-item-template">
              <View className="select-template-screen-content-item-template-header">
                <View className="select-template-screen-content-item-template-header-title">
                  <View className="select-template-screen-content-item-template-header-title-text font-semibold">
                    {template?.title}
                  </View>
                  <View className="select-template-screen-content-item-template-header-title-sub-text font-regular">
                    {template?.description}
                  </View>
                </View>
                <View className="select-template-screen-content-item-template-header-select">
                  <CustomRadio
                    checked={
                      selectedTemplate ===
                      (template?.template as SelectedTemplateType)
                    }
                    onSelect={() => onSelectTemplate(template?.template)}
                  />
                </View>
              </View>
              <View
                className={`select-template-screen-content-item-template-image ${
                  template?.fixedSize ? 'fixed-background-size' : ''
                }`}
              >
                <img
                  src={template?.image}
                  alt="template-preview"
                  className={`select-template-screen-content-item-template-image-svg ${
                    template?.fixedSize ? 'fixed-size' : ''
                  }`}
                />
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};
