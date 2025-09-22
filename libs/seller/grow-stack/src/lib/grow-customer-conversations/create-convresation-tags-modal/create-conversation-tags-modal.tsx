import React, { useState } from 'react';
import './create-conversation-tags-modal.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';

interface CreateConversationModalProps {
  onCreate: (tag: string) => void;
  onClose: () => void;
}
export const CreateConversationTagsModal: React.FC<
  CreateConversationModalProps
> = ({ onClose = () => {}, onCreate = () => {} }) => {
  const [inputTag, setInputTag] = useState<string>('');
  return (
    <>
      <div className="create-conversation-tags-modal-container">
        <div className="create-conversation-tags-modal-header">
          <span className="font-12-bold-tertiary">Create New Tag</span>
          <img
            src={SHARED_SVGS.CloseIconNew}
            width={16}
            height={16}
            alt="close create tag modal icon"
            onClick={onClose}
          />
        </div>
        <div className="create-conversation-tags-modal-input seller-font-size-regular primary-font-regular">
          <span className="font-10-regular-tertiary">
            Tag Name<span className="required">*</span>
          </span>
          <ZoInputText
            onFocus={() => {}}
            value={inputTag}
            placeholder="Enter Tag Name"
            startAdornment={
              <SHARED_SVGS.PriceTag width={16} height={16} color="#262626" />
            }
            containerStyles={{
              borderRadius: '6px',
            }}
            name="tag"
            borderColor="#D9D9D9"
            customZoInputContainerStyle={{
              borderRadius: '6px',
            }}
            onBlur={(val) => {
              setInputTag(val);
            }}
          />
        </div>
        <div className="create-conversation-tags-modal-footer">
          <ZoButton
            onClick={() => {
              onClose();
            }}
            variant="secondary"
            className="create-conversation-tags-modal-footer-cancel seller-font-size-medium primary-font-semibold"
            label={'Cancel'}
          />
          <ZoButton
            onClick={() => {
              onCreate(inputTag);
              setInputTag('');
            }}
            variant="primary"
            className="create-conversation-tags-modal-footer-create seller-font-size-medium primary-font-semibold"
            label={'Create'}
          />
        </div>
      </div>
      <div
        className="create-conversation-tags-modal-backdrop"
        onClick={onClose}
      />
    </>
  );
};
