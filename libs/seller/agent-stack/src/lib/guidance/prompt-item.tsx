import { AgentPrompt, GuidancePrompt } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton, ZoInputTextArea, ZoSwitch } from '@zonofi/zo-components';
import { isEmpty } from 'lodash';
import React, { useEffect, useState } from 'react';

interface PromptItemProps extends GuidancePrompt {
  updatePrompt: (key: keyof AgentPrompt, value: string | boolean) => void;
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
  console.log('isNew : ', isNew);
  const [isEdit, setIsEdit] = useState(isNew);
  const [description, setDescription] = useState(prompt);

  useEffect(() => {
    if (isNew) setIsEdit(true);
  }, [isNew]);

  return (
    <div className="guidance-container-item-section guidance-container-item-prompt">
      <div className="guidance-container-item-prompt-item">
        <div className="guidance-container-item-prompt-content">
          <div className="guidance-container-item-prompt-header">
            <div className="guidance-container-item-prompt-title">
              <span className="primary-font-semibold">{name}</span>
              {!isEdit && (
                <span
                  className={`guidance-container-item-prompt-status ${
                    enabled ? 'enabled' : 'diabled'
                  } primary-font-regular`}
                >
                  {enabled ? 'Enabled' : 'Not Enabled'}
                </span>
              )}
            </div>
            {isEdit && (
              <div className="guidance-container-item-prompt-status-switch">
                <span className="guidance-container-item-prompt-status primary-font-regular">
                  {enabled ? 'Enabled' : 'Not Enabled'}
                </span>
                <ZoSwitch
                  checked={enabled}
                  onClick={() => {
                    updatePrompt('enabled', !enabled);
                  }}
                  color="#2ABB7F"
                />
              </div>
            )}
          </div>
          {isEdit ? (
            <ZoInputTextArea
              value={description}
              placeholder={`Write your guidance here focusing on the topic for each piece, you can test your guidance without saving or enabling it`}
              maxRows={4}
              onChange={(e) => setDescription(e.target.value)}
              inputFieldProps={{ value: description }}
              inputTextAreaStyle={{
                height: 'auto',
                minHeight: '60px',
                overflow: 'scroll',
                fontSize: '14px',
                lineHeight: '20px',
              }}
            />
          ) : (
            <span className="guidance-container-item-prompt-content-description primary-font-regular">
              {description}
            </span>
          )}
        </div>
        {!isEdit && (
          <div className="guidance-container-item-prompt-actions">
            <div className="guidance-container-item-prompt-actions-item edit">
              <SHARED_SVGS.EditIcon
                height={22}
                width={22}
                onClick={() => setIsEdit(true)}
              />
            </div>
            <div className="guidance-container-item-prompt-actions-item delete">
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
        <div className="guidance-container-item-prompt-footer">
          <div />
          <div className="guidance-container-item-prompt-actions">
            <ZoButton
              onClick={() => deletePrompt()}
              label={'Delete'}
              className="primary-font-semibold seller-font-size-regular"
              size="small"
              variant="secondaryDanger"
              startIcon={
                <SHARED_SVGS.DeleteIcon
                  height={22}
                  width={22}
                  color="#DD360C"
                />
              }
            />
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
