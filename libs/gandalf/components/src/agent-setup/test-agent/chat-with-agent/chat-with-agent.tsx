import ZoButton from '@zonofi/zo-components/input/zo-button/zo-button';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SVGS } from '../../../assets';
import './chat-with-agent.scss';
import { AgentPerformance } from './agent-performance/agent-performance';
import {
  getToken,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';
import { TrainBetter } from './train-better/train-better';
import { useNavigate } from 'react-router-dom';
import { TEST_AGENT_ROUTES } from '@zonofi/gandalf-utilities';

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
  const navigate = useNavigate();
  const [eventCounter, setEventCounter] = useState<number>(0);
  const [goodResCounter, setGoodResCounter] = useState<number>(0);
  const [trainBetterDialogue, setTrainBetterDialogue] =
    useState<boolean>(false);
  const [showPerfomanceDialogue, setShowPerfomanceDialogue] =
    useState<boolean>(false);

  const playgroundUrl = getConfigValue('PLAYGROUND_URL');
  const src = useMemo(
    () =>
      `${playgroundUrl}/?workspaceId=${workspaceId}&token=${token}&isTesting=true`,
    [workspaceId, token]
  );

  const onGoodClick = () => {
    setEventCounter((prev) => prev + 1);
    setGoodResCounter((prev) => prev + 1);
    setShowPerfomanceDialogue(false);
  };

  const onPoorClick = () => {
    setEventCounter((prev) => prev + 1);
    setShowPerfomanceDialogue(false);
    setTrainBetterDialogue(true);
  };

  const upgradeKnowledgeClick = () => {
    setTrainBetterDialogue(false);
    navigate(TEST_AGENT_ROUTES.UPGRADE_KNOWLEDGE.path);
  };

  const closeTrainBetterDialogue = () => {
    setTrainBetterDialogue(false);
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Only accept messages from your trusted iframe origin
      const allowedOrigins = [playgroundUrl];
      if (!allowedOrigins.includes(event.origin)) return;

      const { data, origin } = event || {};
      const { type } = data || {};

      if (origin === playgroundUrl) {
        console.log(event);
        if (data.data.action === 'upgradeKnowledge') {
          upgradeKnowledgeClick();
        }

        if (data.data.action === 'thumbsUp') {
          onGoodClick();
        }

        if (type === 'agentResponse') {
          console.log('event received');
          setShowPerfomanceDialogue(true);
        }
      }
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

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
          label={'Deploy Agent'}
          disabled={goodResCounter < 1}
          endIcon={
            goodResCounter < 1 ? null : <img src={SVGS.RightArrowIcon} alt="" />
          }
          className="chat-with-agent-footer-continue"
        />
      </div>
      {/* {showPerfomanceDialogue && (
        <AgentPerformance onGoodClick={onGoodClick} onPoorClick={onPoorClick} />
      )} */}
      {/* {trainBetterDialogue && (
        <TrainBetter
          upgradeKnowledgeClick={upgradeKnowledgeClick}
          closeDialogueClick={closeTrainBetterDialogue}
        />
      )} */}
    </div>
  );
};
