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
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../constants';
import { AnimatedTextInput, GradientButton } from '../common';
import {
  AnimatedTextInputRef,
  ErrorVariants,
  InputKeyboardType,
} from '../types';
import {
  Invoice,
  dispatch,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useLazyGetSignedUrlListQuery,
  usePublishToBotMutation,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { PaymentDetailSection } from './payment-detail-section';
import { isEmpty } from 'lodash';
import { onlyDigits, useFetchChannelDetails, valueRequired } from '../helpers';

export const commonTextInputProps = {
  keyboardType: InputKeyboardType.EMAIL,
  labelText: globalStyles.ttHovesMedium14.fontFamily,
  bordercolor: colors['lightTheme'].textSecondary,
  labeltextColor: colors['lightTheme'].textSecondary,
};

interface PaymentRequestViewProps {
  navigation: any;
  onAddNewQRPress?: () => void;
  allItems?: Invoice[];
  channel?: any;
}
export const PaymentRequestView: React.FC<PaymentRequestViewProps> = ({
  navigation,
  onAddNewQRPress,
  allItems,
  channel,
}) => {
  const invoiceAmountRef = React.useRef<AnimatedTextInputRef>(null);
  const noteRef = React.useRef<AnimatedTextInputRef>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchPaymentQRList, fetchPaymentQRListResponse] =
    useLazyGetSignedUrlListQuery();
  const [paginationIndex, setPaginationIndex] = useState(0);
  const [QRcodeData, setQRcodeData] = useState([]);
  const [invoiceErrorMessage, setInvoiceErrorMessage] =
    React.useState('');
  const validationRules = [valueRequired, onlyDigits];

  const [invoiceState, setInvoiceState] = useState<string>('');
  const [noteState, setNoteState] = useState<string>('');
  const [loader, setLoader] = useState(false);
  const [postBotMessage, postBotMessageAPIResponse] = usePublishToBotMutation();
  const { fetchChannelDetails } = useFetchChannelDetails();

  useEffect(() => {
    if (!isEmpty(allItems)) {
      const totalInvoiceAmount = allItems.reduce((total, item) => {
        return total + item.invoiceAmount;
      }, 0);
      setInvoiceState(totalInvoiceAmount.toString());
    }
  }, [allItems]);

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

  const handleSelect = (index: number) => {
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
          activeOpacity={0.7}
          onPress={() => handleSelect(index)}
        >
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.flexRowAlCenter,
              globalStyles.width100,
              index === 0 ? globalStyles.p16 : globalStyles.p18,
              index === 0
                ? globalStyles.justifyContentSpcbtwn
                : globalStyles.justifyContentFlexEnd,
              {
                zIndex: 999,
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
                    borderColor: colors['lightTheme'].grayishblue,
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
                  {Strings.DEFAULT}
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
          <TouchableOpacity
            activeOpacity={0.7}
            style={[globalStyles.flexRowAlCenter]}
          >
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
              {Strings.SHARE}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7}>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                {
                  color: colors['lightTheme'].brandiesBlue,
                },
              ]}
            >
              {Strings.MANAGE}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const Pagination = ({ currentIndex, total }) => {
    return (
      <View style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.mV16]}>
        {Array.from({ length: total }).map((_, index) => (
          <View
            key={index}
            style={[
              globalStyles.borderRd4,
              globalStyles.mH2,
              {
                width: currentIndex === index ? 18 : 8,
                height: 8,
                backgroundColor:
                  currentIndex === index
                    ? colors['lightTheme'].brandiesBlue
                    : colors['lightTheme'].lightSlateGray,
              },
            ]}
          />
        ))}
      </View>
    );
  };

  const AddNewQRComponent = () => {
    return (
      <View style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.mB18]}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={[globalStyles.flexRowAlCenterJcCenter, globalStyles.p4]}
          onPress={onAddNewQRPress}
        >
          <Icon
            type={'entypo'}
            name={'plus'}
            size={16}
            color={colors['lightTheme'].brandiesBlue}
          />
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              globalStyles.mL4,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {Strings.ADD_NEW_QR}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const onSendPaymentRequest = () => {
    setLoader(true);
    const formData = new FormData();
    const qrCode = QRcodeData.filter((item) => item.selected);

    formData.append(
      'activity',
      JSON.stringify({
        type: 'PaymentRequest',
        intent: 'PaymentRequest',
        conversation: { id: channel?.customerId },
        channelId: channel?.id,
        inviteId: channel?.customerId,
        workspaceId: workspaceId,
        text: 'Payment Request',
        sendPaymentRequest: {
          amount: Number(invoiceState),
          inviteId: channel?.customerId,
        },
        fileUrl: qrCode[0].file,
        amount: Number(invoiceState),
        note: noteState,
      })
    );
    postBotMessage({
      body: {
        formData,
        sellerWorkspaceId: workspaceId || channel.sellerWorkspaceId,
      },
    });
  };

  useEffect(() => {
    if (postBotMessageAPIResponse.isSuccess) {
      fetchChannelDetailsApi();
    }
  }, [postBotMessageAPIResponse]);

  const fetchChannelDetailsApi = () => {
    fetchChannelDetails(
      channel.id,
      workspaceId,
      channel.sellerWorkspaceId,
      () => {
        dispatch(
          showToast({
            canDisplay: true,
            message: 'Payment Request sent',
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
        navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
        setLoader(false);
      },
      () => {
        setLoader(false);
        dispatch(
          showToast({
            canDisplay: true,
            message: 'Something went wrong',
            responseStatus: 'Warning',
            type: ErrorVariants.WARNING,
          })
        );
      }
    );
  };

  return (
    <View style={[globalStyles.flex1]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[globalStyles.pT16, globalStyles.pB80]}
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
              value={invoiceState}
              label={` ${Strings.INVOICE_PAYMENT_AMOUNT} `}
              onChangeText={(text) => {
                setInvoiceState(text);
                text && setInvoiceErrorMessage('');
              }}
              prefix="₹"
              maxLength={16}
              containerStyle={[
                globalStyles.width100,
                globalStyles.mB30,
                globalStyles.alignSelfCenter,
                globalStyles.height50,
              ]}
              textInputheight={50}
              validationRules={validationRules}
              {...commonTextInputProps}
            />
            {invoiceErrorMessage && (
              <View style={[globalStyles.pH20]}>
                <Text
                  style={[
                    { color: colors['lightTheme'].danger },
                    globalStyles.ttHovesMedium14,
                  ]}
                >
                  {invoiceErrorMessage}
                </Text>
              </View>
            )}

            <AnimatedTextInput
              ref={noteRef}
              value={noteState}
              label={` ${Strings.NOTE} `}
              onChangeText={(text) => {
                setNoteState(text);
              }}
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
          keyExtractor={(item, index) => item.id || index.toString()}
          horizontal
          // pagingEnabled
          onMomentumScrollEnd={(event) => {
            const index = Math.floor(
              event.nativeEvent.contentOffset.x / ACTUAL_WIDTH
            );
            setPaginationIndex(index + 1);
          }}
          contentContainerStyle={[globalStyles.pR16]}
          showsHorizontalScrollIndicator={false}
        />
        <Pagination currentIndex={paginationIndex} total={QRcodeData.length} />
        {isEmpty(allItems) && <AddNewQRComponent />}
      </ScrollView>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft10,
          globalStyles.posRight10,
        ]}
      >
        <GradientButton
          onPress={onSendPaymentRequest}
          text={Strings.SEND_PAYMENT_REQUEST}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(invoiceState)}
          isLoading={loader}
        />
      </View>
    </View>
  );
};
