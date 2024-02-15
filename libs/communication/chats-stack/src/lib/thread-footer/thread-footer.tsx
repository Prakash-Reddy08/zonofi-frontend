import { COMMS_SVGS } from '@zonofi/communication-components';
import React from 'react';
import './thread-footer.scss';

export const ThreadFooter: React.FC = () => {
  return (
    <div className="thread-footer">
      <COMMS_SVGS.InfoIconReverse className="thread-footer__icon" />
      <span className="thread-footer__content">
        You have closed this thread. If you have any query on this topic, please
        feel free to reopen again.
      </span>
    </div>
  );
};
