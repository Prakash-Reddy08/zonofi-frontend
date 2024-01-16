import { Z_SVGS } from '@zonofi/seller-design-system';
import { Modal, ThemeContext, colors, globalStyles } from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';

/* eslint-disable-next-line */
export interface WarningModalProps {
  open: boolean;
  onClose: () => void;
  heading: string;
  content?: string | JSX.Element;
  cancelButton: {
    text: string;
    onPress: () => void;
  };
  primaryButton: {
    text: string;
    onPress: () => void;
    backgroundColor?: string;
  };
  primaryButtonColors?: string[];
}

export const WarningModal: React.FC<WarningModalProps> = ({
  open,
  onClose,
  heading,
  content = '',
  cancelButton,
  primaryButton,
  primaryButtonColors = ['#4481B4', '#22415A'],
}) => {
  const { theme } = React.useContext(ThemeContext);
  const gradientColor = `linear-gradient(90deg, ${primaryButtonColors[0]}, ${primaryButtonColors[1]})`;
  return (
    <Modal
      open={open}
      onClickClose={onClose}
      customModalCloseButtonStyle={{ display: 'none' }}
      customModalStyle={{
        width: '32%',
        paddingVertical: '5%',
        paddingHorizontal: '3%',
        borderRadius: 22,
      }}
      modalContent={
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColAlCenterJcCenter,
          }}
        >
          <img
            src={Z_SVGS.WarningSymbol}
            style={{
              height: 100,
              width: 100,
              marginBottom: 50,
            }}
            alt=""
          />
          <div
            style={{
              ...theme.fontConfig.bold,
              fontSize: 20,
              color: theme.text.primary,
            }}
          >
            {heading}
          </div>
          {_.isString(content) ? (
            <div
              style={{
                ...theme.fontConfig.regular,
                fontSize: 16,
                color: colors.gray.primary,
                paddingTop: 12,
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
              ...globalStyles.flexRowAlCenterJcSpaceBetn,
              ...globalStyles.flex1,
              ...globalStyles.width100,
              ...globalStyles.mT24,
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                width: '48%',
                border: `1px solid ${theme.secondary}`,
                ...globalStyles.pT12,
                ...globalStyles.pB12,
                ...globalStyles.borderRd6,
              }}
              onClick={cancelButton.onPress}
            >
              <div
                style={{
                  ...theme.fontConfig.bold,
                  fontSize: 16,
                  color: theme.secondary,
                }}
              >
                {cancelButton.text}
              </div>
            </div>
            <div
              style={{
                width: '48%',
                ...globalStyles.pT12,
                ...globalStyles.pB12,
                ...globalStyles.borderRd6,
                cursor: 'pointer',
                background: primaryButton.backgroundColor
                  ? primaryButton.backgroundColor
                  : gradientColor,
              }}
              onClick={primaryButton.onPress}
            >
              <div
                style={{
                  ...theme.fontConfig.bold,
                  fontSize: 16,
                  color: theme.primary,
                }}
              >
                {primaryButton.text}
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
};

export default WarningModal;
