import React from 'react';
import { useTemplates } from '../hooks/useTemplates';
import { TemplateHeader } from '../sections/template-header';
import {
  getWorkspace,
  useAppSelector,
  WhatsappTemplateData,
  CampaignActionType,
} from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import { globalStyles, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import _ from 'lodash';
export interface Template {
  campaignName: string;
  campaignDescription: string;
  productView: string;
  imageUri: string;
  productList: {
    imgUrl: string;
    productDescription: string;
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
            <GetString
              text={template.campaignDescription}
              fontColor={'#1F1F1F'}
              style={{ ...globalStyles.mT12 }}
            />
            <GetString
              text="📦 Limited stock, so hurry!"
              fontStyle="semibold"
              style={{ ...globalStyles.mT12 }}
            />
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
            <GetString
              text={template.campaignDescription}
              fontColor={'#1F1F1F'}
              style={{ ...globalStyles.mT12 }}
            />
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
                  <GetString
                    text={product?.productDescription}
                    fontColor={'#454545'}
                    fontStyle="semibold"
                  />
                </div>
              </div>
            ))}
          </div>
          <GetString
            text="📦 Limited stock, so hurry!"
            fontStyle="semibold"
            style={{ ...globalStyles.mT12 }}
          />
        </div>
      </div>
    );
  };
  const columnLength = templateData?.length / 3;
  return (
    <div className="campaign-template">
      <TemplateHeader
        setSelectedTemplate={setSelectedTemplate}
        selectedTemplate={selectedTemplate}
        templates={templates}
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
              ?.reverse()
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
