import React from 'react';
import {
  Modal,
  SHARED_SVGS,
  globalStyles,
  colors,
  SHARED_PNGS,
} from '@zonofi/shared';
import _ from 'lodash';

interface WabaSetupNudgeModalProps {
  open: boolean;
  onClose: () => void;
  primaryButton?: {
    onPress?: () => void;
  };
  secondaryButton?: {
    onPress: () => void;
  };
}

export const WabaSetupNudgeModal: React.FC<WabaSetupNudgeModalProps> = ({
  open,
  onClose,
  primaryButton,
  secondaryButton,
}) => {
  const gradientColor = `linear-gradient(90deg, #32A7E8, #8C3CFF)`;

  return (
    <Modal
      open={open}
      onClickClose={onClose}
      customModalCloseButtonStyle={{ display: 'none' }}
      customModalStyle={{
        width: '30%',
        // padding: '4%',
        paddingHorizontal: 100,
        paddingVertical: 60,
        minWidth: 688,
      }}
      modalContent={
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColAlCenterJcCenter,
          }}
        >
          <img
            src={SHARED_PNGS.WabaSetupNudgeIcon}
            style={{
              marginBottom: 50,
            }}
            alt=""
          />

          <div
            style={{
              fontSize: 20,
              margin: 12,
            }}
            className="primary-font-semibold"
          >
            WhatsApp Business Account Not Set Up
          </div>
          <div
            style={{
              fontSize: 14,
              color: colors.gray.primary,
              paddingTop: 12,
            }}
            className="primary-font-regular"
          >
            To publish your campaign, you’ll need to set up your WhatsApp
            Business Account (WABA). Please complete the setup to continue.
          </div>
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
              ...globalStyles.flex1,
              cursor: 'pointer',
              marginTop: 32,
              width: '100%',
              maxWidth: '352px',
            }}
          >
            <div
              style={{
                width: '100%',
                padding: '12px 16px',
                ...globalStyles.borderRd4,
                background: gradientColor,
                boxSizing: 'border-box',
              }}
              onClick={primaryButton.onPress}
            >
              <div
                style={{
                  fontSize: 14,
                  color: '#fff',
                }}
                className="primary-font-semibold"
              >
                Set up WhatsApp Business Account (WABA)
              </div>
            </div>

            <div
              style={{
                width: '100%',
                padding: '12px 16px',
                ...globalStyles.borderRd4,
                cursor: 'pointer',
                ...globalStyles.mT16,
                border: '1px solid #32A7E8',
                backgroundColor: 'transparent',
                boxSizing: 'border-box',
              }}
              onClick={secondaryButton?.onPress}
            >
              <div
                style={{
                  fontSize: 14,
                  color: '#32A7E8',
                }}
                className="primary-font-semibold"
              >
                See How the Campaign Works
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
};

export default WabaSetupNudgeModal;
