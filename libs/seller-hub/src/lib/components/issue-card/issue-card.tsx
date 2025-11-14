import React from 'react';
import './issue-card.scss';
import { SVGS } from '../../assets';
import { kebabCase, startCase } from 'lodash';
import '../../conversations/_conversation-utils.scss';
import { MessageKebabMenu } from '../message-kebab-menu/message-kebab-menu';
export const IssueCard: React.FC = () => {
  const status = 'open';
  const statusClassName = kebabCase(status).toLowerCase();
  return (
    <div className="issue-card">
      <div className="issue-card__header">
        <div className="issue-card__header-left">
          <span className="font-semibold issue-card__header-left-title">
            <img src={SVGS.ErrorPurple} alt="" />
            Issue Created
          </span>
          <div className={`status-details ${status.toLowerCase()}`}>
            <div className={`marker ${statusClassName}`} />
            {startCase(status)}
          </div>
        </div>
        <div className="issue-card__header-right">
          <div className="font-regular issue-card__header-right-time">
            <img src={SVGS.Clock} alt="" /> 12:32 PM
          </div>
          <MessageKebabMenu />
        </div>
      </div>
      <div className="issue-card__body-wrapper">
        <div className="message-with-image">
          <img src={'https://picsum.photos/241/122'} alt="" className="" />
          <div className="message-with-image-message font-regular">
            Customer has an issue with his previous order. The bottles in the
            box are broken in transport.
          </div>
        </div>
        <img src={SVGS.Whatsapp} alt="" width={24} />
      </div>
      <div className="issue-card__footer">
        <span className="upload-status font-regular">Uploaded</span>
        <button className="btn btn-primary font-regular">
          View Issue <img src={SVGS.ArrowDown} />
        </button>
      </div>
    </div>
  );
};
