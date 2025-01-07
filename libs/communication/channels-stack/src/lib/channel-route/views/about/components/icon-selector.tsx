import React, { useState } from 'react';
import './icon-selector.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import Picker, { Emoji, Theme } from 'emoji-picker-react';
import { useOuterClick } from '@zonofi/communication-chats-stack';
import { IssueAvatarMap } from '@zonofi/chats-web';
import { ChannelDetails, IssueTransactionType } from '@zonofi/seller-rtk-store';
import { ScreenType } from '../../../../channel-details-drawer-v2/channel-details-drawer-v2';

interface EditableComponentProps {
  emojiId?: string;
  onChange: (id: string) => void;
  disable?: boolean;
  transactionType?: ChannelDetails['transactionType'];
  screen: ScreenType;
}

export const IconSelector: React.FC<EditableComponentProps> = ({
  emojiId,
  onChange,
  disable,
  transactionType,
  screen,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const pickerRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.icon-selector-edit')) return;
    setIsEditing(false);
  });
  const handleEditClick = () => {
    if (disable) return;
    setIsEditing((prev) => !prev);
  };

  return (
    <div className="icon-selector-main">
      <div className="icon-selector">
        {screen === 'channel' ? (
          <>
            <span className="icon-selector-selected-icon primary-font-bold">
              {emojiId ? <Emoji unified={emojiId} /> : '#'}
            </span>
            <div className="icon-selector-edit" onClick={handleEditClick}>
              <Z_SVGS.PencilIcon width={12} height={12} />
            </div>
          </>
        ) : (
          <img
            src={
              IssueAvatarMap?.[transactionType || IssueTransactionType.UNKNOWN]
            }
            alt={`${
              transactionType || transactionType || IssueTransactionType.UNKNOWN
            } avatar`}
            width={'44px'}
          />
        )}
      </div>
      <div ref={pickerRef}>
        <Picker
          className="icon-selector-main-icon-picker"
          height={300}
          width={300}
          previewConfig={{ showPreview: false }}
          style={{
            position: 'absolute',
            top: 0,
            left: '104px',
            background: '#fff',
            zIndex: 100,
          }}
          onEmojiClick={({ unified }) => {
            onChange(unified);
          }}
          open={isEditing}
          theme={Theme.LIGHT}
          skinTonesDisabled={true}
        />
      </div>
    </div>
  );
};
