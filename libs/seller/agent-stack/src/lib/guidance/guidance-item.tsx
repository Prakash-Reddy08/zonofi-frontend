import React, { useEffect, useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import {
  agentTaskToIconMap,
  GuidanceContent,
} from '../agent-settings/use-agent-settings';
import { AgentGuidanceTaskEnum, AgentPrompt } from '@zonofi/seller-rtk-store';
import { PromptItem } from './prompt-item';
import { camelCase, startCase } from 'lodash';

interface GuidanceItemProps extends GuidanceContent {
  setExpanded: (id: AgentGuidanceTaskEnum, isAddNew?: boolean) => void;
  updatePrompt: (
    key: AgentGuidanceTaskEnum,
    promptId: number,
    promptKey: keyof AgentPrompt,
    value: string | boolean
  ) => void;
  addNewPrompt: (key: AgentGuidanceTaskEnum, prompt: AgentPrompt) => void;
  deletePrompt: (key: AgentGuidanceTaskEnum, promptId: number) => void;
}

type GuidancePromptData = AgentPrompt & { isNew: boolean };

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
      prompts?.map((item) => ({
        ...item,
        isNew: false,
      }))
    );
  }, [prompts]);

  const onDeletePrompt = (promptId: number, isNew: boolean) => {
    if (!isNew) deletePrompt(id, promptId);
    const temp = promptsData.filter((_, id) => id !== promptId);
    setPromptsData(temp);
  };

  return (
    <div className={`guidance-container-item ${expanded ? 'border' : ''}`}>
      <div
        className={`guidance-container-item-section guidance-container-item-header ${
          expanded ? 'expanded' : ''
        }`}
        onClick={() => setExpanded(id)}
      >
        <div className="guidance-container-item-header-left">
          <div className="guidance-container-item-header-left-img">
            <img
              src={agentTaskToIconMap[id as AgentGuidanceTaskEnum]}
              width={20}
              height={20}
              alt={`${id}-icon`}
            />
          </div>
          <div className="guidance-container-item-header-left-info">
            <div className="primary-font-semibold guidance-container-item-header-left-info-title">
              {startCase(camelCase(title))}
            </div>
            {promptsData && promptsData?.length && (
              <div className="primary-font-regular guidance-container-item-header-left-info-prompt">
                {promptsData?.length} Prompts
              </div>
            )}
          </div>
        </div>
        {expanded ? <ExpandLess /> : <ExpandMore />}
      </div>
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
    </div>
  );
};
