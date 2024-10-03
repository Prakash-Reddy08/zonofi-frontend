import React, { Ref, useRef, useState, useCallback, useEffect } from 'react';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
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
import { TouchableOpacity, View } from 'react-native';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import {
  AnimatedTextInputRef,
  InputKeyboardType,
  PaymentMode,
} from '../../types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isEmpty } from 'lodash';
import moment from 'moment';

interface EditPaymentDataModalProps {
  onBackdropPress: () => void;
  onLeftTextPress: () => void;
  paymentEditableData: { label: string; value: string }[];
  paymentModeList: { id: number; name: string }[];
  onSave: (updatedData: { label: string; value: string }[]) => void;
  selectedPaymentMode: string;
  onSelectedPaymentMode: (value: PaymentMode | string) => void;
}

export const EditPaymentDataModal = React.forwardRef(
  (props: EditPaymentDataModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      onBackdropPress,
      onLeftTextPress,
      paymentEditableData,
      paymentModeList,
      onSave,
      selectedPaymentMode,
      onSelectedPaymentMode,
    } = props;

    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const inputRef = useRef<AnimatedTextInputRef>();

    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const [editedData, setEditedData] = useState([]);
    useEffect(() => {
      if (!isEmpty(paymentEditableData)) {
        setEditedData(paymentEditableData);
      }
    }, [paymentEditableData, selectedPaymentMode]);

    const [date, setDate] = useState(undefined);
    const [visible, setVisible] = useState(false);

    const onDismissSingle = useCallback(() => {
      setVisible(false);
    }, [setVisible]);

    const onConfirmSingle = useCallback(
      (params) => {
        setVisible(false);
        setDate(params.date);
      },
      [setVisible, setDate]
    );

    const handleSave = () => {
      const updatedData = editedData.map((item) => {
        if (item.label === Strings.PAYMENT_MODE) {
          return { ...item, value: selectedPaymentMode };
        }
        if (item.label === Strings.DATE) {
          return { ...item, value: moment(date).format('DD/MM/YYYY') };
        }
        return item;
      });
      onSave(updatedData);
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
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
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View>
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
            <View style={[globalStyles.mT24, globalStyles.pH32]}>
              {editedData.map((item, index) => {
                if (item.label === Strings.PAYMENT_MODE) {
                  return (
                    <AnimatedPicker
                      key={index}
                      dataList={paymentModeList}
                      selectedValue={selectedPaymentMode}
                      onValueChange={(itemValue) =>
                        onSelectedPaymentMode(itemValue)
                      }
                      label={` ${item.label} `}
                      containerStyle={
                        (globalStyles.width100, globalStyles.mB24)
                      }
                      labeltextColor={colors['lightTheme'].textSecondary}
                    />
                  );
                } else if (item.label === Strings.DATE) {
                  return (
                    <AnimatedDatePicker
                      key={index}
                      title={` ${Strings.PAYMENT_DATE} `}
                      dateValue={item.value}
                      onDatePress={() => setVisible(true)}
                      visible={visible}
                      date={date}
                      onDismissSingle={onDismissSingle}
                      onConfirmSingle={onConfirmSingle}
                      containerStyle={
                        (globalStyles.width100, globalStyles.mB24)
                      }
                      labeltextColor={colors['lightTheme'].textSecondary}
                    />
                  );
                } else {
                  return (
                    <AnimatedTextInput
                      key={index}
                      ref={inputRef}
                      editable={true}
                      value={item?.value}
                      label={` ${item?.label}* `}
                      onChangeText={(text) =>
                        setEditedData((prevData) =>
                          prevData.map((data, i) =>
                            i === index ? { ...data, value: text } : data
                          )
                        )
                      }
                      textInputheight={50}
                      onValidate={(isValid) => {}}
                      containerStyle={[
                        globalStyles.width100,
                        globalStyles.mB24,
                        globalStyles.height50,
                      ]}
                      keyboardType={InputKeyboardType.TEXT}
                      labelText={globalStyles.ttHovesMedium15.fontFamily}
                      bordercolor={colors['lightTheme'].textSecondary}
                      labeltextColor={colors['lightTheme'].textSecondary}
                      textFontStyle={globalStyles.ttHovesMedium16}
                      autofocus={false}
                    />
                  );
                }
              })}
            </View>

            <View style={[globalStyles.pH16, globalStyles.pB14]}>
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
