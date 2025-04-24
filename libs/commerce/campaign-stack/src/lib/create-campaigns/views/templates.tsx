import React, { useContext } from 'react';
import { useTemplates } from '../hooks/useTemplates';
import { TemplateHeader } from '../sections/template-header';
import {
  getWorkspace,
  useAppSelector,
  CampaignActionType,
  CampaignTemplate,
  SelectedTemplate,
} from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import {
  globalStyles,
  SHARED_SVGS,
  SHARED_PNGS,
  TableSkeleton,
  TexWithTruncate,
  ThemeContext,
  ChartSkeleton,
} from '@zonofi/shared';
import _ from 'lodash';
import { processProductText, processText } from './mobile-preview';
import { ChatSVGS } from '@zonofi/chats-common';
import { Skeleton } from '@mui/material';

interface TemplatesProps {
  setSelectedTemplate_?: React.Dispatch<CampaignTemplate>;
  goBack?: () => void;
  templateData: any;
  selectedTemplate: SelectedTemplate;
  setSelectedTemplate: React.Dispatch<React.SetStateAction<SelectedTemplate>>;
  templates: SelectedTemplate[];
  isTemplatesLoading: boolean;
  languagePopup: boolean;
  setLanguagePopup: React.Dispatch<React.SetStateAction<boolean>>;
  selectedLanguage: string;
  setSelectedLanguage: React.Dispatch<React.SetStateAction<string>>;
  setShowTemplateSelectWarning?: React.Dispatch<React.SetStateAction<boolean>>;
  showTemplateSelectWarning?: boolean;
}

