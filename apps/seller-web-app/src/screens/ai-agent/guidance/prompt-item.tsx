import { GuidancePrompt } from '@zonofi/seller-rtk-store';
import React from 'react';

interface PromptItemProps extends GuidancePrompt {}

export const PromptItem: React.FC<PromptItemProps> = ({
  name,
  enabled,
  prompt,
}) => {
  return (
    <div className="guidance-prompt">
      <div className="guidance-prompt-content">
        <div className="guidance-prompt-title">
          <div className="primary-font-semibold seller-font-size-medium">
            {name}
          </div>
          <div
            className={`guidance-prompt-status ${
              enabled ? 'enabled' : 'diabled'
            } primary-font-regular seller-font-size-regular`}
          >
            {enabled ? 'Enabled' : 'Not Enabled'}
          </div>
        </div>
        <div className="primary-font-regular seller-font-size-medium">
          {prompt}
        </div>
      </div>
    </div>
  );
};
