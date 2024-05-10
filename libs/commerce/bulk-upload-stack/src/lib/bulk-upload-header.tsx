import React, { useContext } from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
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
  showDownload?: boolean;
  handleDownload?: () => void;
}

export const BulkUploadHeader: React.FC<UploadOrderHeaderProps> = ({
  goBack,
  goBackText,
  redirectToMapping,
  showDownload,
  handleDownload,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const isCfa = useAppSelector(getPrincipalWorkspaceDetails).isCfa;
  const textStyle = {
    fontSize: 16,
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
              <View
                style={[
                  styles.stepCircle,
                  {
                    backgroundColor: uploadOrderTextStyle.color,
                  },
                ]}
              >
                <Text
                  style={{
                    color: theme.primary,
                    fontSize: 14,
                    ...theme.fontConfig.regular,
                  }}
                >
                  1
                </Text>
              </View>
            )}
            <Text style={selectCustomerTextStyle}>Select Customer</Text>
            <View style={styles.headerProgressLine}></View>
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
          <View
            style={[
              styles.stepCircle,
              {
                backgroundColor: uploadOrderTextStyle.color,
              },
            ]}
          >
            <Text
              style={{
                color: theme.primary,
                fontSize: 14,
                ...theme.fontConfig.regular,
              }}
            >
              {isCfa ? 2 : 1}
            </Text>
          </View>
        )}
        <Text style={uploadOrderTextStyle}>Upload Customers</Text>
        <View style={styles.headerProgressLine}></View>
        <View
          style={[
            styles.stepCircle,
            {
              backgroundColor: productsMappingTextStyle.color,
            },
          ]}
        >
          <Text
            style={{
              color: theme.primary,
              fontSize: 14,
              ...theme.fontConfig.regular,
            }}
          >
            {isCfa ? 3 : 2}
          </Text>
        </View>
        <Text style={productsMappingTextStyle}>Products Mapping</Text>
      </>
    );
  };

  return (
    <View
      style={[
        styles.headerContainer,
        {
          backgroundColor: theme.dropDown.background,
          justifyContent: 'space-between',
        },
      ]}
    >
      <Pressable onPress={goBack} style={styles.headerNavigation}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={textStyle.color}
          size={28}
          style={styles.backIconStyle}
        />
        <Text
          style={{
            color: textStyle.color,
            fontSize: textStyle.fontSize,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          {isCfa && selectedCustomer?.id !== ''
            ? selectedCustomer?.name
            : goBackText}
        </Text>
      </Pressable>
      {/* <View style={styles.headerProgress}>{renderProgressSteps()}</View> */}
      {showDownload ? (
        <TouchableOpacity
          style={[
            {
              backgroundColor: 'white',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-around',
            },
          ]}
          onPress={handleDownload}
        >
          <Icon
            type={'antdesign'}
            name={'download'}
            size={18}
            style={{
              marginTop: 2,
              marginLeft: 3,
              fontWeight: 'bold',
              color: '#33A7E8',
            }}
          />
          <Text
            style={[
              {
                fontSize: 16,
                marginLeft: 4,
                color: '#33A7E8',
                ...theme.fontConfig.regular,
              },
            ]}
          >
            Download
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    margin: 10,
    paddingHorizontal: '1%',
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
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
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: ' #9295A5',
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
    marginRight: 5,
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
