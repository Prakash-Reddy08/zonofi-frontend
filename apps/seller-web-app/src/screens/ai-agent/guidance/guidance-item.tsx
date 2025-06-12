import React, { Fragment } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { GuidanceContent } from '../agent-settings';
import { AgentGuidanceEnum } from '@zonofi/seller-rtk-store';
import { PromptItem } from './prompt-item';
import { camelCase, startCase } from 'lodash';
import { ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface GuidanceItemProps extends GuidanceContent {
  setExpanded: (id: AgentGuidanceEnum) => void;
}

export const GuidanceItem: React.FC<GuidanceItemProps> = ({
  expanded,
  id,
  prompts,
  setExpanded,
  title,
}) => {
  return (
    <div className="guidance-item">
      <div
        className="guidance-item-section guidance-item-header"
        onClick={() => setExpanded(id)}
      >
        <div>
          <div className="primary-font-semibold seller-font-size-sub-heading">
            {startCase(camelCase(title))}
          </div>
          <div className="primary-font-regular seller-font-size-regular">
            {prompts.length} Prompts
          </div>
        </div>
        {expanded ? <ExpandLess /> : <ExpandMore />}
      </div>
      <div className="guidance-item-divider" />
      {expanded &&
        prompts.map((prompt, idx) => <PromptItem key={idx} {...prompt} />)}
      <ZoButton
        onClick={() => {}}
        label={'Add New Guidance'}
        startIcon={<img src={SHARED_SVGS.Plus} alt="" />}
        className="add-prompt-button primary-font-semibold seller-font-size-regular"
        size="small"
      />
    </div>
  );
};
