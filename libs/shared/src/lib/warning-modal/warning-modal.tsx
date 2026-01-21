import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';
import { SHARED_SVGS } from '../assets';
import { Modal } from '../modal/modal';
import _ from 'lodash';
import React from 'react';
import { globalStyles } from '../styles/global-style';
import './warning-modal.scss';

/* eslint-disable-next-line */
export interface WarningModalProps {
  open: boolean;
  onClose: () => void;
  heading?: string;
  headingStyle?: React.CSSProperties;
  content?: string | JSX.Element;
  contentStyle?: React.CSSProperties;
  cancelButton: {
    text: string;
    onPress: () => void;
  };
  primaryButton?: {
    text: string;
    onPress?: () => void;
  };
  primaryButtonColors?: string[];
  warningIcon?: string;
  primaryButtonLoading?: boolean;
}

export const WarningModal: React.FC<WarningModalProps> = ({
  open,
  onClose,
  heading = '',
  headingStyle,
  content = '',
  warningIcon,
  contentStyle,
  cancelButton,
  primaryButton,
  primaryButtonColors,
  primaryButtonLoading,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const primaryButtonColours =
    primaryButtonColors ?? Object.values(theme.gradientButton);
  const gradientColor = `linear-gradient(90deg, ${primaryButtonColours[0]}, ${primaryButtonColours[1]})`;
  return (
    <Modal
      open={open}
      onClickClose={onClose}
      customModalCloseButtonStyle={{ display: 'none' }}
      customModalStyle={{
        width: '30%',
        padding: '2%',
      }}
      modalContent={
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColAlCenterJcCenter,
          }}
        >
          <img
            src={warningIcon ? warningIcon : SHARED_SVGS.WarningSymbol}
            style={{
              height: 100,
              width: 100,
              marginBottom: 30,
            }}
            alt=""
          />
          <div
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 20,
              color: theme.text.primary,
              ...headingStyle,
            }}
          >
            {heading}
          </div>
          {_.isString(content) ? (
            <div
              style={{
                ...theme.fontConfig.regular,
                fontSize: 14,
                color: colors.gray.primary,
                paddingTop: 12,
                ...contentStyle,
                fontWeight: 400,
              }}
            >
              {content}
            </div>
          ) : (
            content
          )}
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcCenter,
              ...globalStyles.flex1,
              ...globalStyles.width100,
              ...globalStyles.mT24,
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                width: primaryButton ? 'auto' : '100%',
                border: `1px solid ${theme.secondary}`,
                ...(primaryButton
                  ? { ...globalStyles.pL16, ...globalStyles.pR16 }
                  : {}),

                ...globalStyles.pT12,
                ...globalStyles.pB12,
                ...globalStyles.borderRd6,
                ...(primaryButton ? { ...globalStyles.mR16 } : {}),
              }}
              onClick={cancelButton.onPress}
            >
              <div
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: 16,
                  color: theme.secondary,
                }}
              >
                {cancelButton.text}
              </div>
            </div>
            {primaryButton && (
              <div
                style={{
                  ...globalStyles.pL16,
                  ...globalStyles.pR16,
                  ...globalStyles.pT12,
                  ...globalStyles.pB12,
                  ...globalStyles.borderRd6,
                  cursor: 'pointer',
                  background: '#DD360C',
                }}
                onClick={() => {
                  if (!primaryButtonLoading && primaryButton.onPress) {
                    primaryButton.onPress();
                  }
                }}
              >
                {primaryButtonLoading ? (
                  <div className="loader" />
                ) : (
                  <div
                    style={{
                      ...theme.fontConfig.semiBold,
                      fontSize: 16,
                      color: theme.primary,
                    }}
                  >
                    {primaryButton.text}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      }
    />
  );
};

export default WarningModal;
