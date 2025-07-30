import React from 'react';
import './campaign-progress-bar.scss';
import { GetString } from '@zonofi/zo-components';
import { Player } from '@lottiefiles/react-lottie-player';
import { SHARED_SVGS } from '@zonofi/shared';

interface StepProps {
  status: 'idle' | 'loading' | 'done';
  label: string;
  subLabel?: string;
}

const Step: React.FC<StepProps> = ({ status, label }) => {
  return (
    <div className={`step ${status}`}>
      {status === 'done' ? (
        <img
          src={SHARED_SVGS.TickDoneCheckGreen}
          style={{ height: 20, width: 20 }}
        />
      ) : status === 'loading' ? (
        <Player
          autoplay
          loop
          src="https://assets1.lottiefiles.com/packages/lf20_usmfx6bp.json"
          className="lottie-loader"
        />
      ) : (
        <span className="circle-placeholder" />
      )}
      <GetString
        text={label}
        fontStyle="semibold"
        fontColor={status === 'done' ? '#000' : '#999'}
        className="label-text"
      />
    </div>
  );
};

interface CampaignProgressBarProps {
  stage: 'prepare' | 'publish' | 'send' | 'complete';
}

export const CampaignProgressBar: React.FC<CampaignProgressBarProps> = ({
  stage,
}) => {
  const getStatus = (target: 'prepare' | 'publish' | 'send') => {
    if (stage === target) return 'loading';
    if (
      (stage === 'publish' && target === 'prepare') ||
      (stage === 'send' && (target === 'prepare' || target === 'publish')) ||
      stage === 'complete'
    ) {
      return 'done';
    }
    return 'idle';
  };

  return (
    <div className="campaign-progress-wrapper">
      <Step
        status={getStatus('prepare')}
        label={
          stage === 'prepare' ? 'Preparing campaign...' : 'Campaign Prepared'
        }
      />
      <div className="step-divider" />
      <Step
        status={getStatus('publish')}
        label={stage === 'publish' ? 'Publishing...' : 'Published'}
      />
      <div className="step-divider" />
      <Step
        status={getStatus('send')}
        label={stage === 'send' ? 'Sending...' : 'Sent to 20 test customers'}
      />
    </div>
  );
};
