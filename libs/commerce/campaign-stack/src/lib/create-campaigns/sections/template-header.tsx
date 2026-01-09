import { CampaignTemplate, SelectedTemplate } from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  CustomSearchComponent,
  SHARED_SVGS,
  TexWithTruncate,
  globalStyles,
} from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import { CampaignWarningMsgToastToast } from '../views/campaign-warning-msg-toast';

import React from 'react';

interface TemplateHeaderProps {
  setSelectedTemplate: React.Dispatch<React.SetStateAction<SelectedTemplate>>;
  selectedTemplate: SelectedTemplate;
  selectedCampaignTemplate?: CampaignTemplate;
  templates: SelectedTemplate[];
  isTemplatesLoading: boolean;
  setLanguagePopup: React.Dispatch<React.SetStateAction<boolean>>;
  languagePopup: boolean;
  setSelectedLanguage: React.Dispatch<React.SetStateAction<string>>;
  selectedLanguage: string;
  setShowTemplateSelectWarning?: React.Dispatch<React.SetStateAction<boolean>>;
  showTemplateSelectWarning?: boolean;
  handleKeyEnter: (val: string) => void;
}

export const TemplateHeader: React.FC<TemplateHeaderProps> = ({
  templates,
  setSelectedTemplate,
  selectedTemplate,
  selectedCampaignTemplate,
  isTemplatesLoading,
  languagePopup,
  setLanguagePopup,
  setSelectedLanguage,
  selectedLanguage,
  setShowTemplateSelectWarning,
  showTemplateSelectWarning,
  handleKeyEnter,
}) => {
  const languageList = [
    {
      id: 'all',
      text: 'All',
    },
    {
      id: 'en',
      text: 'English',
    },
    {
      id: 'hi',
      text: 'Hindi',
    },
  ];

  const selectedTemplateTypeLabel = (() => {
    const productView = selectedCampaignTemplate?.productView;
    if (productView === 'LIST') return 'One Frame';

    const isCustomNonCarousel =
      productView === 'CUSTOM' &&
      !selectedCampaignTemplate?.template?.components?.some(
        (x: any) => x?.type === 'CAROUSEL'
      );
    if (isCustomNonCarousel) return 'Custom';

    if (productView) return 'Carousel';
    return '';
  })();

  const selectedTemplatePreviewText = (
    selectedCampaignTemplate?.templateDescription ?? ''
  )
    .replace(/\s+/g, ' ')
    .trim();

  const renderSelectedTemplatePreview = () => {
    if (!selectedCampaignTemplate) return null;
    const fallbackLabel = selectedTemplate ? `${selectedTemplate}` : '';
    const shouldRender =
      Boolean(selectedCampaignTemplate) || Boolean(fallbackLabel);
    if (!shouldRender && !selectedTemplate) return null;

    return (
      <div className="campaign-template-selected-preview">
        <div className="campaign-template-selected-preview-inner">
          <div className="campaign-template-selected-preview-title-row">
            <TexWithTruncate
              title={
                selectedCampaignTemplate?.campaignTitle ?? 'Selected Template'
              }
              fontStyle={'semibold'}
              color="#000"
              fontSize={12}
              truncateValue={28}
            />

            {selectedTemplateTypeLabel ? (
              <div
                className={`campaign-template-selected-preview-badge ${
                  selectedTemplateTypeLabel === 'One Frame'
                    ? 'campaign-template-selected-preview-badge-oneframe'
                    : selectedTemplateTypeLabel === 'Custom'
                      ? 'campaign-template-selected-preview-badge-custom'
                      : 'campaign-template-selected-preview-badge-carousel'
                }`}
              >
                <GetString
                  text={selectedTemplateTypeLabel}
                  fontSize="10px"
                  fontColor={
                    selectedTemplateTypeLabel === 'Custom' ? '#000' : '#fff'
                  }
                />
              </div>
            ) : fallbackLabel ? (
              <div className="campaign-template-selected-preview-badge campaign-template-selected-preview-badge-oneframe">
                <GetString
                  text={fallbackLabel}
                  fontSize="10px"
                  fontColor="#fff"
                />
              </div>
            ) : null}
          </div>

          {selectedTemplatePreviewText ? (
            <div className="campaign-template-selected-preview-body">
              {selectedTemplatePreviewText}
            </div>
          ) : fallbackLabel ? (
            <div className="campaign-template-selected-preview-body">
              {`Filter: ${fallbackLabel}`}
            </div>
          ) : null}
        </div>
      </div>
    );
  };

  return (
    <div
      className="campaign-template-header"
      style={{ background: 'transparent' }}
    >
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
        }}
      >
        <GetString
          text="Select Template"
          fontStyle="semibold"
          fontSize="20px"
          style={globalStyles.mB12}
        />
        <div className="campaign-template-header-top-right">
          {showTemplateSelectWarning ? (
            <CampaignWarningMsgToastToast
              message={
                'Please select a template to proceed to the Details step'
              }
              onClickAction={() => {
                setShowTemplateSelectWarning &&
                  setShowTemplateSelectWarning(false);
              }}
            />
          ) : null}
        </div>
      </div>

      <div
        className="campaign-template-header-right"
        style={{
          ...(selectedCampaignTemplate
            ? { marginTop: -50 }
            : { marginTop: -15 }),
        }}
      >
        <div style={globalStyles.displayFlex}>
          {templates?.map((template) => (
            <div
              key={template}
              className={`campaign-template-button primary-font-regular ${
                selectedTemplate === template
                  ? 'campaign-template-button-selected'
                  : 'campaign-template-button-default'
              }`}
              onClick={() => {
                setSelectedTemplate(template);
              }}
            >
              {template}
            </div>
          ))}
        </div>
        {renderSelectedTemplatePreview()}
        <div style={{ ...globalStyles.displayFlex }}>
          <CustomSearchComponent
            handleKeyEnter={handleKeyEnter}
            placeholderText={'Search by template name'}
            searchActiveScreen={'CampaignTemplates'}
          />
          <div
            style={{ cursor: 'pointer', ...globalStyles.mL8, minWidth: '90px' }}
          >
            <CustomPopUp
              icon={
                <div
                  className={`campaign-template-laguage-dropdown ${
                    languagePopup ? 'campaign-template-laguage-dropdown' : ''
                  }`}
                >
                  <img src={SHARED_SVGS.languageIcon} />
                  <GetString
                    text={
                      languageList?.find((x) => x?.id === selectedLanguage)
                        ?.text ?? 'Language'
                    }
                    fontSize="12px"
                    style={{ ...globalStyles.mB3 }}
                  />
                  <img
                    src={
                      languagePopup
                        ? SHARED_SVGS.ArrowDown
                        : SHARED_SVGS.ArrowUp
                    }
                    style={{ height: 14 }}
                  />
                </div>
              }
              open={languagePopup}
              onOpen={() => {
                setLanguagePopup(true);
              }}
              onClose={() => {
                setLanguagePopup(false);
              }}
              position={'bottom center'}
              arrow={true}
              color={'#fff'}
              event={'hover'}
              content={
                <div className="campaign-template-dropdown-list">
                  {languageList?.map((x) => (
                    <div
                      className="campaign-template-laguage-dropdown"
                      onClick={() => {
                        if (x?.id === selectedLanguage) {
                          setSelectedLanguage('');
                        } else {
                          setSelectedLanguage(x?.id);
                        }
                      }}
                    >
                      <img src={SHARED_SVGS.languageIcon} />
                      <GetString text={x?.text} fontSize="12px" />
                      {x?.id === selectedLanguage ? (
                        <img
                          src={SHARED_SVGS.RightBlue}
                          style={{ height: 20, width: 20 }}
                        />
                      ) : (
                        <div style={{ width: 20 }} />
                      )}
                    </div>
                  ))}
                </div>
              }
              padding={'0px'}
              borderRadius={6}
              border={{
                borderRadius: 6,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
