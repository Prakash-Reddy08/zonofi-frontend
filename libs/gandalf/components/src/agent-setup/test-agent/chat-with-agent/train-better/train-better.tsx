import ZoButton from '@zonofi/zo-components/input/zo-button/zo-button';
import React from 'react';
import './train-better.scss';

interface TrainBetterProps {
  upgradeKnowledgeClick: () => void;
  closeDialogueClick: () => void;
}

export const TrainBetter: React.FC<TrainBetterProps> = ({
  upgradeKnowledgeClick,
  closeDialogueClick,
}) => {
  return (
    <div className="train-better">
      <div className="train-better-text">
        <span className="train-better-text-heading primary-font-semibold">
          Train Your Agent Better
        </span>
        <span className="train-better-text-description primary-font-regular">
          You can provide more information to train your agent better responses
        </span>
      </div>
      <div className="train-better-buttons">
        <ZoButton
          onClick={upgradeKnowledgeClick}
          label={'Upgrade Knowledge'}
          className="train-better-buttons-upgrade"
        />
        <ZoButton
          onClick={closeDialogueClick}
          label={'Try a Different Question'}
          className="train-better-buttons-try"
        />
      </div>
    </div>
  );
};
