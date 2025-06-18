import ZoButton from '@zonofi/zo-components/input/zo-button/zo-button';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SVGS } from '../../../assets';
import './chat-with-agent.scss';
import { AgentPerformance } from '../agent-performance/agent-performance';
import {
  getToken,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';

interface ChatWithAgentProps {
  onBackClick: () => void;
  onContinueClick: () => void;
}

export const ChatWithAgent: React.FC<ChatWithAgentProps> = ({
  onBackClick,
  onContinueClick,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const token = useAppSelector(getToken);

  const [showPerfomanceDialogue, setShowPerfomanceDialogue] =
    useState<boolean>(false);

  const playgroundUrl = getConfigValue('PLAYGROUND_URL');
  const src = useMemo(
    () => `${playgroundUrl}/?workspaceId=${workspaceId}&token=${token}`,
    [workspaceId, token]
  );

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Only accept messages from your trusted iframe origin
      const allowedOrigins = [playgroundUrl];
      if (!allowedOrigins.includes(event.origin)) return;

      const { type, data } = event.data || {};

      console.log('event?.data: ', event?.data);
      console.log('event?.type: ', type);

      if (origin === playgroundUrl) {
        console.log('test: origin: ');
        console.log('📨 Message received from Streamlit iframe:', {
          type,
          data,
        });

        // Now handle the message types
        if (type === 'agentResponse') {
          // e.g., handle a specific event from Streamlit
          console.log('Handling some-event with data:', data);
          setShowPerfomanceDialogue(true);
        }
      }
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  console.log('showPerfomanceDialogue: ', showPerfomanceDialogue);

  return (
    <div className="chat-with-agent">
      <iframe
        src={src}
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
      {showPerfomanceDialogue && <AgentPerformance />}
    </div>
  );
};
