import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button';
import React from 'react';
import './whatsapp-chat-menu.scss';
import { JTBD_SVGS } from '../../../../assets';
import { MenuItem } from '../../../../common/interface';
import ListItemButton from '@mui/material/ListItemButton';

interface WhatsappChatMenuProps {
  items: MenuItem[];
  onClose: () => void;
  onMenuItemClick: (quickReply: string) => void;
  onSendClick: () => void;
  quickReply: string;
}

export const WhatsappChatMenu: React.FC<WhatsappChatMenuProps> = ({
  items,
  onClose,
  onMenuItemClick,
  onSendClick,
  quickReply,
}) => {
  return (
    <div className="whatsapp-chat-menu">
      <div className="whatsapp-chat-menu-header">
        <img
          src={JTBD_SVGS.CloseBlackIcon}
          alt=""
          className="close-icon"
          onClick={() => {
            onClose();
            console.log('Clicked');
          }}
        />
        <span className="whatsapp-chat-menu-header-text tertiary-font-semibold">
          Menu
        </span>
        <img
          src={JTBD_SVGS.CloseBlackIcon}
          alt=""
          className="close-icon hidden-icon"
        />
      </div>
      <div className="whatsapp-chat-menu-body">
        {items.map((item) => {
          const isSelected = item?.title === quickReply;
          return (
            <ListItemButton
              key={item?.title}
              onClick={() => onMenuItemClick(item?.title)}
              TouchRippleProps={{
                style: { color: 'rgba(0, 191, 255, 0.5)' },
              }}
              sx={{
                borderRadius: '4px',
                py: '8px',
                px: '16px',
                '&:hover': {
                  backgroundColor: 'rgba(0, 191, 255, 0.08)',
                },
                justifyContent: 'space-between',
                flexGrow: 0,
              }}
            >
              <div className="menu-item-body-text">
                <span className="menu-item-body-text-title tertiary-font-semibold">
                  {item?.title}
                </span>
                <span className="menu-item-body-text-description tertiary-font-regular">
                  {item?.description}
                </span>
              </div>
              <div
                className={`menu-item-body-radio ${
                  isSelected && 'selected-radio'
                }`}
              >
                {isSelected && (
                  <div className={`menu-item-body-radio-indicator`} />
                )}
              </div>
            </ListItemButton>
          );
        })}
      </div>
      <div className="whatsapp-chat-menu-footer">
        {quickReply ? (
          <ZoButton
            onClick={() => {
              if (quickReply) {
                onSendClick();
              }
            }}
            label={'Send'}
            className="whatsapp-chat-menu-footer-menu"
          />
        ) : (
          <span className="whatsapp-chat-menu-footer-placeholder tertiary-font-regular">
            Tap to select an item
          </span>
        )}
      </div>
    </div>
  );
};
