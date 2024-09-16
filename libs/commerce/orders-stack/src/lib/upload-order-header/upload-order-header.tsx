import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';

export interface UploadOrderHeaderProps {
  goBack: () => void;
  goBackText: string;
  redirectToMapping: boolean;
}

export const UploadOrderHeader: React.FC<UploadOrderHeaderProps> = ({
  goBack,
  goBackText,
  redirectToMapping,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const isCfa = useAppSelector(getPrincipalWorkspaceDetails).isCfa;
  const textStyle = {
    fontSize: 18,
    color: theme.text.primary,
  };

  const standardTextStyle = { ...textStyle, ...theme.fontConfig.medium };

  const stepCompletedTextStyle = {
    ...styles.completedStepTextColor,
    fontSize: textStyle.fontSize,
    ...theme.fontConfig.medium,
  };

  const nextStepTextStyle = {
    ...styles.nextStep,
    fontSize: textStyle.fontSize,
    ...theme.fontConfig.medium,
  };

  const renderProgressSteps = () => {
    let uploadOrderTextStyle = standardTextStyle;
    let productsMappingTextStyle = standardTextStyle;
    let selectCustomerTextStyle = standardTextStyle;

    if (isCfa) {
      if (selectedCustomer?.id === '') {
        selectCustomerTextStyle = standardTextStyle;
        uploadOrderTextStyle = nextStepTextStyle;
        productsMappingTextStyle = nextStepTextStyle;
      } else if (selectedCustomer?.id !== '') {
        if (!redirectToMapping) {
          selectCustomerTextStyle = stepCompletedTextStyle;
          uploadOrderTextStyle = standardTextStyle;
          productsMappingTextStyle = nextStepTextStyle;
        } else {
          selectCustomerTextStyle = stepCompletedTextStyle;
          uploadOrderTextStyle = stepCompletedTextStyle;
          productsMappingTextStyle = standardTextStyle;
        }
      }
    } else {
      if (!redirectToMapping) {
        uploadOrderTextStyle = standardTextStyle;
        productsMappingTextStyle = nextStepTextStyle;
      } else {
        uploadOrderTextStyle = stepCompletedTextStyle;
        productsMappingTextStyle = standardTextStyle;
      }
    }

    return (
      <>
        {isCfa && (
          <>
            {selectedCustomer?.id !== '' ? (
              <Icon
                type="antdesign"
                name="checkcircle"
                size={20}
                style={styles.uploadOrderIcon}
              />
            ) : (
              <div
                style={{
                  ...styles.stepCircle,
                  display: 'flex',
                  backgroundColor: uploadOrderTextStyle.color,
                }}
              >
                <span
                  style={{
                    color: theme.primary,
                    fontSize: 14,
                    ...theme.fontConfig.regular,
                  }}
                >
                  1
                </span>
              </div>
            )}
            <span style={selectCustomerTextStyle}>Select Customer</span>
            <div
              style={{ ...styles.headerProgressLine, margin: '0px 12px' }}
            ></div>
          </>
        )}
        {redirectToMapping ? (
          <Icon
            type="antdesign"
            name="checkcircle"
            size={20}
            style={styles.uploadOrderIcon}
          />
        ) : (
          <div
            style={{
              ...styles.stepCircle,
              display: 'flex',
              backgroundColor: uploadOrderTextStyle.color,
            }}
          >
            <span
              style={{
                color: theme.primary,
                fontSize: 14,
                ...theme.fontConfig.regular,
              }}
            >
              {isCfa ? 2 : 1}
            </span>
          </div>
        )}
        <span style={uploadOrderTextStyle}>Upload Order</span>
        <span
          style={{ ...styles.headerProgressLine, margin: '0px 12px' }}
        ></span>
        <div
          style={{
            ...styles.stepCircle,
            display: 'flex',
            backgroundColor: productsMappingTextStyle.color,
          }}
        >
          <span
            style={{
              color: theme.primary,
              fontSize: 14,
              ...theme.fontConfig.regular,
            }}
          >
            {isCfa ? 3 : 2}
          </span>
        </div>
        <span style={productsMappingTextStyle}>Products Mapping</span>
      </>
    );
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 16px',
        borderRadius: '6px',
        backgroundColor: theme.dropDown.background,
      }}
    >
      <div
        onClick={goBack}
        style={{ ...styles.headerNavigation, display: 'flex' }}
      >
        <Icon
          type="ionicon"
          name="chevron-back"
          color={textStyle.color}
          size={22}
          style={{ marginTop: 2, marginRight: 16 }}
        />
        <span
          style={{
            color: textStyle.color,
            fontSize: textStyle.fontSize,
            fontFamily: theme.fontConfig.light.fontFamily,
          }}
        >
          {isCfa && selectedCustomer?.id !== ''
            ? selectedCustomer?.name
            : goBackText}
        </span>
      </div>
      <div style={{ ...styles.headerProgress, display: 'flex' }}>
        {renderProgressSteps()}
      </div>
    </div>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  headerNavigation: {
    width: '20%',
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },
  headerProgress: {
    flexDirection: 'row',
    width: '60%',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 22,
  },
  headerProgressLine: {
    width: '5%',
    border: '1px solid #9295A5',
    marginHorizontal: '1%',
  },
  nextStep: {
    color: '#9295A5',
  },
  uploadIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1%',
  },
  uploadOrderIcon: {
    color: '#6BBE4D',
    marginRight: '5px',
  },
  completedStepTextColor: {
    color: '#6BBE4D',
  },
  stepCircle: {
    height: 24,
    width: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
});

export default UploadOrderHeader;
