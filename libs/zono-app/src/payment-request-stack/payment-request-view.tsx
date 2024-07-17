import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { AnimatedTextInput, GradientButton } from '../common';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetSignedUrlListQuery,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

const commonTextInputProps = {
  keyboardType: InputKeyboardType.EMAIL,
  labelText: globalStyles.ttHovesMedium14.fontFamily,
  bordercolor: colors['lightTheme'].textSecondary,
  labeltextColor: colors['lightTheme'].textSecondary,
};

const PaymentDetailSection = ({ title, subtitle }) => (
  <View>
    <Text
      style={[
        globalStyles.ttHovesDemiBold10,
        globalStyles.letterSpaceOneAndtwoTenth,
        {
          color: colors['lightTheme'].secondaryBlack,
        },
      ]}
    >
      {title}
    </Text>
    <Text
      style={[
        globalStyles.ttHovesRegular12,
        globalStyles.pV12,
        {
          color: colors['lightTheme'].darkGrey,
        },
      ]}
    >
      {subtitle}
    </Text>
  </View>
);

export const PaymentRequestView: React.FC = () => {
  const invoiceAmountRef = React.useRef<AnimatedTextInputRef>(null);
  const noteRef = React.useRef<AnimatedTextInputRef>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchPaymentQRList, fetchPaymentQRListResponse] =
    useLazyGetSignedUrlListQuery();
  const [paginationIndex, setPaginationIndex] = useState(1);
  const [QRcodeData, setQRcodeData] = useState([]);

  useEffect(() => {
    fetchPaymentQRListApi();
  }, []);

  useEffect(() => {
    if (
      !fetchPaymentQRListResponse.isFetching &&
      fetchPaymentQRListResponse.isSuccess
    ) {
      const dataWithSelected = fetchPaymentQRListResponse.data.map(
        (item, index) => ({
          ...item,
          selected: index === 0,
        })
      );
      setQRcodeData(dataWithSelected);
    }
  }, [
    fetchPaymentQRListResponse.isSuccess,
    fetchPaymentQRListResponse.isFetching,
  ]);

  const fetchPaymentQRListApi = () => {
    fetchPaymentQRList({
      id: 'payment',
      destination: 'workspaces',
      path: `workspaces/${workspaceId}`,
    });
  };

  const handleSelect = (index) => {
    const updatedQRcodeData = QRcodeData.map((item, idx) => ({
      ...item,
      selected: idx === index,
    }));
    setQRcodeData(updatedQRcodeData);
  };

  const RenderItem = ({ QRcode, index }) => {
    return (
      <View
        style={[
          globalStyles.flex1,
          globalStyles.mL16,
          globalStyles.borderWidth1,
          globalStyles.borderRd16,
          {
            borderColor: QRcode.selected
              ? colors['lightTheme'].brandiesBlue
              : colors['lightTheme'].cloudedPearl,
          },
        ]}
        key={index}
      >
        <TouchableOpacity
          key={index}
          activeOpacity={0.8}
          onPress={() => handleSelect(index)}
        >
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.flexRowAlCenter,
              globalStyles.width100,
              {
                justifyContent: index === 0 ? 'space-between' : 'flex-end',
                zIndex: 999,
                padding: index === 0 ? 16 : 18,
              },
            ]}
          >
            {index === 0 && (
              <View
                style={[
                  globalStyles.pH6,
                  globalStyles.pV4,
                  globalStyles.borderRd4,
                  globalStyles.borderWidth1,
                  {
                    backgroundColor: colors['lightTheme'].cloudedPearl,
                    borderColor: '#DCDFE4',
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    {
                      color: colors['lightTheme'].secondaryBlack,
                    },
                  ]}
                >
                  {'Default'}
                </Text>
              </View>
            )}

            <Icon
              type={'material-community'}
              name={
                QRcode.selected
                  ? 'checkbox-marked-circle'
                  : 'checkbox-blank-circle-outline'
              }
              size={20}
              color={colors['lightTheme'].brandiesBlue}
            />
          </View>
          <Image
            key={index}
            style={[
              globalStyles.borderRdTop16,
              {
                width: ACTUAL_WIDTH * 0.7,
                height: ACTUAL_HEIGHT * 0.4,
                resizeMode: 'contain',
              },
            ]}
            source={{ uri: QRcode.file }}
          />
        </TouchableOpacity>
        <Divider style={[globalStyles.divider]} />
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.p16,
            globalStyles.borderRdBottom16,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <TouchableOpacity style={[globalStyles.flexRowAlCenter]}>
            <Icon
              type={'entypo'}
              name={'share'}
              size={16}
              color={colors['lightTheme'].brandiesBlue}
            />
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.mL6,
                {
                  color: colors['lightTheme'].brandiesBlue,
                },
              ]}
            >
              {'Share'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                {
                  color: colors['lightTheme'].brandiesBlue,
                },
              ]}
            >
              {'Manage'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={[globalStyles.flex1]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[globalStyles.pV16]}
      >
        <View style={[globalStyles.pH16]}>
          <PaymentDetailSection
            title={Strings.PAYMENT_DETAILS}
            subtitle={Strings.PAYMENT_DETAILS_SUB_TEXT}
          />

          <View
            style={[
              globalStyles.p16,
              globalStyles.borderRd12,
              globalStyles.mB28,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <AnimatedTextInput
              ref={invoiceAmountRef}
              value={''}
              label={` ${Strings.INVOICE_PAYMENT_AMOUNT} `}
              onChangeText={(text) => {}}
              onValidate={(valid) => {}}
              maxLength={16}
              containerStyle={[
                globalStyles.width100,
                globalStyles.mB30,
                globalStyles.alignSelfCenter,
                globalStyles.height50,
              ]}
              textInputheight={50}
              {...commonTextInputProps}
            />

            <AnimatedTextInput
              ref={noteRef}
              value={''}
              label={` ${Strings.NOTE} `}
              onChangeText={(text) => {}}
              onValidate={(valid) => {}}
              containerStyle={[
                globalStyles.width100,
                globalStyles.mB4,
                globalStyles.alignSelfCenter,
                globalStyles.height140,
              ]}
              textInputheight={140}
              multiline={true}
              {...commonTextInputProps}
            />
          </View>

          <PaymentDetailSection
            title={Strings.PAYMENT_REQUEST_ON}
            subtitle={Strings.PAYMENT_REQUEST_ON_SUB_TEXT}
          />
        </View>
        <FlatList
          data={QRcodeData}
          renderItem={({ item: QRcode, index }) => (
            <RenderItem QRcode={QRcode} index={index} />
          )}
          horizontal
          contentContainerStyle={{ paddingEnd: 16 }}
          showsHorizontalScrollIndicator={false}
        />

        <TouchableOpacity style={[globalStyles.flexRowAlCenterJcCenter]}>
          <Icon
            type={'entypo'}
            name={'plus'}
            size={14}
            color={colors['lightTheme'].brandiesBlue}
          />
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.mV20,
              globalStyles.mL4,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {'Add New QR'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
      <View style={[globalStyles.pH18, globalStyles.pV7]}>
        <GradientButton
          onPress={() => {}}
          text={'Send Payment Request'}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
        />
      </View>
    </View>
  );
};
