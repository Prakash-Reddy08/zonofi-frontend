import React, { useEffect, useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { GuidanceContent } from '../agent-tasks-and-settings/use-agent-settings';
import { AgentGuidanceEnum, GuidancePrompt } from '@zonofi/seller-rtk-store';
import { PromptItem } from './prompt-item';
import { camelCase, startCase } from 'lodash';
import { ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface GuidanceItemProps extends GuidanceContent {
  setExpanded: (id: AgentGuidanceEnum, isAddNew?: boolean) => void;
  updatePrompt: (
    key: AgentGuidanceEnum,
    promptId: number,
    promptKey: keyof GuidancePrompt,
    value: string | boolean
  ) => void;
  addNewPrompt: (key: AgentGuidanceEnum, prompt: GuidancePrompt) => void;
  deletePrompt: (key: AgentGuidanceEnum, promptId: number) => void;
}

type GuidancePromptData = GuidancePrompt & { isNew: boolean };

export const GuidanceItem: React.FC<GuidanceItemProps> = ({
  expanded,
  id,
  prompts,
  setExpanded,
  title,
  updatePrompt,
  addNewPrompt,
  deletePrompt,
}) => {
  const [promptsData, setPromptsData] = useState<GuidancePromptData[]>([]);

  useEffect(() => {
    setPromptsData(
      prompts.map((item) => ({
        ...item,
        isNew: false,
      }))
    );
  }, [prompts]);

  const addEmptyPrompt = () => {
    const promptName =
      promptsData.length === 0
        ? '1'
        : Number(promptsData.slice(-1)[0].name.split(' ')[1] || '0') + 1;
    const prompt: GuidancePromptData = {
      isNew: true,
      enabled: true,
      name: `Prompt ${promptName}`,
      prompt: '',
    };
    const temp = [...promptsData, prompt];
    setPromptsData(temp);
    setExpanded(id, true);
  };

  const onDeletePrompt = (promptId: number, isNew: boolean) => {
    if (!isNew) deletePrompt(id, promptId);
    const temp = promptsData.filter((_, id) => id !== promptId);
    setPromptsData(temp);
  };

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
            {promptsData.length} Prompts
          </div>
        </div>
        {expanded ? <ExpandLess /> : <ExpandMore />}
      </div>
      <div className="guidance-item-divider" />
      {expanded &&
        promptsData.map((prompt, idx) => (
          <PromptItem
            key={idx}
            {...prompt}
            updatePrompt={(promptKey, value) =>
              updatePrompt(id, idx, promptKey, value)
            }
            addNewPrompt={(prompt) => addNewPrompt(id, prompt)}
            deletePrompt={() => onDeletePrompt(idx, prompt.isNew)}
          />
        ))}
      <div className="guidance-item-section">
        <ZoButton
          onClick={addEmptyPrompt}
          label={'Add New Guidance'}
          startIcon={<img src={SHARED_SVGS.Plus} alt="" />}
          className="add-prompt-button primary-font-semibold seller-font-size-regular"
          size="small"
        />
      </div>
    </div>
  );
};
