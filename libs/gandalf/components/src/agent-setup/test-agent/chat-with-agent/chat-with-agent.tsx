import ZoButton from '@zonofi/zo-components/input/zo-button/zo-button';
import React, { useRef } from 'react';
import { SVGS } from '../../../assets';
import './chat-with-agent.scss';

interface ChatWithAgentProps {
  onBackClick: () => void;
  onContinueClick: () => void;
}

export const ChatWithAgent: React.FC<ChatWithAgentProps> = ({
  onBackClick,
  onContinueClick,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  return (
    <div className="chat-with-agent" style={{ flex: 1 }}>
      <iframe
        src="https://playground-qa.zotok.ai/"
        ref={iframeRef}
        title="Streamlit App"
        width="100%"
        height="100%"
        frameBorder="0"
        allowFullScreen
      />
      <div className="chat-with-agent-footer">
        <ZoButton
          onClick={onBackClick}
          label={'Back'}
          startIcon={<img src={SVGS.LeftArrowBlue} alt="" />}
          className="chat-with-agent-footer-back"
        />
        <ZoButton
          onClick={onContinueClick}
          label={'Continue'}
          endIcon={<img src={SVGS.RightArrowIcon} alt="" />}
          className="chat-with-agent-footer-continue"
        />
      </div>
    </div>
  );
};
