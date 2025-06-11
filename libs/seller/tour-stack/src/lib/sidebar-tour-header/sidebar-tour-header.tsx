import { LinearProgress } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './sidebar-tour-header.scss';

interface SidebarTourHeaderProps {
  handleClose: () => void;
  completed: number;
}

export const SidebarTourHeader: React.FC<SidebarTourHeaderProps> = ({
  handleClose,
  completed,
}) => {
  return (
    <div className="sidebar-tour-header">
      <div className="close-button" onClick={handleClose}>
        <SHARED_SVGS.ChecklistCloseComp width={20} height={20} />
      </div>
      <div className="objective-container">
        <span className="objective-label">Objective</span>
        <span className="primary-font-semibold objective-title">
          Grow revenue by WhatsApp Campaigns!{' '}
          <span role="img" aria-label="rocket-emoji">
            🚀
          </span>
        </span>
      </div>
      <div className="progress-container">
        <LinearProgress
          variant="determinate"
          value={completed}
          sx={{
            width: '100%',
            height: '10px',
            zIndex: 5,
            borderRadius: '50px',
            backgroundColor: '#CCEFE0',
            '& .MuiLinearProgress-bar': {
              backgroundColor: '#2ABB7F',
              borderRadius: '50px',
            },
          }}
        />
        <div className="progress-label">
          <SHARED_SVGS.CheckComp width={16} height={16} />
          <span className="primary-font-semibold progress-text">
            {completed}% complete
          </span>
        </div>
      </div>
      <SHARED_SVGS.ChecklistDrawerBackground className="background-svg" />
    </div>
  );
};
