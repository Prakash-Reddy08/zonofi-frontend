import React, { useContext } from 'react';
import { useTemplates } from '../hooks/useTemplates';
import { TemplateHeader } from '../sections/template-header';
import {
  getWorkspace,
  useAppSelector,
  WhatsappTemplateData,
  CampaignActionType,
} from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import {
  globalStyles,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import { processProductText, processText } from './mobile-preview';
import { ChatSVGS } from '@zonofi/chats-common';
export interface Template {
  campaignName: string;
  campaignDescription: string;
  productView: string;
  imageUri: string;
  productList: {
    imgUrl: string;
    productDescription: string;
    messages: { id: string; value: string }[];
  }[];
  messages: {
    id: string;
    value: string;
    msgId: string;
  }[];
  template: WhatsappTemplateData;
  templateDescription: string;
  campaignTitle: string;
}

interface TemplatesProps {
  setSelectedTemplate_?: React.Dispatch<Template>;
  setActionType?: React.Dispatch<React.SetStateAction<CampaignActionType>>;
}

export const Templates: React.FC<TemplatesProps> = ({
  setSelectedTemplate_,
  setActionType,
}) => {
  const { theme } = useContext(ThemeContext);
  const {
    templateData,
    selectedTemplate,
    setSelectedTemplate,
    templates,
    isTemplatesLoading,
  } = useTemplates();
  const workspace = useAppSelector(getWorkspace);
  const renderTemplate = (template: Template) => {
    return template?.productView === 'LIST' ? (
      <div
        className="campaign-template-list-item"
        onClick={() => {
          setSelectedTemplate_ && setSelectedTemplate_(template);
          setActionType && setActionType(CampaignActionType.CREATE_CAMPAIGN);
        }}
      >
        <GetString
          text={template?.campaignTitle}
          fontStyle="bold"
          fontSize="12px"
          style={{
            ...globalStyles.mB8,
          }}
        />
        <div className="campaign-template-list-item-card">
          <div className="campaign-template-list-item-normal">
            <div>
              <div className="campaign-template-list-item-normal-content">
                <div
                  className="campaign-template-list-item-header"
                  style={{ backgroundImage: `url(${template?.imageUri})` }}
                />
                <div className="campaign-template-list-item-content">
                  <GetString
                    text={`🏠 ${workspace.spaceName}`}
                    fontStyle="semibold"
                    fontSize="12px"
                  />
                  <div>
                    {processText(
                      {
                        messages: template?.messages,
                        templateDescription:
                          template?.templateDescription ?? '',
                      },
                      theme
                    )}
                  </div>
                </div>
                <div
                  className="campaign-mobile-preview-hr-line"
                  style={globalStyles.mT12}
                />
                <div
                  className="campaign-mobile-preview-bottom-button"
                  style={{
                    ...theme.fontConfig.semiBold,
                    ...globalStyles.font14,
                    height: 42,
                  }}
                >
                  <img src={SHARED_SVGS.ArrowLeftIcon} />
                  <span style={{ ...globalStyles.mL3 }}>Know More</span>
                </div>
                <div className="campaign-mobile-preview-hr-line" />
                <div
                  className="campaign-mobile-preview-bottom-button"
                  style={{
                    ...theme.fontConfig.semiBold,
                    ...globalStyles.font14,
                    height: 42,
                  }}
                >
                  <img src={SHARED_SVGS.ArrowLeftIcon} />
                  <span style={{ ...globalStyles.mL3 }}>May Be Later</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ) : (
      <div
        className="campaign-template-list-item"
        onClick={() => {
          setSelectedTemplate_ && setSelectedTemplate_(template);
          setActionType && setActionType(CampaignActionType.CREATE_CAMPAIGN);
        }}
      >
        <GetString
          text={template?.campaignTitle}
          fontStyle="bold"
          fontSize="12px"
          style={{
            ...globalStyles.mB8,
          }}
        />
        <div className="campaign-template-list-item-carousel">
          <div className="campaign-template-list-item-header">
            <GetString
              text={`🏠 ${workspace.spaceName}`}
              fontStyle="semibold"
              fontSize="12px"
            />
            <div>
              {processText(
                {
                  messages: template?.messages,
                  templateDescription: template?.templateDescription ?? '',
                },
                theme
              )}
            </div>
          </div>
          <div className="campaign-template-list-item-product-list">
            {template.productList?.map((product) => (
              <div className="campaign-template-list-item-product">
                <img
                  className="campaign-template-list-item-product-img"
                  src={
                    product?.imgUrl && !_.isEmpty(product?.imgUrl)
                      ? product?.imgUrl
                      : SHARED_SVGS.DefaultPicture
                  }
                  alt=""
                />
                <div className="campaign-template-list-item-product-content">
                  <div>
                    {processProductText(
                      {
                        messages: product?.messages?.map((x) => x?.value),
                        productDescription: product?.productDescription ?? '',
                      },
                      theme
                    )}
                  </div>
                </div>
                <div
                  className="campaign-mobile-preview-hr-line"
                  style={globalStyles.mT12}
                />
                <div
                  className="campaign-mobile-preview-bottom-button"
                  style={{
                    ...theme.fontConfig.semiBold,
                    ...globalStyles.font14,
                    height: 30,
                  }}
                >
                  <img src={SHARED_SVGS.ArrowLeftIcon} />
                  <span style={{ ...globalStyles.mL3 }}>Order Now</span>
                </div>
                <div className="campaign-mobile-preview-hr-line" />
                <div
                  className="campaign-mobile-preview-bottom-button"
                  style={{
                    ...theme.fontConfig.semiBold,
                    ...globalStyles.font14,
                    height: 30,
                  }}
                >
                  <img src={SHARED_SVGS.View} />
                  <span style={{ ...globalStyles.mL3 }}>View Catalogue</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  const columnLength = templateData?.length / 3;
  return (
    <div
      className="campaign-template"
      style={{ backgroundImage: `url(${ChatSVGS.ChatBackground})` }}
    >
      <TemplateHeader
        setSelectedTemplate={setSelectedTemplate}
        selectedTemplate={selectedTemplate}
        templates={templates}
        isTemplatesLoading={isTemplatesLoading}
      />
      {isTemplatesLoading ? (
        <div style={{ flex: 1, display: 'flex', backgroundColor: '#fff' }}>
          <TableSkeleton columnCount={3} />
        </div>
      ) : (
        <div className="campaign-template-list-container">
          <div className="campaign-template-list">
            {templateData
              ?.slice(0, columnLength)
              ?.map((template) => renderTemplate(template))}
          </div>
          <div className="campaign-template-list">
            {templateData
              ?.slice(columnLength, columnLength + columnLength)
              ?.map((template) => renderTemplate(template))}
          </div>
          <div className="campaign-template-list">
            {templateData
              ?.slice(columnLength + columnLength, templateData?.length)
              ?.map((template) => renderTemplate(template))}
          </div>
        </div>
      )}
    </div>
  );
};
