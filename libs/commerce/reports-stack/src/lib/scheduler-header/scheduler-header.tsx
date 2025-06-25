import React, { useContext } from 'react';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';

import './styles.scss';
import { ReportType } from '../../model';

interface SchedulerHeader {
  onClose: () => void;
  reportType: ReportType;
  isBackShow?: false;
  setCreateScheduleDrawerOpen?: (val: boolean) => void;
  setViewSchedulersDrawerOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  resetFilters?: () => void;
  reportHeadingLabel: string;
}

export const SchedulerHeader: React.FC<SchedulerHeader> = ({
  onClose,
  reportType,
  isBackShow = true,
  setCreateScheduleDrawerOpen,
  setViewSchedulersDrawerOpen,
  resetFilters,
  reportHeadingLabel,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <section className="header-section">
      <div className="header-content">
        {isBackShow && (
          <img
            src={SHARED_SVGS.LeftArrow}
            alt=""
            style={{ height: 24, cursor: 'pointer' }}
            onClick={() => {
              resetFilters && resetFilters();
              setViewSchedulersDrawerOpen && setViewSchedulersDrawerOpen(true);
            }}
          />
        )}

        <div
          style={{
            ...theme.fontConfig.semiBold,
            color: theme.text.primary,
            ...globalStyles.mL12,
            ...globalStyles.font20,
          }}
        >
          {reportHeadingLabel}
        </div>
      </div>
      <div className="schedule-header-right">
        {setCreateScheduleDrawerOpen && (
          <div
            className="schedule-report-button"
            onClick={() => {
              setViewSchedulersDrawerOpen && setViewSchedulersDrawerOpen(false);
              setCreateScheduleDrawerOpen(true);
            }}
          >
            <img src={SHARED_SVGS.ScheduleIcon} alt="" />
            <div
              style={theme.fontConfig.semiBold}
              className="schedule-report-text"
            >
              Create Scheduler
            </div>
          </div>
        )}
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
