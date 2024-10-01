import React, { Ref } from 'react';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  AnimatedTextInput,
  BottomSheetModalWrapper,
  Divider,
  GradientButton,
} from '../../common';
import { colors, globalStyles } from '../../styles';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '../../common';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { InputKeyboardType } from '../../types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface EditPaymentDataModalProps {
  onBackdropPress: () => void;
  onLeftTextPress: () => void;
  editableData: { label: string; value: string }[];
}

export const EditPaymentDataModal = React.forwardRef(
  (props: EditPaymentDataModalProps, ref: Ref<BottomSheetModal>) => {
    const { onBackdropPress, onLeftTextPress, editableData } = props;

    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];

    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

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
                return (
                  <AnimatedTextInput
                    //   ref={inputRef}
                    editable={true}
                    //   prefix={item?.prefix || undefined}
                    value={item?.value}
                    label={` ${item?.label} `}
                    onChangeText={(text) => {}}
                    textInputheight={50}
                    //   onValidate={(isValid) => {
                    //     if (isValid === errors?.[option.field]) {
                    //       onValidateError(isValid, option.field);
                    //     }
                    //   }}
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
                    //   prefixTextStyle={[
                    //     globalStyles.ttHovesMedium16,
                    //     { color: colors['lightTheme'].textPrimary },
                    //   ]}
                    //   validationRules={option.validationRules}
                    //   displayError={true}
                    //   errorTextStyle={[
                    //     globalStyles.ttHovesMedium14,
                    //     globalStyles.textAlignLeft,
                    //     {
                    //       color: colors['lightTheme'].danger,
                    //       marginBottom: -5,
                    //     },
                    //   ]}
                    autofocus={true}
                  />
                );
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
