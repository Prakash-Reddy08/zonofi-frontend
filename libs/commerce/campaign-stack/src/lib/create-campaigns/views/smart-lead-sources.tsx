import { getConfigValue } from '@zonofi/common';
import {
  CampaignDataProps,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  Modal,
  NewSwitchTabs,
  SHARED_PNGS,
  SHARED_SVGS,
  Tooltip,
  VideoThumbnail,
  globalStyles,
} from '@zonofi/shared';
import { GetString, ZoInputText } from '@zonofi/zo-components';
import React, { useState } from 'react';

interface SmartLeadSourcesProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
}

export const SmartLeadSources: React.FC<SmartLeadSourcesProps> = ({
  campaignData,
  onChange,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [openModal, setOpenModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [copied, setCopied] = useState(false);
  const [expandInstructions, setExpandInstructions] = useState(false);
  const [expandWebHook, setExpandWebHook] = useState(false);
  const apiEndpoint =
    getConfigValue('API_ENDPOINT') || 'https://api-qa.zotok.ai';
  const link = `${apiEndpoint}/hub/commerce-v2/webhooks/leadgen/indiamart/${workspaceId}`;
  const tabs = [
    {
      tabName: 'CTWA / Meta Lead gen',
      tabIcon: SHARED_SVGS.MetaIcon,
      tabWidth: 200,
    },
    {
      tabName: 'India Mart',
      tabIcon: SHARED_PNGS.IndiaMartIcon,
      tabWidth: 125,
    },
  ];

  const tips: string[] = [
    'Ad IDs are 15 digits long and found in your Ads Manager URL',
    'Post IDs follow the format: PageID_PostID',
    'Your ad must be active to sync properly',
    'Changes may take 5–10 minutes to reflect',
  ];

  const metaTypes = [
    {
      id: 'CTWA',
      value: 'CTWA',
    },
    {
      id: 'METALEADGEN',
      value: 'Meta Lead Gen',
    },
  ];

  const steps: string[] = [
    'Log in to your IndiaMART Seller Account.',
    'Navigate to the Lead Manager section.',
    'Click on the three vertical dots in the popup.',
    'Select Import/Export Leads.',
    'Click on Push API.',
    'Select Source as Others and add your CRM name.',
    'A pop-up will appear — kindly add the Webhook URL copied from the Bot section under “Webhook Listener URL.”',
  ];

  const benefits = [
    {
      Icon: SHARED_SVGS.NotificationIcon,
      title: 'Automated Lead Notification',
      desc: 'Receive IndiaMART inquiries directly on Zotok in real-time.',
    },
    {
      Icon: SHARED_SVGS.MessageResponseIcon,
      title: 'Improved Response Time',
      desc: 'Respond to leads faster, improving conversion chances.',
    },
    {
      Icon: SHARED_SVGS.WhatsAppIcon,
      title: 'Centralized Communication',
      desc: 'Manage all inquiries in one platform — no need to switch tools.',
    },
    {
      Icon: SHARED_SVGS.SettingsIcon,
      title: 'Enhanced Customer Engagement',
      desc: 'Use personalized templates and automated replies for better interactions.',
    },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
        scrollbarWidth: 'none',
        overflowY: 'scroll',
        flex: 1,
      }}
    >
      {selectedTab === 0 ? (
        <>
          <div
            className="campaign-ctwa-view"
            style={{
              padding: 0,
              boxSizing: 'border-box',
            }}
          >
            <NewSwitchTabs
              tabs={tabs}
              selectedTab={selectedTab}
              setSelectedTab={(val) => {
                if (val === 0) {
                  onChange('adSource', 'CTWA');
                } else {
                  onChange('adSource', 'INDIAMART');
                }
                setSelectedTab(val);
              }}
              tabButtonContainerStyles={{
                paddingLeft: 16,
                marginLeft: 0,
                paddingBottom: 0,
              }}
              tabTextStyle={{
                fontSize: '14px',
                lineHeight: '22px',
              }}
              tabButtonStyle={{ minWidth: 'auto' }}
              changeHoverState={true}
            />

            <div
              style={{
                width: '100%',
                height: '1px',
                backgroundColor: '#D9D9D9',
              }}
            />
            <div style={{ ...globalStyles.p16 }}>
              <span className="zo-input-text-container">
                <span className={`input_text__title`}>
                  Select the type of meta ad you are creating
                  <span className="input_text__asterisk">*</span>
                </span>
              </span>

              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.mT16,
                  ...globalStyles.mB24,
                }}
              >
                {metaTypes?.map((types) => (
                  <div
                    className={`campaign-adSource-button primary-font-regular ${
                      campaignData?.adSource === types.id
                        ? 'campaign-adSource-button-selected'
                        : 'campaign-adSource-button-default'
                    }`}
                    onClick={() => {
                      onChange('adSource', types.id);
                    }}
                  >
                    {types.value}
                  </div>
                ))}
              </div>
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  gap: 16,
                }}
              >
                <div
                  style={{
                    ...globalStyles.mT10,
                    width: '50%',
                  }}
                >
                  <ZoInputText
                    name="Facebook Ad ID"
                    title="Facebook Ad ID"
                    value={campaignData.campaignName}
                    inputFieldProps={{
                      name: 'Facebook Ad ID',
                      placeholder: 'Enter your Facebook Ad ID',
                      value: campaignData.AddId,
                      onChange: (e) => onChange('AddId', e.target.value),
                      type: 'text',
                    }}
                    placeholder="Enter"
                    required={true}
                    onFocus={() => {}}
                    onBlur={() => {}}
                    extraTitle={
                      <div>
                        <Tooltip title="Add ID">
                          <img src={SHARED_SVGS?.InfoIconBlack} />
                        </Tooltip>
                      </div>
                    }
                  />
                </div>
                <div style={{ ...globalStyles.mT10, width: '50%' }}>
                  <ZoInputText
                    name="Facebook Post ID"
                    title="Facebook Post ID"
                    value={campaignData.campaignName}
                    inputFieldProps={{
                      name: 'Facebook Post ID',
                      value: campaignData.postId,
                      placeholder: 'Enter your Facebook Post ID',
                      onChange: (e) => onChange('postId', e.target.value),
                      type: 'text',
                    }}
                    placeholder="Enter"
                    required={false}
                    onFocus={() => {}}
                    onBlur={() => {}}
                    extraTitle={
                      <div>
                        <Tooltip title="Post ID">
                          <img src={SHARED_SVGS?.InfoIconBlack} />
                        </Tooltip>
                      </div>
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            className="campaign-ctwa-view"
            style={{
              height: 'max-content',
              padding: 16,
              boxSizing: 'border-box',
              ...globalStyles.mT16,
            }}
          >
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcSpaceBetn,
              }}
            >
              <GetString
                text="Instructions"
                fontSize="16px"
                fontStyle="semibold"
                fontColor="#262626"
              />
              <img
                src={
                  expandInstructions
                    ? SHARED_SVGS.ArrowDown
                    : SHARED_SVGS.ArrowUp
                }
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  setExpandInstructions(!expandInstructions);
                }}
              />
            </div>

            {expandInstructions && (
              <>
                <div className="campaign-ctwa-video-content">
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                    }}
                  >
                    <VideoThumbnail
                      src={
                        'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-videos/ctwa+video+edit+final.mp4'
                      }
                      height={72}
                      width={95}
                    />
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexColumn,
                        ...globalStyles.mL16,
                      }}
                    >
                      <GetString
                        text="What is CTWA Ads & How does it help?"
                        fontSize="16px"
                        fontStyle="semibold"
                      />
                      <GetString
                        text="Watch this short video to quickly find your Ad ID for campaign setup."
                        fontSize="12px"
                        fontColor="#8C8C8C"
                      />
                      <GetString
                        text="00:56"
                        fontSize="12px"
                        fontColor="#8C8C8C"
                      />
                    </div>
                  </div>
                  <GetString
                    text="Watch Video →"
                    fontSize="14px"
                    fontColor="#32A7E8"
                    style={{
                      cursor: 'pointer',
                      margin: '6px, 12px',
                      minWidth: '102px',
                    }}
                    onClick={() => {
                      setOpenModal(true);
                    }}
                  />
                </div>

                <div className="campaign-adSource-quick-tips">
                  <div className="campaign-adSource-quick-tips-header">
                    <img src={SHARED_SVGS.BulbIcon} width={18} height={18} />
                    <GetString
                      text="Quick Tips"
                      fontStyle="semibold"
                      fontSize="16px"
                      fontColor="#222"
                    />
                  </div>

                  <div className="campaign-adSource-quick-tips-list">
                    {tips.map((tip, index) => (
                      <GetString
                        key={index}
                        text={tip}
                        fontSize="14px"
                        fontColor="#8C8C8C"
                        Icon={'•'}
                        size={16}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </>
      ) : (
        <>
          <div
            className="campaign-ctwa-view"
            style={{
              padding: 0,
              boxSizing: 'border-box',
            }}
          >
            <NewSwitchTabs
              tabs={tabs}
              selectedTab={selectedTab}
              setSelectedTab={(val) => {
                if (val === 0) {
                  onChange('adSource', 'CTWA');
                }
                setSelectedTab(val);
              }}
              tabButtonContainerStyles={{
                paddingLeft: 16,
                marginLeft: 0,
                paddingBottom: 0,
              }}
              tabTextStyle={{
                fontSize: '14px',
                lineHeight: '22px',
              }}
              tabButtonStyle={{ minWidth: 'auto' }}
              changeHoverState={true}
            />

            <div
              style={{
                width: '100%',
                height: '1px',
                backgroundColor: '#D9D9D9',
              }}
            />

            <div style={{ ...globalStyles.p16 }}>
              <GetString
                text="India Mart"
                fontSize="16px"
                fontStyle="semibold"
              />
              <GetString
                text="Easily connect your IndiaMART account with ZöTok to receive and manage leads in real time. Automate notifications, speed up responses, and engage customers—all from one platform."
                fontSize="12px"
                fontColor="#8C8C8C"
              />

              <div className="campaign-adSource-copy-link">
                <div className="campaign-adSource-copy-link__box">
                  <GetString
                    text={link}
                    fontSize="14px"
                    fontColor="#333"
                    className="campaign-adSource-copy-link__text"
                  />
                  <button
                    className="campaign-adSource-copy-link__button"
                    onClick={handleCopy}
                  >
                    {copied ? 'Copied!' : 'Copy Link'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            className="campaign-ctwa-view"
            style={{
              ...globalStyles.p16,
              ...globalStyles.mT16,
              boxSizing: 'border-box',
            }}
          >
            <div className="campaign-adSource">
              <div className="campaign-adSource__instructions">
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenterJcSpaceBetn,
                  }}
                >
                  <GetString
                    text="Instructions to Configure IndiaMART Webhook"
                    fontStyle="semibold"
                    fontSize="16px"
                    fontColor="#222"
                  />
                  <img
                    src={
                      expandWebHook
                        ? SHARED_SVGS.ArrowDown
                        : SHARED_SVGS.ArrowUp
                    }
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      setExpandWebHook(!expandWebHook);
                    }}
                  />
                </div>

                {expandWebHook && (
                  <ol>
                    {steps.map((step, index) => (
                      <li key={index}>
                        <GetString
                          text={step}
                          fontSize="14px"
                          fontColor="#444"
                        />
                      </li>
                    ))}
                  </ol>
                )}
              </div>
              {expandWebHook && (
                <div className="campaign-adSource__why">
                  <GetString
                    text="Why Integrate IndiaMART with Zotok?"
                    fontStyle="semibold"
                    fontSize="15px"
                    fontColor="#222"
                  />
                  <div className="campaign-adSource__cards">
                    {benefits.map(({ Icon, title, desc }, index) => (
                      <div key={index} className="campaign-adSource__card">
                        <img src={Icon} width={24} height={24} alt="" />
                        <GetString
                          text={title}
                          fontStyle="semibold"
                          fontSize="14px"
                          fontColor="#222"
                        />
                        <GetString
                          text={desc}
                          fontSize="13px"
                          fontColor="#555"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <Modal
        open={openModal}
        onClickClose={() => {
          setOpenModal(false);
        }}
        customModalCloseButtonStyle={{ display: 'none' }}
        //@ts-ignore
        customModalStyle={{
          width: '78%',
          padding: 42,
        }}
        modalContent={
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
            }}
          >
            <video
              controls
              src={
                'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-videos/ctwa+video+edit+final.mp4'
              }
              style={{ width: '100%', height: '100%', borderRadius: 12 }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        }
      />
    </div>
  );
};
