import React, { FC, useCallback, useMemo, useRef, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import {
  SVGS,
  Text,
  colors,
  Divider,
  Strings,
  TopHeader,
  ACTUAL_WIDTH,
  globalStyles,
  AnimatedPicker,
  GradientButton,
  formatTo12Hour,
  PaymentModeType,
  CollectMediaItem,
  MoreOptionTootlip,
  AnimatedTextInput,
  InputKeyboardType,
  AnimatedDatePicker,
  AnimatedTimePicker,
  CollectPaymentModal,
  MoreOptionToolTipItem,
  SellerActionStackNavProps,
} from '@zonofi/zono-app';
import {
  store,
  ChannelDetails,
  getCurrentChannel,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

interface MediaState {
  files: CollectMediaItem[];
  error: string;
}

const initialPaymentModeData = [
  { key: 0, label: 'Cash', value: PaymentModeType.CASH },
  { key: 1, label: 'Cheque', value: PaymentModeType.CHQ },
  { key: 2, label: 'UPI', value: PaymentModeType.UPI },
  { key: 3, label: 'Demand Draft', value: PaymentModeType.DD },
  { key: 4, label: 'Bank Transfer', value: PaymentModeType.BNTR },
  { key: 5, label: 'Net Banking', value: PaymentModeType.NET_BANKING },
  { key: 6, label: 'Credit Card', value: PaymentModeType.CREDIT_CARD },
  { key: 7, label: 'Credit Note', value: PaymentModeType.CREDIT_NOTE },
  { key: 8, label: 'Wallet', value: PaymentModeType.WALLET },
  { key: 9, label: 'Online', value: PaymentModeType.ONLINE },
];

const defaultPaymentDetails = [
  {
    label: Strings.PAYMENT_MODE,
    value: '',
    type: 'dropdown',
  },
  {
    label: Strings.AMOUNT_PAID,
    value: '',
    prefix: Strings.RUPEE_SIGN,
    keyboardType: InputKeyboardType.NUMBER,
  },
  {
    label: Strings.PAYMENT_DATE,
    value: '',
    type: 'date',
  },
  {
    label: Strings.PAYMENT_TIME,
    value: '',
    type: 'time',
  },
  {
    label: Strings.NARRATION,
    value: '',
  },
];

export const CollectPaymentScreen: FC<
  SellerActionStackNavProps<'CollectPaymentScreen'>
> = ({ navigation, route }) => {
  const channel = getCurrentChannel(store.getState()) as ChannelDetails;
  const { channelName } = channel;

  const collectPaymentModalRef = useRef<BottomSheetModal>(null);
  const [moreOptionsOpen, setMoreOptionsOpen] = useState<boolean>(false);
  const [pickerState, setPickerState] = useState({
    datePicker: false,
    timePicker: false,
  });
  const [pickerValue, setPickerValue] = useState({
    dateValue: undefined as string | undefined,
    timeValue: '',
  });
  const [paymentModeType, setPaymentModeType] = useState<string>('');
  const [mediaState, setMediaState] = useState<MediaState>({
    files: [],
    error: '',
  });
  const [selectedMediaFile, setSelectedMediaFile] =
    useState<CollectMediaItem | null>(null);

  const moreOptionActionItems: MoreOptionToolTipItem[] = useMemo(
    () => [
      {
        text: 'Edit',
        onPress: () => {},
        icon: <SVGS.EditBlack />,
      },
    ],
    []
  );

  const onBackPress = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const onMenuOptionClick = useCallback(() => {
    setMoreOptionsOpen((prev) => !prev);
  }, []);

  const onDismissDateTime = useCallback(() => {
    setPickerState((prev) => ({
      ...prev,
      datePicker: false,
      timePicker: false,
    }));
  }, [setPickerState]);

  const onConfirmDateTime = useCallback(
    (params: any, type: string) => {
      onDismissDateTime();
      if (type === 'date') {
        setPickerValue((prev) => ({
          ...prev,
          dateValue: new Date(params.date).toISOString(),
        }));
      } else {
        const { hours, minutes } = params;
        const timeIn24Hour = `${hours}:${
          minutes < 10 ? `0${minutes}` : minutes
        }`;
        const paymentTimeFormatted = formatTo12Hour(timeIn24Hour);
        setPickerValue((prev) => ({
          ...prev,
          timeValue: paymentTimeFormatted,
        }));
      }
    },
    [onDismissDateTime, setPickerValue]
  );

  const handleUploadPic = useCallback(
    (files: CollectMediaItem[]) => {
      if (files.length > 0) {
        setMediaState((prevState) => {
          if (prevState.files.length + files.length > 7) {
            return {
              ...prevState,
              error: 'Only max 7 files allowed',
            };
          }
          return {
            files: [...prevState.files, ...files],
            error: '',
          };
        });
      }
      collectPaymentModalRef.current?.close();
    },
    [setMediaState]
  );

  const renderInputField = (item: any, index: number) => {
    switch (item.type) {
      case 'dropdown':
        return (
          <AnimatedPicker
            key={index}
            dataList={initialPaymentModeData}
            selectedValue={paymentModeType}
            onValueChange={setPaymentModeType}
            label={` ${item.label} `}
            containerStyle={[globalStyles.width100, globalStyles.mB24]}
            labeltextColor={colors['lightTheme'].dimGray}
            borderColor={colors['lightTheme'].dimGray}
            labelTextStyle={globalStyles.ttHovesMedium16.fontFamily}
            labelType="label"
            valueType="value"
          />
        );
      case 'date':
        return (
          <AnimatedDatePicker
            key={index}
            title={` ${item.label} `}
            dateValue={
              pickerValue.dateValue
                ? moment(pickerValue.dateValue).format('DD/MM/YYYY')
                : ''
            }
            date={
              pickerValue.dateValue
                ? new Date(pickerValue.dateValue)
                : new Date()
            }
            onDatePress={() => {
              setPickerState((prev) => ({
                ...prev,
                datePicker: true,
              }));
            }}
            containerStyle={[globalStyles.width100, globalStyles.mB24]}
            labeltextColor={colors['lightTheme'].dimGray}
            borderColor={colors['lightTheme'].dimGray}
            labelTextStyle={globalStyles.ttHovesMedium16.fontFamily}
            visible={pickerState.datePicker}
            onDismissSingle={onDismissDateTime}
            onConfirmSingle={(params) => onConfirmDateTime(params, 'date')}
          />
        );
      case 'time':
        return (
          <AnimatedTimePicker
            key={index}
            timeValue={pickerValue.timeValue}
            onPress={() => {
              setPickerState((prev) => ({
                ...prev,
                timePicker: true,
              }));
            }}
            title={` ${item.label} `}
            containerStyle={[globalStyles.width100, globalStyles.mB24]}
            labeltextColor={colors['lightTheme'].dimGray}
            borderColor={colors['lightTheme'].dimGray}
            labelTextStyle={globalStyles.ttHovesMedium16.fontFamily}
            visible={pickerState.timePicker}
            onDismissTime={onDismissDateTime}
            onConfirmTime={(params) => onConfirmDateTime(params, 'time')}
          />
        );
      default:
        return (
          <AnimatedTextInput
            key={index}
            value={''}
            label={` ${item?.label} `}
            prefix={item?.prefix || undefined}
            onChangeText={(text) => {}}
            textInputheight={50}
            containerStyle={[
              globalStyles.width100,
              globalStyles.height50,
              globalStyles.mB24,
            ]}
            bordercolor={colors['lightTheme'].dimGray}
            labeltextColor={colors['lightTheme'].dimGray}
            labelText={globalStyles.ttHovesMedium15.fontFamily}
            prefixTextStyle={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].textPrimary },
            ]}
            textFontStyle={globalStyles.ttHovesMedium16}
            keyboardType={item?.keyboardType || InputKeyboardType.EMAIL}
            autofocus={false}
          />
        );
    }
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.justifyContentSpcbtwn,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.COLLECT_PAYMENT}
        onCrossPress={onBackPress}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
        onMenuOptionClick={onMenuOptionClick}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />

      <ScrollView
        contentContainerStyle={[
          globalStyles.pT16,
          globalStyles.pH16,
          globalStyles.pB80,
        ]}
        showsVerticalScrollIndicator={false}
        style={[globalStyles.flex1]}
      >
        {/* upload receipt */}
        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {'UPLOAD PAYMENT RECEIPT'}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.mT4,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {'Upload your payment receipts. We accept JPG, PDF, PNG upto 5MB'}
          </Text>

          <View
            style={[
              globalStyles.mT24,
              globalStyles.borderRd12,
              globalStyles.p16,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                globalStyles.borderWidth1,
                globalStyles.borderRd4,
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.pV8,
                {
                  borderColor: colors['lightTheme'].ashGray,
                  borderStyle: 'dashed',
                },
              ]}
              onPress={() => collectPaymentModalRef.current?.present()}
            >
              <SVGS.UploadFile />
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  globalStyles.mL4,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {'Upload'}
              </Text>
            </TouchableOpacity>

            {mediaState.error && (
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  globalStyles.mT6,
                  { color: colors['lightTheme'].red70Opacity },
                ]}
              >
                {mediaState.error}
              </Text>
            )}
            {mediaState.files?.map((item, index) => (
              <View key={index}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[
                    selectedMediaFile?.id === item?.id
                      ? globalStyles.borderWidth2
                      : globalStyles.borderWidth1,
                    globalStyles.borderRd4,
                    globalStyles.flexRowAlCenterJcSpaceBetn,
                    globalStyles.pL8,
                    globalStyles.pR6,
                    globalStyles.pV6,
                    globalStyles.mT12,
                    {
                      borderColor:
                        selectedMediaFile?.id === item?.id
                          ? colors['lightTheme'].brandiesBlue
                          : colors['lightTheme'].mistGray,
                    },
                  ]}
                  onPress={() => setSelectedMediaFile(item)}
                >
                  <View style={[globalStyles.flexRowAlCenter]}>
                    <SVGS.ImageFrame />
                    <Text
                      style={[
                        globalStyles.ttHovesRegular12,
                        globalStyles.mL4,
                        {
                          color: colors['lightTheme'].jetBlack,
                          maxWidth: ACTUAL_WIDTH * 0.5,
                        },
                      ]}
                    >
                      {item?.path?.split('/').pop() || ''}
                    </Text>
                  </View>
                  <SVGS.MenuList />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Parsed data */}
        <View style={[globalStyles.mT24]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {'PAYMENT DETAILS'}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.mT4,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {'The information below is pre-populated from the uploaded image'}
          </Text>

          <View
            style={[
              globalStyles.mT16,
              globalStyles.pH16,
              globalStyles.pT10,
              globalStyles.borderRd12,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            {defaultPaymentDetails.map((item, index) => (
              <View key={index}>{renderInputField(item, index)}</View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={() => {}}
          text={Strings.UPLOAD_PAYMENT}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={true}
          isLoading={false}
        />
      </View>
      <CollectPaymentModal
        ref={collectPaymentModalRef}
        onClose={() => collectPaymentModalRef.current?.close()}
        onUploadPic={handleUploadPic}
      />
      <MoreOptionTootlip
        showToolTip={moreOptionsOpen}
        onClose={() => {
          setMoreOptionsOpen(false);
        }}
        tooltipItems={moreOptionActionItems}
        top={50}
      />
    </View>
  );
};
