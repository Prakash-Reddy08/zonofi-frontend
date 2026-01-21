import React, { useContext, useEffect } from 'react';
import { TemplateHeader } from '../sections/template-header';
import {
  getWorkspace,
  useAppSelector,
  CampaignTemplate,
  SelectedTemplate,
  CampaignDataProps,
  getToken,
  getWorkspaceId,
  getRefreshToken,
  useLazyCloneMessageBotsQuery,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';
import { GetString, ZoButton } from '@zonofi/zo-components';
import {
  globalStyles,
  SHARED_SVGS,
  SHARED_PNGS,
  TexWithTruncate,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import { processProductText, processText } from './mobile-preview';
import { Skeleton } from '@mui/material';
import { TypebotPreviewDrawer } from './typebot-preview-drawer';
import { useFooter } from '../hooks/useFooter';

interface TemplatesProps {
  setSelectedTemplate_?: React.Dispatch<CampaignTemplate>;
  goBack?: () => void;
  templateData: any;
  selectedTemplate_?: CampaignTemplate;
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
  handleKeyEnter: (val: string) => void;
  isNoRecords?: boolean;
  fromThreads?: boolean;
  isJourneyFlow?: boolean;
  setCurrentStep?: React.Dispatch<React.SetStateAction<string>>;
  botLibraryData?: BotLibraryData;
  onChange?: (key: string, val: any) => void;
  campaignData?: CampaignDataProps;
  setTypebotPreviewDrawerOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  typebotPreviewDrawerOpen?: boolean;
  onClickPublish?: (publishedNow: boolean) => Promise<void>;
  journeyId?: string;
}

type BotLibraryItem = {
  id: string;
  icon?: any;
  header: string;
  description: string;
  tag?: string[];
  clone?: boolean;
};

type BotLibraryData = {
  botLibraryList?: BotLibraryItem[];
  isLoading: boolean;
  isError: boolean;
};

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
  handleKeyEnter,
  isNoRecords,
  fromThreads = false,
  selectedTemplate_,
  isJourneyFlow = false,
  setCurrentStep,
  botLibraryData,
  onChange,
  campaignData,
  setTypebotPreviewDrawerOpen,
  typebotPreviewDrawerOpen,
  onClickPublish,
  journeyId,
}) => {
  const { theme } = useContext(ThemeContext);

  const [cloneMessageBot, cloneMessageBotResponse] =
    useLazyCloneMessageBotsQuery();

  const [journeyActiveTab, setJourneyActiveTab] = React.useState<
    'All' | 'Default' | 'Custom'
  >('All');

  const botLibraryList = botLibraryData?.botLibraryList ?? [];

  const getCardType = (item: BotLibraryItem): 'Default' | 'Custom' => {
    // Temporary mapping until backend provides an explicit type field
    if (item?.tag?.some((t) => t?.toLowerCase?.() === 'custom'))
      return 'Custom';
    if (item?.tag?.some((t) => t?.toLowerCase?.() === 'default'))
      return 'Default';
    return item?.clone ? 'Custom' : 'Default';
  };

  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);
  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    if (cloneMessageBotResponse?.isSuccess) {
      onChange &&
        onChange('selectedBot', {
          botName: cloneMessageBotResponse?.data?.bot?.name ?? '',
          status:
            cloneMessageBotResponse?.data?.bot?.settings?.general
              ?.isBrandingEnabled,
          triggers: '',
          botId: cloneMessageBotResponse?.data?.bot?.id ?? '',
        });
    }
  }, [cloneMessageBotResponse]);

  const cloneBotAPI = (id: string) => {
    cloneMessageBot({
      templateId: id,
      params: {
        sellerWorkspaceId: workspaceId,
        workspaceId: workspaceId,
      },
    });
  };

  const filteredJourneyTemplates =
    journeyActiveTab === 'All'
      ? botLibraryList
      : botLibraryList.filter((t) => getCardType(t) === journeyActiveTab);

  if (isJourneyFlow) {
    return (
      <div className="campaign-template campaign-template--journey">
        <div className="campaign-template-journey-header">
          <div className="campaign-template-journey-header-left">
            <GetString
              text="Template Library"
              fontSize="24px"
              fontStyle="semibold"
            />
            <div className="campaign-template-journey-tabs">
              {(['All', 'Default', 'Custom'] as const).map((tab) => (
                <div
                  key={tab}
                  className={`campaign-template-journey-tab ${
                    journeyActiveTab === tab
                      ? 'campaign-template-journey-tab--active'
                      : ''
                  }`}
                  onClick={() => setJourneyActiveTab(tab)}
                >
                  <GetString text={tab} fontSize="14px" fontStyle="regular" />
                </div>
              ))}
            </div>
          </div>

          <ZoButton
            variant="secondary"
            label={'Create Journey'}
            className="campaign-template-journey-create-btn"
            startIcon={
              <img
                src={SHARED_SVGS.AddCircleBlueOutlined}
                alt=""
                style={{ width: 18, height: 18 }}
              />
            }
            onClick={() => {
              setCurrentStep && setCurrentStep('Designer');
              const path = `https://botbuilder${
                getConfigValue('APP_ENV') === 'PROD' ? '' : '-qa'
              }.zotok.ai/typebots/create?token=${token}&refreshToken=${refreshToken}&workspaceId=${workspaceId}&library=true&title=${campaignData?.campaignName}&journeyId=${journeyId}`;
              window.location.href = path;
              onChange && onChange('botEnable', true);
            }}
          />
        </div>

        {botLibraryData?.isLoading ? (
          <div className="campaign-template-journey-cards">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="campaign-template-journey-card"
                style={{ overflow: 'hidden' }}
              >
                <Skeleton
                  animation="wave"
                  variant="rectangular"
                  sx={{ height: 150 }}
                />
                <div style={{ padding: 16 }}>
                  <Skeleton
                    animation="wave"
                    variant="text"
                    sx={{ height: 28 }}
                  />
                  <Skeleton
                    animation="wave"
                    variant="text"
                    sx={{ height: 22 }}
                  />
                  <Skeleton
                    animation="wave"
                    variant="text"
                    sx={{ height: 22 }}
                  />
                  <Skeleton
                    animation="wave"
                    variant="rectangular"
                    sx={{
                      height: 36,
                      width: 130,
                      marginTop: 2,
                      borderRadius: 6,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="campaign-template-journey-cards">
            {filteredJourneyTemplates.map((card) => {
              const type = getCardType(card);
              return (
                <div
                  key={card.id}
                  className={`campaign-template-journey-card ${
                    campaignData?.botLibraryId === card.id
                      ? 'campaign-template-journey-card--selected'
                      : ''
                  }`}
                  onClick={() => {
                    onChange && onChange('isBotEdit', true);
                    onChange && onChange('botLibraryId', card.id);
                  }}
                >
                  <div className="campaign-template-journey-card-top">
                    <div
                      className={`campaign-template-journey-card-badge ${
                        type === 'Default'
                          ? 'campaign-template-journey-card-badge--default'
                          : 'campaign-template-journey-card-badge--custom'
                      }`}
                    >
                      <GetString
                        text={type}
                        fontSize="12px"
                        fontStyle="regular"
                        fontColor={type === 'Default' ? '#FFFFFF' : '#000000'}
                      />
                    </div>
                    <img
                      src={SHARED_PNGS.LibraryImagePreview}
                      alt=""
                      className="campaign-template-journey-card-illustration"
                    />
                  </div>

                  <div className="campaign-template-journey-card-body">
                    <GetString
                      text={card.header}
                      fontSize="16px"
                      fontStyle="semibold"
                    />
                    <GetString
                      text={card.description}
                      fontSize="14px"
                      fontStyle="regular"
                      fontColor="#5F5F6E"
                      style={{ marginTop: 6 }}
                      truncateValue={90}
                    />

                    <button
                      className="campaign-template-journey-preview-btn"
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        cloneBotAPI(card.id);
                        setTypebotPreviewDrawerOpen &&
                          setTypebotPreviewDrawerOpen(true);
                      }}
                    >
                      <img
                        src={SHARED_SVGS.EyeIconBlue}
                        alt=""
                        width={18}
                        height={18}
                      />
                      <GetString
                        text="Preview"
                        fontSize="14px"
                        fontStyle="semibold"
                        fontColor="#32A7E8"
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <TypebotPreviewDrawer
          drawerOpen={typebotPreviewDrawerOpen ?? false}
          onClose={() =>
            setTypebotPreviewDrawerOpen && setTypebotPreviewDrawerOpen(false)
          }
          botName={cloneMessageBotResponse?.data?.bot?.name ?? ''}
          botDescription={cloneMessageBotResponse?.data?.bot?.description ?? ''}
          botId={cloneMessageBotResponse?.data?.bot?.id ?? ''}
          onUseTemplate={async () => {
            setCurrentStep && setCurrentStep('Designer');
            onChange &&
              onChange('selectedBot', {
                botName: cloneMessageBotResponse?.data?.bot?.name ?? '',
                status:
                  cloneMessageBotResponse?.data?.bot?.settings?.general
                    ?.isBrandingEnabled,
                triggers: '',
                botId: cloneMessageBotResponse?.data?.bot?.id ?? '',
              });
            const path = `https://botbuilder${
              getConfigValue('APP_ENV') === 'PROD' ? '' : '-qa'
            }.zotok.ai/typebots/${cloneMessageBotResponse?.data?.bot?.id}/edit?token=${token}&refreshToken=${refreshToken}&workspaceId=${workspaceId}&library=true&title=${campaignData?.campaignName}&journeyId=${journeyId}`;

            window.location.href = path;

            setTypebotPreviewDrawerOpen && setTypebotPreviewDrawerOpen(false);
            onClickPublish && onClickPublish(false);
          }}
        />
      </div>
    );
  }

  const noTemplateView = () => {
    return (
      <div className="campaign-template-empty-state-wrapper">
        <img
          src={SHARED_SVGS.NoTemplates}
          alt="No Templates"
          className="campaign-template-empty-state-image"
        />
        <div className="campaign-template-empty-state-heading">
          <GetString
            text="No Templates Available"
            fontSize="20px"
            fontStyle="semibold"
          />
        </div>
        <div className="campaign-template-empty-state-description">
          <GetString
            text="There are no templates created yet. Please create a new template to get started."
            fontSize="14px"
            fontStyle="regular"
            fontColor="#5F5F6E"
            style={globalStyles.mL10}
          />
        </div>
      </div>
    );
  };

  const noSearchResultsView = () => {
    return (
      <div className="campaign-template-empty-state-wrapper">
        <img
          src={SHARED_SVGS.NoResults}
          alt="No Search Results"
          style={{ width: '60%' }}
          className="campaign-template-empty-state-image"
        />
        <div
          className="campaign-template-empty-state-heading"
          style={{ marginTop: '-36px' }}
        >
          <GetString
            text="No Results Found"
            fontSize="20px"
            fontStyle="semibold"
          />
        </div>
        <div className="campaign-template-empty-state-description">
          <GetString
            text="We couldn’t find any templates matching your search. Try adjusting your keywords."
            fontSize="14px"
            fontStyle="regular"
            fontColor="#5F5F6E"
            style={globalStyles.mL10}
          />
        </div>
      </div>
    );
  };

  const renderTemplate = (template: CampaignTemplate) => {
    return template?.productView === 'LIST' ? (
      <div
        className="campaign-template-list-item"
        style={{
          backgroundImage: `url(https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/chat-background.svg)`,
          ...(template?.template?.id === selectedTemplate_?.template?.id
            ? { border: '2px solid #32A7E8' }
            : {}),
        }}
        onClick={() => {
          setSelectedTemplate_ && setSelectedTemplate_(template);
          goBack && goBack();
        }}
      >
        <div className="campaign-template-list-item-header-content">
          <TexWithTruncate
            title={template?.campaignTitle ?? ''}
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
              </div>
            </div>
          </div>
        </div>
      </div>
    ) : template?.productView === 'CUSTOM' &&
      !template?.template?.components?.some((x) => x?.type === 'CAROUSEL') ? (
      <div
        className="campaign-template-list-item"
        style={{
          backgroundImage: `url(https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/chat-background.svg)`,
          ...(template?.template?.id === selectedTemplate_?.template?.id
            ? { border: '2px solid #32A7E8' }
            : {}),
        }}
        onClick={() => {
          setSelectedTemplate_ && setSelectedTemplate_(template);
          goBack && goBack();
        }}
      >
        <div className="campaign-template-list-item-header-content">
          <TexWithTruncate
            title={template?.campaignTitle ?? ''}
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
                    text={template?.footerText ?? ''}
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
        style={{
          backgroundImage: `url(https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/chat-background.svg)`,

          ...(template?.template?.id === selectedTemplate_?.template?.id
            ? { border: '2px solid #32A7E8' }
            : {}),
        }}
        // style={{ backgroundImage: `url(${SHARED_PNGS.WhatsAppGrid})` }}
        onClick={() => {
          setSelectedTemplate_ && setSelectedTemplate_(template);
          goBack && goBack();
        }}
      >
        <div className="campaign-template-list-item-header-content">
          <TexWithTruncate
            title={template?.campaignTitle ?? ''}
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
                  <span style={{ ...globalStyles.mL3 }}>
                    {product?.carouselButtons?.[0]
                      ? product?.carouselButtons?.[0]
                      : 'Order Now'}
                  </span>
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
                  <span style={{ ...globalStyles.mL3 }}>
                    {product?.carouselButtons?.[1]
                      ? product?.carouselButtons?.[1]
                      : 'View Catalogue'}
                  </span>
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
        selectedCampaignTemplate={selectedTemplate_}
        templates={templates}
        isTemplatesLoading={isTemplatesLoading}
        languagePopup={languagePopup}
        setLanguagePopup={setLanguagePopup}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        showTemplateSelectWarning={showTemplateSelectWarning}
        setShowTemplateSelectWarning={setShowTemplateSelectWarning}
        handleKeyEnter={handleKeyEnter}
      />
      {isTemplatesLoading ? (
        <div
          style={{
            flex: 1,
            display: 'flex',
            width: '90%',
            minHeight: '77vh',
          }}
        >
          <div
            style={{
              columnCount: 4,
              columnGap: 20,

              width: '100%',
            }}
          >
            {Array.from({ length: 8 })?.map((item, index) => (
              <div
                style={{
                  height:
                    (index + 1) % 4 === 1 || (index + 1) % 4 === 0 ? 320 : 280,
                  width: '100%',
                  ...globalStyles.mB16,
                }}
              >
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{
                    flex: '1 1 0',
                    height: '100%',
                    '-webkit-transform': 'none',
                    borderRadius: '8px',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      ) : isNoRecords ? (
        noTemplateView()
      ) : _.isEmpty(templateData) ? (
        noSearchResultsView()
      ) : (
        <div className="campaign-template-list-container">
          <div
            className={
              fromThreads
                ? 'campaign-template-drawer-list'
                : 'campaign-template-list'
            }
          >
            {templateData?.map((template: any) => renderTemplate(template))}
          </div>
        </div>
      )}
      <TypebotPreviewDrawer
        drawerOpen={typebotPreviewDrawerOpen ?? false}
        onClose={() =>
          setTypebotPreviewDrawerOpen && setTypebotPreviewDrawerOpen(false)
        }
        botName={cloneMessageBotResponse?.data?.bot?.name ?? ''}
        botDescription={cloneMessageBotResponse?.data?.bot?.description ?? ''}
        botId={cloneMessageBotResponse?.data?.bot?.id ?? ''}
        onUseTemplate={async () => {
          setCurrentStep && setCurrentStep('Designer');
          onChange &&
            onChange('selectedBot', {
              botName: cloneMessageBotResponse?.data?.bot?.name ?? '',
              status:
                cloneMessageBotResponse?.data?.bot?.settings?.general
                  ?.isBrandingEnabled,
              triggers: '',
              botId: cloneMessageBotResponse?.data?.bot?.id ?? '',
            });

          window.open(
            `https://botbuilder${
              getConfigValue('APP_ENV') === 'PROD' ? '' : '-qa'
            }.zotok.ai/typebots/${cloneMessageBotResponse?.data?.bot?.id}/edit?token=${token}&refreshToken=${refreshToken}&workspaceId=${workspaceId}&library=true&title=${campaignData?.campaignName}&journeyId=${journeyId}`
          );

          setTypebotPreviewDrawerOpen && setTypebotPreviewDrawerOpen(false);
          onClickPublish && onClickPublish(false);
        }}
      />
    </div>
  );
};
