import { titleTruncate } from '@zonofi/common';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ThemeContext, colors, openFileInNewTab } from '@zonofi/shared';
import React, { useState } from 'react';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';

interface QrCodeCardProps {
  fileName: string;
  url: string;
  selected: boolean;
  onSelect: () => void;
  onDelete: () => void;
}

export const QrCodeCard: React.FC<QrCodeCardProps> = ({
  fileName,
  url,
  selected,
  onSelect,
  onDelete,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [hover, setHover] = useState(false);

  return (
    <div className={`qr-card ${selected ? 'selected' : ''}`} onClick={onSelect}>
      {selected && <COMMS_SVGS.TickCircle className="selected-tick" />}
      <img src={url} alt={fileName} className="card-image" />
      <div className="image-details">
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: theme.text.primary,
          }}
        >
          {titleTruncate(fileName, 20)}
        </span>
        <Popup
          trigger={
            <div
              style={{
                padding: 2,
                borderRadius: 4,
                cursor: 'pointer',
                border: '1px solid transparent',
                ...(hover && {
                  border: `1px solid ${theme.secondary}`,
                  background: `${theme.secondary}1A`,
                }),
              }}
            >
              <Icon
                type="entypo"
                name="dots-three-vertical"
                color={hover ? theme.secondary : colors.gray.primary}
                size={18}
              />
            </div>
          }
          on={['click', 'hover']}
          position={['bottom right', 'bottom left']}
          arrow={false}
          closeOnDocumentClick={true}
          onOpen={() => setHover(true)}
          onClose={() => setHover(false)}
          contentStyle={{zIndex: 420000}}
          
        >
          <div className="img-options-menu">
            <div
              className="menu-item"
              onClick={() => openFileInNewTab(url, fileName)}
            >
              <COMMS_SVGS.Eye width={20} />
              <span
                className="comms-font-size-regular"
                style={theme.fontConfig.regular}
              >
                View
              </span>
            </div>
            <div className="menu-item" onClick={onDelete}>
              <COMMS_SVGS.DeleteIcon color="#EA0500" width={20} />
              <span
                className="comms-font-size-regular"
                style={{ ...theme.fontConfig.regular, color: '#EA0500' }}
              >
                Delete
              </span>
            </div>
          </div>
        </Popup>
      </div>
    </div>
  );
};
