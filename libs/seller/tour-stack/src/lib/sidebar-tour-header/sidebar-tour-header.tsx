import { LinearProgress } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

export const SidebarTourHeader: React.FC<any> = ({
  handleClose,
  completed,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        padding: '16px',
        top: '8px',
        boxSizing: 'border-box',
        width: '100%',
        borderBottom: '1px solid #D9D9D933',
        background: '#132C45',
        position: 'relative',
      }}
    >
      <div
        className="customer-onboarding-checklist-sidebar-close-button"
        style={{
          display: 'flex',
          cursor: 'pointer',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'absolute',
          top: '4px',
          borderRadius: '4px',
          right: '4px',
          padding: '8px',
          boxSizing: 'border-box',
        }}
        onClick={() => {
          handleClose();
        }}
      >
        <SHARED_SVGS.ChecklistCloseComp width={20} height={20} />
      </div>
      <div
        className="primary-font-regular"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          width: '100%',
          alignItems: 'flex-start',
        }}
      >
        <span
          style={{
            background: '#595959',
            padding: '2px 4px',
            borderRadius: '4px',
            color: 'white',
            fontSize: '10px',
            lineHeight: '14px',
          }}
        >
          Objective
        </span>
        <span
          className="primary-font-semibold"
          style={{
            fontSize: '16px',
            lineHeight: '20px',
            color: 'white',
            fontWeight: 700,
          }}
        >
          Grow revenue by WhatsApp Campaigns!{' '}
          <span role="img" aria-label="rocket-emoji">
            🚀
          </span>
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          gap: '4px',
          width: '100%',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
      >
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
        <div
          style={{
            display: 'flex',
            gap: '2px',
            zIndex: 6,
            justifyContent: 'flex-start',
          }}
        >
          <SHARED_SVGS.CheckComp width={16} height={16} />
          <span
            className="primary-font-semibold"
            style={{ fontSize: '12px', lineHeight: '16px', color: 'white' }}
          >
            {completed}% complete
          </span>
        </div>
      </div>
      <SHARED_SVGS.ChecklistDrawerBackground
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          zIndex: 1,
          padding: 0,
        }}
      />
    </div>
  );
};
