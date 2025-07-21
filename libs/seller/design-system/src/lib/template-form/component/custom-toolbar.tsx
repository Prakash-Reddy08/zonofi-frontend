import React from 'react';
import EmojiPicker, { Emoji } from 'emoji-picker-react';
import { SHARED_SVGS } from '@zonofi/shared';

interface CustomToolbarProps {
  isComponentDisabled: boolean;
  pickerRef: any;
  isEmojiPickerOpen: boolean;
  handleEmojiSelect: (e: any) => void;
  handleEmojiButtonClick: (e: any) => void;
  handleVariableButtonClick: (e: any) => void;
  applyFormatting: (format: 'bold' | 'italic' | 'strikethrough') => void;
}
export const CustomToolbar: React.FC<CustomToolbarProps> = ({
  isComponentDisabled,
  pickerRef,
  isEmojiPickerOpen,
  handleEmojiSelect,
  handleEmojiButtonClick,
  handleVariableButtonClick,
  applyFormatting,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          className="formatting-buttons-container"
          style={{ display: 'flex', alignItems: 'center', gap: '2px' }}
        >
          <span
            className="formatting-buttons-container-button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              applyFormatting('bold');
            }}
            style={{
              ...(isComponentDisabled
                ? { cursor: 'not-allowed' }
                : { cursor: 'pointer' }),
            }}
          >
            B
          </span>
          <span
            className="formatting-buttons-container-button"
            onClick={() => applyFormatting('italic')}
            style={{
              ...(isComponentDisabled
                ? { cursor: 'not-allowed' }
                : { cursor: 'pointer' }),
            }}
          >
            <i>I</i>
          </span>
          <span
            className="formatting-buttons-container-button"
            onClick={() => applyFormatting('strikethrough')}
            style={{
              ...(isComponentDisabled
                ? { cursor: 'not-allowed' }
                : { cursor: 'pointer' }),
            }}
          >
            <s>S</s>
          </span>
          <span
            className="formatting-buttons-container-button formatting-buttons-container-button-Emoji"
            onClick={handleEmojiButtonClick}
            key={'emoji-1f60'}
            style={{
              ...(isComponentDisabled
                ? { cursor: 'not-allowed' }
                : { cursor: 'pointer' }),
            }}
          >
            <Emoji unified="1f60a" size={20} />
          </span>
          <div className="emoji-picker-container" ref={pickerRef}>
            <EmojiPicker
              categories={[]}
              width={264}
              height={240}
              open={isEmojiPickerOpen}
              previewConfig={{
                showPreview: false,
              }}
              onEmojiClick={handleEmojiSelect}
              lazyLoadEmojis={true}
              className="primary-font-semibold"
            />
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            height: '24px',
            alignItems: 'center',
            justifyContent: 'center',
            width: '1px',
            backgroundColor: '#d9d9d9',
          }}
        />
        <button
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '6px 4px',
            gap: '4px',
            fontSize: '14px',
            lineHeight: '20px',
            color: '#32A7E8',
            background: 'transparent',
            cursor: 'pointer',
          }}
          onClick={handleVariableButtonClick}
        >
          <SHARED_SVGS.AddCircleUnfilled width={20} height={20} />
          Add Variable
          <SHARED_SVGS.InfoIconButton width={20} height={20} />
        </button>
      </div>
      <div className="primary-font-regular key-container">
        Use <span className="primary-font-semibold key-box">/</span> or{' '}
        <span className="primary-font-semibold key-box">{'{'}</span> key to add
        variables
      </div>
    </div>
  );
};
