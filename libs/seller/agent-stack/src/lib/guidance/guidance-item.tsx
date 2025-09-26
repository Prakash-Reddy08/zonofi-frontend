import React, { useEffect, useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import {
  agentTaskToIconMap,
  GuidanceContent,
} from '../agent-settings/use-agent-settings';
import {
  AgentGuidanceTaskEnum,
  AgentPrompt,
  GuidanceAssistantId,
} from '@zonofi/seller-rtk-store';
import { PromptItem } from './prompt-item';
import { camelCase, startCase } from 'lodash';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';

interface GuidanceItemProps extends GuidanceContent {
  assistantId: GuidanceAssistantId;
  setExpanded: (id: AgentGuidanceTaskEnum, isAddNew?: boolean) => void;
  updatePrompt: (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    promptId: number,
    promptKey: keyof AgentPrompt,
    value: string | boolean
  ) => void;
  addNewPrompt: (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    prompt: AgentPrompt
  ) => void;
  deletePrompt: (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    promptId: number
  ) => void;
  deleteGuidance: (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum
  ) => void;
}

type GuidancePromptData = AgentPrompt & { isNew: boolean };

export const GuidanceItem: React.FC<GuidanceItemProps> = ({
  expanded,
  id,
  assistantId,
  prompts,
  setExpanded,
  title,
  updatePrompt,
  addNewPrompt,
  deletePrompt,
  deleteGuidance,
}) => {
  const [promptsData, setPromptsData] = useState<GuidancePromptData[]>([]);

  useEffect(() => {
    if (prompts.length === 0) {
      addEmptyPrompt();
    } else {
      setPromptsData(
        prompts?.map((item) => ({
          ...item,
          isNew: false,
        }))
      );
    }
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
    if (!isNew) deletePrompt(assistantId, id, promptId);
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
            <CustomSvg
              svg={agentTaskToIconMap[id as AgentGuidanceTaskEnum]}
              width={20}
              height={20}
              colors={{ fill: 'white' }}
            />
          </div>
          <div className="guidance-container-item-header-left-info">
            <div className="primary-font-semibold guidance-container-item-header-left-info-title">
              {startCase(camelCase(title))}
            </div>
            {promptsData && promptsData?.length > 0 && (
              <div className="primary-font-regular guidance-container-item-header-left-info-prompt">
                {promptsData?.length} Prompts
              </div>
            )}
          </div>
        </div>
        <div className="guidance-container-item-header-right">
          {expanded && (
            <>
              <div
                className="guidance-container-item-header-right-add-icon primary-font-semibold seller-font-size-medium"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addEmptyPrompt();
                }}
              >
                <SHARED_SVGS.AddCircleUnfilled
                  color="#32A7E8"
                  width={15}
                  height={15}
                />
                <span className="primary-font-semibold guidance-container-item-header-right-add-new">
                  Add New
                </span>
              </div>
              <SHARED_SVGS.DeleteIcon
                width={20}
                height={20}
                color="#DD360C"
                className="guidance-container-item-header-right-delete-icon"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  deleteGuidance(assistantId, id);
                }}
              />
            </>
          )}
          {expanded ? <ExpandLess /> : <ExpandMore />}
        </div>
      </div>
      {expanded &&
        promptsData.map((prompt, idx) => (
          <PromptItem
            key={idx}
            {...prompt}
            updatePrompt={(promptKey, value) =>
              updatePrompt(assistantId, id, idx, promptKey, value)
            }
            addNewPrompt={(prompt) => addNewPrompt(assistantId, id, prompt)}
            deletePrompt={() => onDeletePrompt(idx, prompt.isNew)}
          />
        ))}
    </div>
  );
};
