import React, { useState } from 'react';
import './icon-selector.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import Picker, { Emoji, Theme } from 'emoji-picker-react';
import { useOuterClick } from '@zonofi/communication-chats-stack';

interface EditableComponentProps {
  emojiId?: string;
  onChange: (id: string) => void;
}

export const IconSelector: React.FC<EditableComponentProps> = ({
  emojiId,
  onChange,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const pickerRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.icon-selector-edit')) return;
    setIsEditing(false);
  });
  const handleEditClick = () => {
    setIsEditing((prev) => !prev);
  };

  return (
    <div className="icon-selector-main">
      <div className="icon-selector">
        <span className="icon-selector-selected-icon primary-font-bold">
          {emojiId ? <Emoji unified={emojiId} /> : '#'}
        </span>
        <div className="icon-selector-edit" onClick={handleEditClick}>
          <Z_SVGS.PencilIcon width={12} height={12} />
        </div>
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
        />
      </div>
    </div>
  );
};
