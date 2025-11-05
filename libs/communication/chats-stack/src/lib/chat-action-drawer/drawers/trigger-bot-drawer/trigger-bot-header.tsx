import React, { useContext } from 'react';
import { SHARED_SVGS, colors, globalStyles } from '@zonofi/shared';
import { useAppSelector, getCurrentChannel } from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../assets';
import { Avatar } from '@zonofi/chats-web';
import './trigger-bot-header.scss';
import { GetString } from '@zonofi/zo-components';

interface ChatDetailsHeader {
  onClose: () => void;
  onGoBack?: () => void;
  title?: string;
  subTitle?: string;
  showBackIcon?: boolean;
}

export const ChatDetailsHeader: React.FC<ChatDetailsHeader> = ({
  onClose,
  onGoBack,
  title,
  subTitle,
  showBackIcon = true,
}) => {
  const currentChannel = useAppSelector(getCurrentChannel);

  return (
    <div className="trigger-bot-header">
      <section
        className="header-section"
        style={{
          backgroundColor: 'transparent',
        }}
      >
        <div
          className="header-content"
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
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
              <GetString text={title} fontStyle="semibold" fontSize="12px" />
            ) : (
              <GetString
                text={'trigger Bot to'}
                fontStyle="regular"
                fontSize="12px"
              />
            )}

            {subTitle ? (
              <div className="title primary-font-regular">{subTitle}</div>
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
                    className="primary-font-regular"
                    style={{
                      marginLeft: -4,
                    }}
                  >
                    {currentChannel?.channelName}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
        <div className="bot-header-right">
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
    </div>
  );
};
