import React, { Ref, useRef, useState, useCallback, useEffect } from 'react';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  AnimatedDatePicker,
  AnimatedPicker,
  AnimatedTextInput,
  AnimatedTimePicker,
  BottomSheetModalWrapper,
  Divider,
  GradientButton,
  Text,
} from '../../common';
import { colors, globalStyles } from '../../styles';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { AnimatedTextInputRef, InputKeyboardType } from '../../types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PaymentEditableData } from '@zonofi/seller-rtk-store';
import { isEmpty, isUndefined } from 'lodash';
import moment from 'moment';
import { formatTo12Hour } from '../../helpers';

interface EditPaymentDataModalProps {
  onLeftTextPress: () => void;
  paymentEditableData: PaymentEditableData[];
  onBackdropPress: () => void;
  paymentModeList: { id: number; name: string }[];
  onSave: (updatedData: PaymentEditableData[]) => void;
  selectedPaymentMode: string;
  onSelectedPaymentMode: (value: string) => void;
}

interface ErrorMessageProps {
  message: string;
}

export const EditPaymentDataModal = React.forwardRef(
  (props: EditPaymentDataModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      onLeftTextPress,
      paymentEditableData,
      paymentModeList,
      onBackdropPress,
      onSave,
      selectedPaymentMode,
      onSelectedPaymentMode,
    } = props;

    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const inputRef = useRef<AnimatedTextInputRef>();

    const snapPointsA = React.useMemo(() => ['78%'], []);
    const snapPointsB = React.useMemo(() => ['95%'], []);

    const [editedData, setEditedData] = useState<PaymentEditableData[]>([]);
    const [visibleDatePicker, setVisibleDatePicker] = useState(false);
    const [visibleTimePicker, setVisibleTimePicker] = useState(false);
    const [selectedDateItemIndex, setSelectedDateItemIndex] = useState<
      number | null
    >(null);
    const [time, setTime] = useState('');
    const [dates, setDates] = useState<Record<number, string>>({});
    const [errors, setErrors] = useState<Record<number, string | null>>({});

    useEffect(() => {
      if (isEmpty(paymentEditableData)) return;
      setEditedData(paymentEditableData);
      const initialDates = paymentEditableData.reduce<Record<number, string>>(
        (acc, item, index) => {
          if (item.label.includes(Strings.DATE)) {
            acc[index] = item.value;
          }

          if (item.label.includes('Time')) {
            setTime(item.value);
          }

          return acc;
        },
        {}
      );
      setDates(initialDates);
    }, [paymentEditableData]);

    const onDismissSingleDate = useCallback(() => {
      setVisibleDatePicker(false);
      setSelectedDateItemIndex(null);
    }, []);

    const onConfirmSingleDate = useCallback(
      (params: { date: string | number | Date }) => {
        if (selectedDateItemIndex !== null) {
          setDates((prevDates) => ({
            ...prevDates,
            [selectedDateItemIndex]: new Date(params.date).toISOString(),
          }));
        }
        setVisibleDatePicker(false);
        setSelectedDateItemIndex(null);
      },
      [selectedDateItemIndex]
    );

    const onDismissTime = React.useCallback(() => {
      setVisibleTimePicker(false);
    }, [setVisibleTimePicker]);

    const onConfirmTime = React.useCallback(
      ({ hours, minutes }: { hours: number; minutes: number }) => {
        const timeIn24Hour = `${hours}:${
          minutes < 10 ? `0${minutes}` : minutes
        }`;
        const paymentTimeFormatted = formatTo12Hour(timeIn24Hour);
        setTime(paymentTimeFormatted);
        setVisibleTimePicker(false);
      },
      [setVisibleTimePicker, editedData]
    );

    const handleSave = () => {
      const updatedData = editedData.map((item, index) => {
        if (item.label === Strings.PAYMENT_MODE) {
          return { ...item, value: selectedPaymentMode };
        }
        if (item.label.includes(Strings.DATE)) {
          return {
            ...item,
            value: dates[index] || item.value,
          };
        }
        if (item.label.includes('Time')) {
          return {
            ...item,
            value: time || item.value,
          };
        }
        return item;
      });

      // Validation Check
      const requiredFields = [
        { key: Strings.PAYMENT_MODE, value: updatedData[0]?.value },
        { key: Strings.PAYMENT_DATE, value: updatedData[1]?.value },
        { key: Strings.AMOUNT_PAID, value: updatedData[2]?.value },
        { key: Strings.CURRENCY_CODE, value: updatedData[3]?.value },
        { key: Strings.PAYMENT_REFERENCE_CODE, value: updatedData[4]?.value },
      ];

      const newErrors: Record<number, string | null> = {};
      requiredFields.forEach((field, index) => {
        if (!field.value || field.value === 'N.A.') {
          newErrors[index] = `${field.key} is required.`;
        }
      });

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }

      setErrors({});
      onSave?.(updatedData);
    };

    const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
      return (
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            globalStyles.textAlignLeft,
            globalStyles.mB8,
            { color: colors['lightTheme'].danger },
          ]}
        >
          {message}
        </Text>
      );
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        //@ts-ignore
        snapPoints={editedData.length > 6 ? snapPointsB : snapPointsA}
        backgroundStyle={[
          { backgroundColor: colors['lightTheme'].white, borderRadius: 24 },
        ]}
        handleIndicatorStyle={[
          globalStyles.mB12,
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        onBackdropPress={() => {}}
        onBackAction={onBackdropPress}
      >
        <BottomSheetView
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View style={[globalStyles.flex1]}>
            <View style={[globalStyles.pH12, globalStyles.mB16]}>
              <TouchableOpacity activeOpacity={0.7} onPress={onLeftTextPress}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    globalStyles.alignSelfFlexStart,
                    globalStyles.pH10,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                    },
                  ]}
                >
                  {Strings.CLOSE}
                </Text>
              </TouchableOpacity>
              <View style={[globalStyles.centerItem]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold18,
                    globalStyles.textAlignCenter,
                    { color: colors['lightTheme'].primaryTextBlack },
                  ]}
                >
                  {Strings.EDIT_PARSED_DATA}
                </Text>
              </View>
            </View>
            <Divider
              style={{ backgroundColor: colors['lightTheme'].grey25Opacity }}
            />
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={[globalStyles.mT24, globalStyles.pH32]}>
                {editedData.map((item, index) => {
                  const isError = errors[index] !== undefined;
                  const errorMessage = isError ? errors[index] : null;

                  if (item.label === Strings.PAYMENT_MODE) {
                    return (
                      <View key={index}>
                        <AnimatedPicker
                          key={index}
                          dataList={paymentModeList}
                          selectedValue={
                            isUndefined(selectedPaymentMode) ||
                            isEmpty(selectedPaymentMode) ||
                            selectedPaymentMode === 'N.A.' ||
                            selectedPaymentMode === ''
                              ? 'Select Mode'
                              : selectedPaymentMode
                          }
                          onValueChange={(itemValue) => {
                            setErrors({});
                            onSelectedPaymentMode(itemValue);
                          }}
                          label={` ${item.label} `}
                          containerStyle={
                            (globalStyles.width100,
                            errorMessage ? globalStyles.mB4 : globalStyles.mB24)
                          }
                          labeltextColor={
                            errorMessage
                              ? colors['lightTheme'].danger
                              : colors['lightTheme'].textSecondary
                          }
                          labelTextStyle={
                            globalStyles.ttHovesMedium15.fontFamily
                          }
                          valueType="type"
                          borderColor={
                            errorMessage
                              ? colors['lightTheme'].danger
                              : colors['lightTheme'].textSecondary
                          }
                        />
                        {errorMessage && (
                          <ErrorMessage message={errorMessage} />
                        )}
                      </View>
                    );
                  } else if (item.label.includes(Strings.DATE)) {
                    return (
                      <View key={index}>
                        <AnimatedDatePicker
                          key={index}
                          title={` ${item.label} `}
                          dateValue={
                            dates[index] ||
                            moment(item.value).format('DD/MM/YYYY')
                          }
                          date={
                            dates[index] ? new Date(dates[index]) : undefined
                          }
                          disabled={
                            item.label === Strings.PAYMENT_DATE &&
                            !isUndefined(item?.value) &&
                            !isEmpty(item?.value) &&
                            item?.value !== 'N.A.'
                          }
                          onDatePress={() => {
                            setErrors({});
                            setVisibleDatePicker(true);
                            setSelectedDateItemIndex(index);
                          }}
                          visible={
                            visibleDatePicker && selectedDateItemIndex === index
                          }
                          onDismissSingle={onDismissSingleDate}
                          onConfirmSingle={onConfirmSingleDate}
                          containerStyle={
                            (globalStyles.width100,
                            errorMessage ? globalStyles.mB4 : globalStyles.mB24)
                          }
                          labeltextColor={
                            errorMessage
                              ? colors['lightTheme'].danger
                              : colors['lightTheme'].textSecondary
                          }
                          labelTextStyle={
                            globalStyles.ttHovesMedium15.fontFamily
                          }
                          borderColor={
                            errorMessage
                              ? colors['lightTheme'].danger
                              : colors['lightTheme'].textSecondary
                          }
                        />
                        {errorMessage && (
                          <ErrorMessage message={errorMessage} />
                        )}
                      </View>
                    );
                  } else if (item.label === 'Payment Time') {
                    return (
                      <AnimatedTimePicker
                        timeValue={
                          isEmpty(time) || time === 'N.A.'
                            ? 'Select Time'
                            : time
                        }
                        onPress={() => setVisibleTimePicker(true)}
                        visible={visibleTimePicker}
                        onDismissTime={onDismissTime}
                        onConfirmTime={onConfirmTime}
                        title={`Payment Time`}
                        containerStyle={
                          (globalStyles.width100, globalStyles.mB24)
                        }
                        labeltextColor={colors['lightTheme'].textSecondary}
                        labelTextStyle={globalStyles.ttHovesMedium15.fontFamily}
                      />
                    );
                  } else {
                    return (
                      <View key={index}>
                        <AnimatedTextInput
                          key={index}
                          //@ts-ignore
                          ref={inputRef}
                          editable={true}
                          value={
                            item?.value === 'N.A.' ||
                            item?.value === 'undefined'
                              ? ''
                              : item?.value
                          }
                          label={` ${item?.label} `}
                          prefix={item?.prefix || undefined}
                          onChangeText={(text) => {
                            setErrors({});
                            setEditedData((prevData) =>
                              prevData.map((data, i) =>
                                i === index ? { ...data, value: text } : data
                              )
                            );
                          }}
                          textInputheight={50}
                          containerStyle={[
                            globalStyles.width100,
                            errorMessage ? globalStyles.mB4 : globalStyles.mB24,
                            globalStyles.height50,
                          ]}
                          keyboardType={
                            item?.keyboardType || InputKeyboardType.TEXT
                          }
                          prefixTextStyle={[
                            globalStyles.ttHovesMedium15,
                            {
                              color: colors['lightTheme'].textPrimary,
                              marginTop: -2,
                            },
                          ]}
                          labelText={globalStyles.ttHovesMedium15.fontFamily}
                          bordercolor={
                            errorMessage
                              ? colors['lightTheme'].danger
                              : colors['lightTheme'].textSecondary
                          }
                          labeltextColor={
                            errorMessage
                              ? colors['lightTheme'].danger
                              : colors['lightTheme'].textSecondary
                          }
                          textFontStyle={globalStyles.ttHovesMedium16}
                          autofocus={false}
                        />
                        {errorMessage && (
                          <ErrorMessage message={errorMessage} />
                        )}
                      </View>
                    );
                  }
                })}
              </View>
            </ScrollView>
            <View
              style={[globalStyles.pH16, globalStyles.pB14, globalStyles.mT20]}
            >
              <GradientButton
                onPress={handleSave}
                text={Strings.SAVE}
                gradientColor={Object.values(
                  colors['lightTheme'].secondaryGradient
                )}
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