export const Templates: React.FC<TemplatesProps> = ({
  setSelectedTemplate_,
  goBack,
  templateData,
  selectedTemplate,
  setSelectedTemplate,
  templates,
  isTemplatesLoading,
  languagePopup,
  setLanguagePopup,
  selectedLanguage,
  setSelectedLanguage,
  showTemplateSelectWarning,
  setShowTemplateSelectWarning,
}) => {
  const { theme } = useContext(ThemeContext);

  const workspace = useAppSelector(getWorkspace);

  const renderTemplate = (template: CampaignTemplate) => {
    return template?.productView === 'LIST' ? (
      <div
        className="campaign-template-list-item"
        style={{ backgroundImage: `url(${SHARED_SVGS.ChatBackground})` }}
        onClick={() => {
          setSelectedTemplate_ && setSelectedTemplate_(template);
          goBack && goBack();
        }}
      >
        <div className="campaign-template-list-item-header-content">
          <TexWithTruncate
            title={template?.campaignTitle}
            fontStyle={'semibold'}
            color="#fff"
            fontSize={12}
            truncateValue={36}
          />
          <div className="campaign-template-list-item-header-content-button-oneframe">
            <GetString text={'One Frame'} fontSize="10px" fontColor="#fff" />
          </div>
        </div>

        <div className="campaign-template-list-item-card">
          <div className="campaign-template-list-item-normal">
            <div>
              <div className="campaign-template-list-item-normal-content">
                <img
                  src={SHARED_SVGS.CampaignDefaultTemplate}
                  className="campaign-template-list-item-header"
                />
                <div className="campaign-template-list-item-content">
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
                {/* <div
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
                </div> */}
                {/* <div className="campaign-mobile-preview-hr-line" />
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
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    ) : template?.productView === 'CUSTOM' ? (
      <div
        className="campaign-template-list-item"
        style={{ backgroundImage: `url(${SHARED_SVGS.ChatBackground})` }}
        onClick={() => {
          setSelectedTemplate_ && setSelectedTemplate_(template);
          goBack && goBack();
        }}
      >
        <div className="campaign-template-list-item-header-content">
          <TexWithTruncate
            title={template?.campaignTitle}
            fontStyle={'semibold'}
            color="#fff"
            fontSize={12}
            truncateValue={32}
          />
          <div className="campaign-template-list-item-header-content-button-custom">
            <GetString text={'Custom'} fontSize="10px" fontColor="#000" />
          </div>
        </div>

        <div className="campaign-template-list-item-card">
          <div className="campaign-template-list-item-normal">
            <div>
              <div className="campaign-template-list-item-normal-content">
                {template?.headerDetails?.campaignHeaderFormat === 'IMAGE' ? (
                  <img
                    src={SHARED_SVGS.CampaignDefaultTemplate}
                    className="campaign-template-list-item-header"
                  />
                ) : null}

                {template?.headerDetails?.campaignHeaderFormat === 'TEXT' ? (
                  <GetString
                    text={template?.headerDetails?.headerText}
                    style={{ ...globalStyles.p8, ...globalStyles.pB0 }}
                  />
                ) : null}
                {template?.headerDetails?.campaignHeaderFormat === 'VIDEO' ? (
                  <div
                    style={{
                      width: '100%',
                      height: 89,
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenterJcCenter,
                      backgroundColor: '#F0F0F0',
                    }}
                  >
                    <img
                      src={SHARED_PNGS.CampaignDefaultTemplateVideo}
                      className="campaign-template-list-item-header"
                      style={{ width: 50, height: 50 }}
                    />
                  </div>
                ) : null}

                {template?.headerDetails?.campaignHeaderFormat ===
                'DOCUMENT' ? (
                  <img
                    src={SHARED_SVGS.CampaignDefaultTemplateDoc}
                    className="campaign-template-list-item-header"
                  />
                ) : null}

                {template?.headerDetails?.campaignHeaderFormat ===
                'LOCATION' ? (
                  <img
                    src={SHARED_SVGS.CampaignDefaultTemplateLocation}
                    className="campaign-template-list-item-header"
                  />
                ) : null}

                <div className="campaign-template-list-item-content">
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
                {template?.isfooterIncludes ? (
                  <GetString
                    text={template?.footerText}
                    style={{ ...globalStyles.p8, ...globalStyles.pT0 }}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    ) : (
      <div
        className="campaign-template-list-item"
        style={{ backgroundImage: `url(${SHARED_SVGS.ChatBackground})` }}
        // style={{ backgroundImage: `url(${SHARED_PNGS.WhatsAppGrid})` }}
        onClick={() => {
          setSelectedTemplate_ && setSelectedTemplate_(template);
          goBack && goBack();
        }}
      >
        <div className="campaign-template-list-item-header-content">
          <TexWithTruncate
            title={template?.campaignTitle}
            fontStyle={'semibold'}
            color="#fff"
            fontSize={12}
            truncateValue={36}
          />
          <div className="campaign-template-list-item-header-content-button-carousel">
            <GetString text={'Carousel'} fontSize="10px" fontColor="#fff" />
          </div>
        </div>

        <div className="campaign-template-list-item-carousel">
          <div className="campaign-template-list-item-header">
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
                <img src={SHARED_SVGS.ProductDefaultTemplate} alt="" />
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
  const columnLength = templateData?.length / 4;
  return (
    <div className="campaign-template">
      <TemplateHeader
        setSelectedTemplate={setSelectedTemplate}
        selectedTemplate={selectedTemplate}
        templates={templates}
        isTemplatesLoading={isTemplatesLoading}
        languagePopup={languagePopup}
        setLanguagePopup={setLanguagePopup}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        showTemplateSelectWarning={showTemplateSelectWarning}
        setShowTemplateSelectWarning={setShowTemplateSelectWarning}
      />
      {isTemplatesLoading ? (
        <div
          style={{
            flex: 1,
            display: 'flex',
            backgroundColor: '#fff',
            width: '90%',
            minHeight: '77vh',
          }}
        >
          <div
            style={{
              ...globalStyles.displayFlex,
              justifyContent: 'space-around',
              flexWrap: 'wrap',
              width: '100%',
            }}
          >
            {Array.from({ length: 8 })?.map((item, index) => (
              <div style={{ height: 400, width: '22%' }}>
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{
                    flex: '1 1 0',
                    height: '100%',
                    marginTop: `-${18 * (index + 1)}px`,
                    borderRadius: '8px',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="campaign-template-list-container">
          <div className="campaign-template-list">
            {templateData
              ?.slice(0, columnLength)
              ?.map((template: any) => renderTemplate(template))}
          </div>
          <div className="campaign-template-list">
            {templateData
              ?.slice(columnLength, columnLength + columnLength)
              ?.map((template: any) => renderTemplate(template))}
          </div>
          <div className="campaign-template-list">
            {templateData
              ?.slice(
                columnLength + columnLength,
                columnLength + columnLength + columnLength
              )
              ?.map((template: any) => renderTemplate(template))}
          </div>
          <div className="campaign-template-list">
            {templateData
              ?.slice(
                columnLength + columnLength + columnLength,
                templateData?.length
              )
              ?.map((template: any) => renderTemplate(template))}
          </div>
        </div>
      )}
    </div>
  );
};
