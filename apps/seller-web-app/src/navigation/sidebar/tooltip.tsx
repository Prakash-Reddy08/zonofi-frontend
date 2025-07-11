import { tooltipClasses, TooltipProps } from '@mui/material/Tooltip';
import React from 'react';
import { Tooltip as SharedTooltip } from '@zonofi/shared';

export const Tooltip: React.FC<TooltipProps> = React.memo(
  ({ title, children }) => {
    return (
      <SharedTooltip
        slotProps={{
          popper: {
            sx: {
              [`&.${tooltipClasses.popper}[data-popper-placement*="right"] .${tooltipClasses.tooltip}`]:
                {
                  marginLeft: '0px',
                },
            },
          },
        }}
        placement="right"
        title={title}
      >
        {children}
      </SharedTooltip>
    );
  }
);
