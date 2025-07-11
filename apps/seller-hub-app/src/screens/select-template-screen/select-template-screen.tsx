import React, { useState } from 'react';
import './select-template-screen.scss';
import { BaseLayout } from '../../layout';
import { CustomRadio, SVGS, templates, Text, View } from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import { SelectedTemplateType } from '@zonofi/zono-money-store';
import { useSelectTemplate } from './useSelectTemplate';

export const SelectTemplateScreen = () => {
  const navigate = useNavigate();

  const { selectedTemplate, handleSelectTemplate } = useSelectTemplate();

  return (
    <BaseLayout
      headerProps={{
        title: 'Select Template',
        leftIcon: SVGS.ArrowLeft,
        onLeftPress: () => {
          navigate(-1);
        },
      }}
      screenProps={{}}
    >
      <View className="select-template-screen">
        <View className="select-template-screen-content">
          {templates.map((template) => (
            <View className="select-template-screen-content-item">
              <View className="select-template-screen-content-item-template">
                <View className="select-template-screen-content-item-template-header">
                  <View className="select-template-screen-content-item-template-header-title">
                    <View className="select-template-screen-content-item-template-header-title-text font-semibold">
                      {template?.title}
                    </View>
                    <View className="select-template-screen-content-item-template-header-title-sub-text">
                      {template?.description}
                    </View>
                  </View>
                  <View className="select-template-screen-content-item-template-header-select">
                    <CustomRadio
                      checked={
                        selectedTemplate ===
                        SelectedTemplateType.PARENT_PRODUCT_CATALOGUE
                      }
                      onSelect={() => handleSelectTemplate(template?.template)}
                    />
                  </View>
                </View>
                <View className="select-template-screen-content-item-template-image">
                  <img
                    src={SVGS.TemplatePreviewImage}
                    alt="template-preview"
                    className="select-template-screen-content-item-template-image-svg"
                  />
                </View>
              </View>
            </View>
          ))}
        </View>
        <View className="select-template-screen-footer">
          <View
            className="select-template-screen-footer-btn"
            onPress={() => {}}
          >
            <Text className="select-template-screen-footer-btn-text font-semibold">
              Generate PDF
            </Text>
          </View>
        </View>
      </View>
    </BaseLayout>
  );
};
