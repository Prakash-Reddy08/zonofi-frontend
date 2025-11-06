import React, { useEffect, useState } from 'react';
import './create-conversation-tags-modal.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';

interface CreateConversationModalProps {
  onCreate?: (tag: string) => void;
  onClose?: () => void;
  onEdit?: (tag: string, updatedTag: string) => void;
  tagToEdit?: string | undefined;
}
export const CreateConversationTagsModal: React.FC<
  CreateConversationModalProps
> = ({
  onClose = () => {},
  onCreate = () => {},
  tagToEdit = undefined,
  onEdit = () => {},
}) => {
  const [inputTag, setInputTag] = useState<string>(tagToEdit || '');

  useEffect(() => {
    setInputTag(tagToEdit || '');
  }, [tagToEdit]);

  return (
    <>
      <div className="create-conversation-tags-modal-container">
        <div className="create-conversation-tags-modal-header">
          <span className="font-14-bold-tertiary">
            {tagToEdit ? 'Edit' : 'Create New'} Tag
          </span>
          <span className="closeIcon">
            <img
              src={SHARED_SVGS.CloseIconNew}
              width={16}
              height={16}
              alt="close create tag modal icon"
              onClick={onClose}
            />
          </span>
        </div>
        <div className="create-conversation-tags-modal-input seller-font-size-regular primary-font-regular">
          <span className="font-12-regular-tertiary">
            Tag Name<span className="required">*</span>
          </span>
          <ZoInputText
            onFocus={() => {}}
            value={inputTag}
            placeholder="Enter Tag Name"
            startAdornment={
              <SHARED_SVGS.PriceTag width={18} height={18} color="#262626" />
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
            style={{ height: '38px' }}
          />
          <ZoButton
            onClick={() => {
              if (tagToEdit !== undefined) {
                onEdit(inputTag, tagToEdit);
              } else {
                onCreate(inputTag);
              }
              setInputTag('');
            }}
            variant="primary"
            className="create-conversation-tags-modal-footer-create seller-font-size-medium primary-font-semibold"
            label={'Create'}
            style={{ height: '38px' }}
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
