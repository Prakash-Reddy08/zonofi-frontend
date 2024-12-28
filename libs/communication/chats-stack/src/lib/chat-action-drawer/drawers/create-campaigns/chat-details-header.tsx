import React, { useContext } from 'react';
import {
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import {
  useAppSelector,
  getCurrentChannel,
  ActiveCampaignView,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../assets';
import { Avatar } from '@zonofi/chats-web';
import './chat-details-header.scss';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';

interface ChatDetailsHeader {
  onClose: () => void;
  setActiveScreen?: React.Dispatch<React.SetStateAction<ActiveCampaignView>>;
  activeSreen?: ActiveCampaignView;
  clearData?: () => void;
  onGoBack?: () => void;
  title?: string;
  subTitle?: string;
  showBackIcon?: boolean;
}

export const ChatDetailsHeader: React.FC<ChatDetailsHeader> = ({
  onClose,
  setActiveScreen,
  activeSreen,
  clearData,
  onGoBack,
  title,
  subTitle,
  showBackIcon = true,
}) => {
  const { theme } = useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  return (
    <section
      className="header-section"
      style={{
        backgroundColor:
          activeSreen === ActiveCampaignView.TEMPLATE_VIEW
            ? '#fff'
            : 'transparent',
      }}
    >
      <div
        className="header-content"
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        {showBackIcon && (
          <div
            style={{ ...globalStyles.mR10, cursor: 'pointer' }}
            onClick={onGoBack}
          >
            <img src={SHARED_SVGS.ArrowLeft} alt="" />
          </div>
        )}

        <div
          style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}
        >
          {title ? (
            <div
              style={{
                ...theme.fontConfig.semiBold,
                color: theme.text.primary,
              }}
              className="comms-font-size-regular"
            >
              {title}
            </div>
          ) : (
            <div className="title" style={theme.fontConfig.regular}>
              Send Campaign to
            </div>
          )}

          {subTitle ? (
            <div className="title" style={theme.fontConfig.regular}>
              {subTitle}
            </div>
          ) : (
            currentChannel?.channelName && (
              <div className="customer">
                <Avatar
                  size="mini"
                  title={currentChannel?.channelName}
                  id={currentChannel?.id}
                  variant={'user'}
                />
                <span
                  style={{
                    ...theme.fontConfig.semiBold,
                    color: theme.text.primary,
                    marginLeft: -4,
                  }}
                  className="comms-font-size-regular"
                >
                  {currentChannel?.channelName}
                </span>
              </div>
            )
          )}
        </div>
      </div>
      <div className="campaign-header-right">
        {isUserPermittedToEditCampaign && (
          <div
            className="create-campaign-button"
            onClick={() => {
              clearData && clearData();
              setActiveScreen &&
                setActiveScreen(ActiveCampaignView.TEMPLATE_VIEW);
            }}
          >
            <div
              style={theme.fontConfig.semiBold}
              className="edit-campaign-button"
            >
              +
            </div>
            <div
              style={theme.fontConfig.semiBold}
              className="edit-campaign-text"
            >
              Create Campaign
            </div>
          </div>
        )}
        <div className="header-close">
          <COMMS_SVGS.CloseCross
            height={22}
            color={colors.gray.primary}
            onClick={onClose}
            style={{ cursor: 'pointer' }}
          />
        </div>
      </div>
    </section>
  );
};
