import React from 'react';
import { useTranslation } from 'react-i18next';
import { tooltipClasses } from '@mui/material';
import { Tooltip } from '../tool-tip/tool-tip';
import { SHARED_SVGS } from '../assets';
import { I18nNamespace } from '@zonofi/i18n';

interface InfoTooltipProps {
  path: string[];
  title: string;
  namespace: I18nNamespace;
}

export const InfoTooltip: React.FC<InfoTooltipProps> = ({
  path,
  title,
  namespace,
}) => {
  const { t } = useTranslation(namespace);
  const translationKey = [...path, 'tooltips', title].join('.');

  const value = t(translationKey, title);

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
      title={
        <span>
          <SHARED_SVGS.InfoIconComponent
            color="#000000"
            height={12}
            width={12}
          />
          {value}
        </span>
      }
    >
      <SHARED_SVGS.InfoIconComponent color="#000000" />
    </Tooltip>
  );
};
