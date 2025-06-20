import { GuidancePrompt } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton, ZoInputTextArea } from '@zonofi/zo-components';
import { isEmpty } from 'lodash';
import React, { useState } from 'react';

interface PromptItemProps extends GuidancePrompt {
  updatePrompt: (key: keyof GuidancePrompt, value: string | boolean) => void;
  isNew?: boolean;
  addNewPrompt: (prompt: GuidancePrompt) => void;
  deletePrompt: () => void;
}

export const PromptItem: React.FC<PromptItemProps> = ({
  name,
  enabled,
  prompt,
  updatePrompt,
  isNew,
  addNewPrompt,
  deletePrompt,
}) => {
  const [isEdit, setIsEdit] = useState(isNew);
  const [description, setDescription] = useState(prompt);

  return (
    <div className="guidance-item-section guidance-prompt">
      <div className="guidance-prompt-item">
        <div className="guidance-prompt-content">
          <div className="guidance-prompt-header">
            <div className="guidance-prompt-title">
              <div className="primary-font-semibold seller-font-size-medium">
                {name}
              </div>
              {!isEdit && (
                <div
                  className={`guidance-prompt-status ${
                    enabled ? 'enabled' : 'diabled'
                  } primary-font-regular seller-font-size-regular`}
                >
                  {enabled ? 'Enabled' : 'Not Enabled'}
                </div>
              )}
            </div>
            {isEdit && (
              <ZoButton
                onClick={() => {
                  updatePrompt('enabled', !enabled);
                  if (!isNew) {
                    setIsEdit(false);
                  }
                }}
                label={enabled ? 'Disable' : 'Enable'}
                size="extraSmall"
                className={`guidance-prompt-actions-item-button ${
                  enabled ? 'disable' : 'enable'
                } primary-font-semibold seller-font-size-regular`}
              />
            )}
          </div>
          {isEdit ? (
            <ZoInputTextArea
              value={description}
              placeholder={`Write your guidance here focusing on the topic for each piece, you can test your guidance without saving or enabling it`}
              maxRows={4}
              onChange={(e) => setDescription(e.target.value)}
              inputFieldProps={{
                value: description,
                maxLength: 250,
              }}
              inputTextAreaStyle={{
                height: 'auto',
                minHeight: '60px',
                overflow: 'scroll',
                fontSize: '14px',
              }}
            />
          ) : (
            <div className="primary-font-regular seller-font-size-medium">
              {description}
            </div>
          )}
        </div>
        {!isEdit && (
          <div className="guidance-prompt-actions">
            <div className="guidance-prompt-actions-item edit">
              <SHARED_SVGS.EditIcon
                height={22}
                width={22}
                onClick={() => setIsEdit(true)}
              />
            </div>
            <div className="guidance-prompt-actions-item delete">
              <SHARED_SVGS.DeleteIcon
                height={22}
                width={22}
                onClick={() => deletePrompt()}
              />
            </div>
          </div>
        )}
      </div>
      {isEdit && (
        <div className="guidance-prompt-footer">
          {/* <ZoButton
          onClick={() => {}}
          label={'Audience'}
          startIcon={<img src={SHARED_SVGS.Plus} alt="" />}
          className="guidance-prompt-audiance primary-font-semibold seller-font-size-regular"
          size="small"
        /> */}
          <div />
          <div className="guidance-prompt-actions">
            <ZoButton
              onClick={() => {
                if (isNew) {
                  addNewPrompt({ name, prompt: description, enabled });
                } else {
                  updatePrompt('prompt', description);
                }
                setIsEdit(false);
              }}
              label={'Save'}
              className="primary-font-semibold seller-font-size-regular"
              size="small"
              variant="primary"
              disabled={isEmpty(description)}
            />
            <ZoButton
              onClick={() => {
                if (isNew) {
                  deletePrompt();
                } else {
                  setDescription(prompt);
                  setIsEdit(false);
                }
              }}
              label={'Cancel'}
              className="primary-font-semibold seller-font-size-regular"
              size="small"
              variant="secondary"
            />
          </div>
        </div>
      )}
    </div>
  );
};
