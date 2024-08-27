import React, { useContext } from 'react';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';

import './styles.scss';

interface SchedulerHeader {
  onClose: () => void;
  reportType: string;
}

export const SchedulerHeader: React.FC<SchedulerHeader> = ({ onClose, reportType }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <section className="header-section">
      <div className="header-content">
        <img src={SHARED_SVGS.LeftArrow} alt="" style={{height: 24}} />
        <div
          style={{
            ...theme.fontConfig.semiBold,
            color: theme.text.primary,
            ...globalStyles.mL12,
            ...globalStyles.font20,
          }}
        >
          {`Schedule Report for ${reportType} Order Report`}
        </div>
      </div>
      <div className="schedule-header-right">
        <div className="header-close">
          <img
            src={SHARED_SVGS.CrossIcon}
            alt=""
            style={{ height: 22, width: 22, cursor: 'pointer' }}
            onClick={onClose}
          />
        </div>
      </div>
    </section>
  );
};
