import React, { useContext } from 'react';
import { SHARED_SVGS, Tooltip, colors, globalStyles } from '@zonofi/shared';
import {
  useAppSelector,
  getCurrentChannel,
  getSelectedCustomerDetails,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../assets';
import { Avatar } from '@zonofi/chats-web';
import './trigger-bot-header.scss';
import { GetString, ZoAvatar } from '@zonofi/zo-components';

interface ChatDetailsHeader {
  onClose: () => void;
  onGoBack?: () => void;
  title?: string;
  subTitle?: string;
  showBackIcon?: boolean;
  onSaveChanges?: () => void;
}

export const ChatDetailsHeader: React.FC<ChatDetailsHeader> = ({
  onClose,
  onGoBack,
  title,
  subTitle,
  showBackIcon = true,
  onSaveChanges,
}) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  const senderName =
    selectedCustomer?.name ||
    currentChannel?.customerName ||
    currentChannel?.channelName ||
    '';

  return (
    <div className="trigger-bot-header">
      <section
        className="header-section"
        style={{
          backgroundColor: showBackIcon ? '#fff' : '#fff',
          ...(showBackIcon
            ? { ...globalStyles.pT12, ...globalStyles.pB12 }
            : {}),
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
              <img src={SHARED_SVGS.LeftArrow} alt="" />
            </div>
          )}

          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
              gap: '2px',
            }}
          >
            {title ? (
              <GetString
                text={title}
                fontStyle="semibold"
                fontSize="12px"
                fontColor="#808285"
              />
            ) : (
              <GetString
                text={'Trigger Bot to'}
                fontStyle="regular"
                fontSize="12px"
                fontColor="#808285"
              />
            )}

            {subTitle ? (
              <div className="title primary-font-regular">{subTitle}</div>
            ) : (
              senderName && (
                <div className="customer">
                  {/* <Avatar
                    size="mini"
                    title={senderName}
                    id={currentChannel?.id}
                    variant={'user'}
                  /> */}
                  <ZoAvatar title={senderName} />
                  <span className="primary-font-semibold">{senderName}</span>
                </div>
              )
            )}
          </div>
        </div>
        <div className="bot-header-right">
          {showBackIcon && (
            <div
              className="trigger-bot-button"
              onClick={() => {
                onSaveChanges && onSaveChanges();
              }}
            >
              <div className="edit-bot-text primary-font-regular">Save</div>
            </div>
          )}
          <Tooltip title="Close">
            <div className="close" onClick={onClose}>
              <COMMS_SVGS.CloseCross
                // height={22}
                // color={colors.gray.primary}
                // onClick={onClose}
                style={{ cursor: 'pointer' }}
              />
            </div>
          </Tooltip>
        </div>
      </section>
    </div>
  );
};
