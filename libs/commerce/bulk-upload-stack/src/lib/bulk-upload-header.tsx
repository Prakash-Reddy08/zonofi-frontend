import React, { useContext } from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
import {
  Pressable,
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
    color: '#6BBE4D',
    fontSize: textStyle.fontSize,
    ...theme.fontConfig.medium,
  };

  const nextStepTextStyle = {
    color: '#9295A5',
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
                style={{ color: '#6BBE4D', marginRight: 5 }}
              />
            ) : (
              <View
                style={{
                  height: 24,
                  width: 24,
                  borderRadius: 12,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 5,
                  backgroundColor: uploadOrderTextStyle.color,
                }}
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
            <View style={{ width: '5%', borderWidth: 1, borderStyle: 'solid', borderColor: ' #9295A5', marginHorizontal: '1%' }}></View>
          </>
        )}
        {redirectToMapping ? (
          <Icon
            type="antdesign"
            name="checkcircle"
            size={20}
            style={{ color: '#6BBE4D', marginRight: 5 }}
          />
        ) : (
          <View
            style={{
              height: 24,
              width: 24,
              borderRadius: 12,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 5,
              backgroundColor: uploadOrderTextStyle.color,
            }}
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
        <View style={{ width: '5%', borderWidth: 1, borderStyle: 'solid', borderColor: ' #9295A5', marginHorizontal: '1%' }}></View>
        <View
          style={{
            height: 24,
            width: 24,
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 5,
            backgroundColor: productsMappingTextStyle.color,
          }}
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
      style={{
        margin: 10,
        paddingHorizontal: '1%',
        paddingVertical: '1%',
        borderRadius: 6,
        flexDirection: 'row',
        backgroundColor: theme.dropDown.background,
        justifyContent: 'space-between',
      }}
    >
      <Pressable onPress={goBack} style={{ flexDirection: 'row', alignItems: 'center', fontSize: 22 }}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={textStyle.color}
          size={28}
          style={{ alignItems: 'center', justifyContent: 'center' }}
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
      {/* <View style={{ flexDirection: 'row', width: '60%', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{renderProgressSteps()}</View> */}
      {showDownload ? (
        <TouchableOpacity
          style={{
            backgroundColor: 'white',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
          }}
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
            style={{
              fontSize: 16,
              marginLeft: 4,
              color: '#33A7E8',
              ...theme.fontConfig.regular,
            }}
          >
            Download
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};
