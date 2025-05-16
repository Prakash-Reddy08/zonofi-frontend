import React from 'react';
import { useTranslation } from 'react-i18next';
import { tooltipClasses } from '@mui/material';
import { Tooltip } from '../tool-tip/tool-tip';
import { SHARED_SVGS } from '../assets';

interface InfoTooltipProps {
  path: string[];
  title: string;
}

export const InfoTooltip: React.FC<InfoTooltipProps> = ({ path, title }) => {
  const translationKey = [...path, 'tooltips', title].join('.');
  const { t: getString } = useTranslation();

  const value = getString(translationKey, title);

  return (
    <Tooltip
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
      title={value}
    >
      <SHARED_SVGS.InfoIconComponent color="#000000" />
    </Tooltip>
  );
};
