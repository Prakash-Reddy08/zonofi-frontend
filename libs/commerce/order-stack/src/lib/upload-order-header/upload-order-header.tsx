import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  dispatch,
  getSelectedCustomer,
  updateSelectedCustomer,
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
  const selectedCustomer = useAppSelector(getSelectedCustomer);
  const textStyle = {
    fontSize: 18,
    color: theme.text.primary,
  };

  const renderProgressSteps = () => {
    let uploadOrderTextStyle;
    let productsMappingTextStyle;
    let selectCustomerTextStyle;

    if (redirectToMapping) {
      uploadOrderTextStyle = [
        styles.completedStepTextColor,
        {
          fontSize: textStyle.fontSize,
          fontFamily: theme.fontConfig.medium.fontFamily,
        },
      ];
      productsMappingTextStyle = [
        textStyle,
        { fontFamily: theme.fontConfig.medium.fontFamily },
      ];
    } else {
      uploadOrderTextStyle = [
        textStyle,
        { fontFamily: theme.fontConfig.medium.fontFamily },
      ];
      productsMappingTextStyle = [
        styles.nextStep,
        {
          fontSize: textStyle.fontSize,
          fontFamily: theme.fontConfig.medium.fontFamily,
        },
      ];
    }
    if (selectedCustomer !== '') {
      selectCustomerTextStyle = [
        styles.completedStepTextColor,
        {
          fontSize: textStyle.fontSize,
          fontFamily: theme.fontConfig.medium.fontFamily,
        },
      ];
    }
    return (
      <>
        {selectedCustomer !== '' ? (
          <>
            <Icon
              type="antdesign"
              name="checkcircle"
              size={20}
              style={styles.uploadOrderIcon}
            />
            <Text style={selectCustomerTextStyle}>Select Customer</Text>
            <View style={[styles.headerProgressLine]}></View>
          </>
        ) : null}
        {redirectToMapping ? (
          <Icon
            type="antdesign"
            name="checkcircle"
            size={20}
            style={styles.uploadOrderIcon}
          />
        ) : null}
        <Text style={uploadOrderTextStyle}>Upload Order</Text>
        <View style={[styles.headerProgressLine]}></View>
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
            fontFamily: theme.fontConfig.light.fontFamily,
          }}
        >
          {goBackText}
        </Text>
      </Pressable>
      <View style={styles.headerProgress}>{renderProgressSteps()}</View>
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
    width: '15%',
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },
  headerProgress: {
    flexDirection: 'row',
    width: '70%',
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
});

export default UploadOrderHeader;
