import React from 'react';
import './empty-test-agent-view.scss';
import { PNGS, SVGS } from '../../assets';
import { useEmptyTestAgentView } from './hooks/use-empty-test-agent-view';

interface EmptyTestAgentViewProps {
  setMsgText: (val: string) => void;
}

export const EmptyTestAgentView: React.FC<EmptyTestAgentViewProps> = ({
  setMsgText,
}) => {
  const { sampleQuestions } = useEmptyTestAgentView();

  return (
    <div className="empty-test-agent-view">
      <div className="empty-test-agent-view-container">
        <img src={PNGS.MonitorImage} alt="" width={122} height={122} />
        <div className="empty-test-agent-view-text">
          <span className="empty-test-agent-view-text-heading primary-font-bold">
            Test ZoAI agent answers to go <br /> live with confidence
          </span>
          <span className="empty-test-agent-view-text-description primary-font-regular">
            See how ZoAI agent handles real conversations. <br />
            Refine answers before you go live to <br /> ensure high-quality
            support.
          </span>
        </div>
        <div className="empty-test-agent-view-questions">
          {sampleQuestions?.map((question) => {
            return (
              <div
                className="agent-sample-question"
                onClick={() => {
                  setMsgText(question);
                }}
              >
                <span className="agent-sample-question-text primary-font-regular">
                  {question}
                </span>
                <img
                  src={SVGS.SendOutlinedIcon}
                  alt=""
                  width={20}
                  height={20}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
