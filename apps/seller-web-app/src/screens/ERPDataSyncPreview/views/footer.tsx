import React, { useContext, useMemo } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { LinearProgress } from '@mui/material';

interface FooterProps {
  progressBar?: {
    totalValue: number;
    mappedValue: number;
  };
  firstButtonText?: string;
  onClickFirstButton?: () => void;
  secondButtonText?: string;
  onClickSecondButton?: () => void;
  secondButtonDisabled?: boolean;
  isBtnsDisabled?: boolean;
}

export const Footer: React.FC<FooterProps> = (props) => {
  const {
    progressBar,
    firstButtonText,
    secondButtonText,
    onClickFirstButton,
    onClickSecondButton,
    secondButtonDisabled,
    isBtnsDisabled,
  } = props;
  const { totalValue, mappedValue } = progressBar || {};
  const { theme } = useContext(ThemeContext);

  const percentage = useMemo(() => {
    return Math.round((mappedValue / totalValue) * 100);
  }, [mappedValue, totalValue]);

  return (
    <div className="erp-sync-preview-footer">
      {progressBar ? (
        <div
          style={{
            width: '290px',
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#414854',
              whiteSpace: 'nowrap',
            }}
          >
            {`${mappedValue}/${totalValue} Mapped •`}
          </span>
          <LinearProgress
            variant="determinate"
            value={percentage}
            sx={{
              height: '12px',
              borderRadius: '30px',
              width: '100%',
              [`&.MuiLinearProgress-colorPrimary`]: {
                backgroundColor: '#F1F2F4',
              },
              [`& .MuiLinearProgress-bar1Determinate`]: {
                borderRadius: 5,
                backgroundColor: '#32A7E8',
              },
            }}
          />
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '14px',
              color: '#9295A5',
            }}
          >
            {percentage}%
          </span>
        </div>
      ) : (
        <div />
      )}
      <div
        className="erp-sync-preview-footer-btns"
        style={theme.fontConfig.semiBold}
      >
        {firstButtonText && (
          <div
            className="erp-footer-btn-secondary"
            onClick={() => !isBtnsDisabled && onClickFirstButton()}
          >
            {firstButtonText}
          </div>
        )}
        {secondButtonText && (
          <div
            className={`erp-footer-btn-primary ${
              secondButtonDisabled && 'erp-footer-btn-primary-disabled'
            }`}
            onClick={() => !isBtnsDisabled && onClickSecondButton()}
          >
            {secondButtonText}
          </div>
        )}
      </div>
    </div>
  );
};

export default Footer;
