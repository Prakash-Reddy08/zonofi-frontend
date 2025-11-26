import { SelectedTemplate } from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  CustomSearchComponent,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import { CampaignWarningMsgToastToast } from '../views/campaign-warning-msg-toast';

import React from 'react';

interface TemplateHeaderProps {
  setSelectedTemplate: React.Dispatch<React.SetStateAction<SelectedTemplate>>;
  selectedTemplate: SelectedTemplate;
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
        {showTemplateSelectWarning ? (
          <CampaignWarningMsgToastToast
            message={'Please select a template to proceed to the Details step'}
            onClickAction={() => {
              setShowTemplateSelectWarning &&
                setShowTemplateSelectWarning(false);
            }}
          />
        ) : null}
      </div>

      <div className="campaign-template-header-right">
        <div style={globalStyles.displayFlex}>
          {templates?.map((template) => (
            <div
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
