import React, { ReactElement } from 'react';
import { Tooltip, Button, TooltipProps } from '@mui/material';
import './tooltip.scss';
import { JTBD_SVGS } from '@zonofi/simulator-lib/assets';

export interface ZoTooltipProps
  extends Omit<TooltipProps, 'title' | 'children'> {
  title: string | React.ReactNode;

  arrowDirection?: 'top' | 'bottom' | 'left' | 'right';

  theme?: 'dark' | 'light';

  buttonText?: string;

  buttonStyle?: React.CSSProperties;

  tooltipStyle?: React.CSSProperties;

  children?: ReactElement;
  hideIcon?: boolean;
}

export const ZoTooltip: React.FC<ZoTooltipProps> = ({
  title,
  arrowDirection = 'top',
  theme = 'dark',
  buttonText,
  buttonStyle,
  tooltipStyle,
  children,
  hideIcon,
  ...tooltipProps
}) => {
  const iconSrc = theme === 'dark' ? JTBD_SVGS.InfoNew : JTBD_SVGS.Info;
  return (
    <div className="zoTooltip tertiary-font-regular">
      <Tooltip
        className={`tertiary-font-regular zo-tooltip__${theme}`}
        title={
          <div className={`zo-tooltip__content zo-tooltip__content--${theme}`}>
            {!hideIcon && (
              <span className="infoicon">
                <img src={iconSrc} alt="Info Icon" />
              </span>
            )}
            <span className="tertiary-font-regular">{title}</span>
          </div>
        }
        arrow
        placement={arrowDirection}
        classes={{
          tooltip: `zo-tooltip__tooltip zo-tooltip__tooltip--${theme}`,
          arrow: `zo-tooltip__arrow zo-tooltip__arrow--${theme}`,
        }}
        PopperProps={{
          style: tooltipStyle,
        }}
        {...tooltipProps}
      >
        {children || (
          <Button
            style={buttonStyle}
            className="zo-tooltip__button"
            variant="contained"
          >
            {buttonText}
          </Button>
        )}
      </Tooltip>
    </div>
  );
};
