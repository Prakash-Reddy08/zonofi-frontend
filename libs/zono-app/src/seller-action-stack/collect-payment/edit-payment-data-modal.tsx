import React, { Ref, useRef } from 'react';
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
} from '../../common';
import { colors, globalStyles } from '../../styles';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '../../common';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { AnimatedTextInputRef, InputKeyboardType } from '../../types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface EditPaymentDataModalProps {
  onBackdropPress: () => void;
  onLeftTextPress: () => void;
  editableData: { label: string; value: string }[];
  paymentModeList: { id: number; name: string }[];
}

export const EditPaymentDataModal = React.forwardRef(
  (props: EditPaymentDataModalProps, ref: Ref<BottomSheetModal>) => {
    const { onBackdropPress, onLeftTextPress, editableData, paymentModeList } =
      props;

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

    const [dateValue, setDateValue] = React.useState(undefined);
    const [visible, setVisible] = React.useState(false);

    const onDismissSingle = React.useCallback(() => {
      setVisible(false);
    }, [setVisible]);

    const onConfirmSingle = React.useCallback(
      (params) => {
        setVisible(false);
        setDateValue(params.dateValue);
      },
      [setVisible, setDateValue]
    );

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
                  {'Edit Parsed Data'}
                </Text>
              </View>
            </View>
            <Divider
              style={{ backgroundColor: colors['lightTheme'].grey25Opacity }}
            />
            <View style={[globalStyles.mT24, globalStyles.pH32]}>
              {editableData.map((item, index) => {
                if (item.label === 'Payment Mode') {
                  return (
                    <AnimatedPicker
                      dataList={paymentModeList}
                      selectedValue={item.value}
                      onValueChange={(itemValue) => {}}
                      label={` Payment Mode `}
                      containerStyle={
                        (globalStyles.width100, globalStyles.mB24)
                      }
                      labeltextColor={colors['lightTheme'].textSecondary}
                    />
                  );
                } else if (item.label === 'Date') {
                  return (
                    <AnimatedDatePicker
                      title={' Payment Date '}
                      dateValue={item.value}
                      onDatePress={() => setVisible(true)}
                      visible={visible}
                      date={dateValue}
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
                      ref={inputRef}
                      editable={true}
                      prefix={''}
                      value={item?.value}
                      label={` ${item?.label} `}
                      onChangeText={(text) => {}}
                      textInputheight={50}
                      onValidate={(isValid) => {}}
                      //   maxLength={option.maxLength || undefined}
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
                onPress={() => {}}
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
