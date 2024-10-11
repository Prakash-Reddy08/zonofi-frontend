import React, { Ref, useRef, useState, useCallback, useEffect } from 'react';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  AnimatedDatePicker,
  AnimatedPicker,
  AnimatedTextInput,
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

interface EditPaymentDataModalProps {
  onLeftTextPress: () => void;
  paymentEditableData: PaymentEditableData[];
  onBackdropPress: () => void;
  paymentModeList: { id: number; name: string }[];
  onSave: (updatedData: PaymentEditableData[]) => void;
  selectedPaymentMode: string;
  onSelectedPaymentMode: (value: string) => void;
  errors?: Record<string, any>;
  onValidateError?: (isValid: boolean, key: string) => void;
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
      errors,
      onValidateError,
    } = props;

    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const inputRef = useRef<AnimatedTextInputRef>();

    const snapPointsA = React.useMemo(() => ['78%'], []);
    const snapPointsB = React.useMemo(() => ['95%'], []);

    const [editedData, setEditedData] = useState<PaymentEditableData[]>([]);
    const [visibleDatePicker, setVisibleDatePicker] = useState(false);
    const [selectedDateItemIndex, setSelectedDateItemIndex] = useState<
      number | null
    >(null);
    const [dates, setDates] = useState<Record<number, string>>({});
    const [errorMessages, setErrorMessages] = useState<Record<string, string>>(
      {}
    );

    useEffect(() => {
      if (!isEmpty(paymentEditableData)) {
        setEditedData(paymentEditableData);
      }
    }, [paymentEditableData]);

    const onDismissSingle = useCallback(() => {
      setVisibleDatePicker(false);
      setSelectedDateItemIndex(null);
    }, []);

    const onConfirmSingle = useCallback(
      (params) => {
        if (selectedDateItemIndex !== null) {
          setDates((prevDates) => ({
            ...prevDates,
            [selectedDateItemIndex]: params.date,
          }));
        }
        setVisibleDatePicker(false);
        setSelectedDateItemIndex(null);
      },
      [selectedDateItemIndex]
    );

    const handleSave = () => {
      let hasError = false;
      const newErrorMessages: Record<string, string> = {};

      // Validate payment mode
      if (
        isUndefined(selectedPaymentMode) ||
        isEmpty(selectedPaymentMode) ||
        selectedPaymentMode === 'N.A.'
      ) {
        hasError = true;
        newErrorMessages[Strings.PAYMENT_MODE] = 'Payment mode is required';
      }

      // Validate payment dates
      editedData.forEach((item, index) => {
        if (item.label.includes(Strings.DATE)) {
          const date = dates[index] || item.value;
          if (isUndefined(date) || isEmpty(date) || date === 'N.A.') {
            hasError = true;
            newErrorMessages[item.label] = 'Date is required';
          }
        }
      });

      const requiredFields = [
        'Currency Code',
        'Amount Paid',
        'Payment Reference Code',
      ];

      requiredFields.forEach((field) => {
        const fieldData = editedData.find(
          (item) => item.label === Strings[field]
        );
        const value = fieldData?.value?.trim();
        if (isUndefined(value) || value === '' || value === 'N.A.') {
          hasError = true;
          newErrorMessages[field] = `${field} is required`;
        }
      });

      // Update error messages state
      setErrorMessages(newErrorMessages);

      if (!hasError) {
        const updatedData = editedData.map((item, index) => {
          if (item.label === Strings.PAYMENT_MODE) {
            return { ...item, value: selectedPaymentMode };
          }
          if (item.label.includes(Strings.DATE)) {
            return {
              ...item,
              value: moment(dates[index]).format('DD/MM/YYYY'),
            };
          }
          return item;
        });
        onSave?.(updatedData);
      }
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
        onBackdropPress={onBackdropPress}
        onBackAction={() => {}}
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
                  if (item.label === Strings.PAYMENT_MODE) {
                    return (
                      <View key={index}>
                        <AnimatedPicker
                          key={index}
                          dataList={paymentModeList}
                          selectedValue={
                            isUndefined(selectedPaymentMode) ||
                            isEmpty(selectedPaymentMode) ||
                            selectedPaymentMode === 'N.A.'
                              ? 'Select Mode'
                              : selectedPaymentMode
                          }
                          onValueChange={(itemValue) => {
                            setErrorMessages({});
                            onSelectedPaymentMode(itemValue);
                          }}
                          label={` ${item.label} `}
                          containerStyle={
                            (globalStyles.width100,
                            !isEmpty(errorMessages[Strings.PAYMENT_MODE])
                              ? globalStyles.mB4
                              : globalStyles.mB24)
                          }
                          labeltextColor={colors['lightTheme'].textSecondary}
                          labelTextStyle={
                            globalStyles.ttHovesMedium15.fontFamily
                          }
                          valueType="type"
                        />
                        {errorMessages[Strings.PAYMENT_MODE] && (
                          <Text
                            style={[
                              globalStyles.ttHovesMedium12,
                              globalStyles.textAlignLeft,
                              globalStyles.mB8,
                              { color: colors['lightTheme'].danger },
                            ]}
                          >
                            {errorMessages[Strings.PAYMENT_MODE]}
                          </Text>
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
                            (isUndefined(item?.value) ||
                            isEmpty(item?.value) ||
                            item?.value === 'N.A.'
                              ? 'Select Date'
                              : item.value)
                          }
                          onDatePress={() => {
                            setErrorMessages({});
                            setVisibleDatePicker(true);
                            setSelectedDateItemIndex(index);
                          }}
                          visible={
                            visibleDatePicker && selectedDateItemIndex === index
                          }
                          date={
                            dates[index] ? new Date(dates[index]) : undefined
                          }
                          onDismissSingle={onDismissSingle}
                          onConfirmSingle={onConfirmSingle}
                          containerStyle={
                            (globalStyles.width100,
                            !isEmpty(errorMessages[item.label])
                              ? globalStyles.mB4
                              : globalStyles.mB24)
                          }
                          labeltextColor={colors['lightTheme'].textSecondary}
                          labelTextStyle={
                            globalStyles.ttHovesMedium15.fontFamily
                          }
                        />
                        {errorMessages[item.label] && (
                          <Text
                            style={[
                              globalStyles.ttHovesMedium12,
                              globalStyles.textAlignLeft,
                              globalStyles.mB8,
                              { color: colors['lightTheme'].danger },
                            ]}
                          >
                            {errorMessages[item.label]}
                          </Text>
                        )}
                      </View>
                    );
                  } else {
                    return (
                      <View key={index}>
                        <AnimatedTextInput
                          key={index}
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
                            setErrorMessages({});
                            setEditedData((prevData) =>
                              prevData.map((data, i) =>
                                i === index ? { ...data, value: text } : data
                              )
                            );
                          }}
                          textInputheight={50}
                          onValidate={(isValid) => {
                            if (isValid === errors?.[item?.field]) {
                              onValidateError(isValid, item?.field);
                            }
                          }}
                          containerStyle={[
                            globalStyles.width100,
                            !isEmpty(errorMessages[item.label])
                              ? globalStyles.mB4
                              : globalStyles.mB24,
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
                          bordercolor={colors['lightTheme'].textSecondary}
                          labeltextColor={colors['lightTheme'].textSecondary}
                          textFontStyle={globalStyles.ttHovesMedium16}
                          validationRules={item?.validationRules}
                          displayError={true}
                          errorTextStyle={[
                            globalStyles.ttHovesMedium12,
                            globalStyles.textAlignLeft,
                            {
                              color: colors['lightTheme'].danger,
                              marginTop: 1,
                            },
                          ]}
                          autofocus={false}
                        />
                        {errorMessages[item.label] && (
                          <Text
                            style={[
                              globalStyles.ttHovesMedium12,
                              globalStyles.textAlignLeft,
                              globalStyles.mB8,
                              { color: colors['lightTheme'].danger },
                            ]}
                          >
                            {errorMessages[item.label]}
                          </Text>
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
