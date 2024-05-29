import { TouchableOpacity, View, Text, Keyboard } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef, useEffect } from 'react';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import {
  AnimatedTextInput,
  BottomSheetModalWrapper,
  CustomText,
  GradientButton,
} from '../common';
import { colors, globalStyles } from '../styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../assets';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';

interface PrincipleInviteModalProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
  onBackdropPress: () => void;
  onCrossPress: () => void;
  onChangeText: (text: string) => void;
  value: string;
  onConnectNow: () => void;
  isLoading: boolean;
  data: any;
}

export const PrincipleInviteModal = forwardRef(
  (props: PrincipleInviteModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      onBackdropPress,
      onCrossPress,
      onChangeText,
      value,
      onConnectNow,
      isLoading,
      data,
    } = props;

    const snapPoints = React.useMemo(() => ['75%'], []);
    const aftersnapPoints = React.useMemo(() => ['100%'], []);
    const scrollViewRef = React.useRef<KeyboardAwareScrollView>(null);
    const [keyboardSelected, setKeyboardSelected] = React.useState(false);
    const inputRef = React.useRef<AnimatedTextInputRef>();

    useEffect(() => {
      const keyboardDidShowListener = Keyboard.addListener(
        'keyboardDidShow',
        () => {
          setKeyboardSelected(true);
        }
      );
      const keyboardDidHideListener = Keyboard.addListener(
        'keyboardDidHide',
        () => {
          setKeyboardSelected(false);
        }
      );

      return () => {
        keyboardDidShowListener.remove();
        keyboardDidHideListener.remove();
      };
    }, []);

    // const handleKeyboardDidShow = () => {
    //   scrollViewRef.current?.scrollToEnd(true);
    // };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={keyboardSelected ? aftersnapPoints : snapPoints}
        enablePanDownToClose={false}
        onBackdropPress={onBackdropPress}
        handleStyle={[
          globalStyles.borderRdTop16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
        handleIndicatorStyle={{ width: 0 }}
      >
        <KeyboardAwareScrollView
          ref={scrollViewRef}
          // onKeyboardDidShow={handleKeyboardDidShow}
          keyboardShouldPersistTaps={'handled'}
          enableOnAndroid={true}
        >
          <BottomSheetView style={[globalStyles.flex1]}>
            <View
              style={[
                globalStyles.flex1,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <View
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.pH20,
                ]}
              >
                <View
                  style={[
                    globalStyles.flex1,
                    globalStyles.alignItemsCenter,
                    globalStyles.mL20,
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold18,
                      { color: colors['lightTheme'].secondaryBlack },
                    ]}
                  >
                    {Strings.CONECT_SELLER}
                  </Text>
                </View>

                <TouchableOpacity activeOpacity={0.7} onPress={onCrossPress}>
                  <Icon
                    type="antdesign"
                    name="close"
                    color={'#808285'}
                    size={28}
                  />
                </TouchableOpacity>
              </View>
              <View style={[globalStyles.pH60, globalStyles.mT4]}>
                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    {
                      color: colors['lightTheme'].darkGrey,
                      textAlign: 'center',
                    },
                  ]}
                >
                  {Strings.NEW_CONNECTION_REQUEST}
                </Text>
              </View>

              <View
                style={[
                  globalStyles.width100,
                  globalStyles.flexRowAlCenterJcCenter,
                  globalStyles.pV16,
                  globalStyles.mV23,
                  { backgroundColor: colors['lightTheme'].silverGray },
                ]}
              >
                <SVGS.HorizontalLogo height={30} width={88} />
                <View style={[globalStyles.verticalLoader]} />
                {/* <Image
                      source={PNGS.PrincipleDemo}
                      style={{ width: 88, height: 36 }}
                    /> */}
              </View>
              <View style={[globalStyles.pH28]}>
                <CustomText
                  titleText={Strings.CUSTOMER_CODE}
                  valueText={data?.customerDetails?.distributorCode}
                />
                <CustomText
                  titleText={Strings.Y_FIRM_NAME}
                  valueText={data?.customerDetails?.companyName}
                />
                <CustomText
                  titleText={Strings.CONNECT_NAME}
                  valueText={data?.customerDetails?.name}
                />
                <CustomText
                  titleText={Strings.MOBILE_NUMBER}
                  valueText={`+91 ${data?.phone?.substring(3)}`}
                />
              </View>

              <AnimatedTextInput
                ref={inputRef}
                value={value}
                label={Strings.GST_OPTIONAL}
                onChangeText={(text) => onChangeText(text)}
                onValidate={(valid) => {}}
                maxLength={16}
                containerStyle={[
                  globalStyles.width86,
                  globalStyles.mB8,
                  globalStyles.alignSelfCenter,
                ]}
                keyboardType={InputKeyboardType.EMAIL}
              />

              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  globalStyles.mV16,
                  {
                    color: colors['lightTheme'].darkGrey,
                    textAlign: 'center',
                  },
                ]}
              >
                {Strings.CLICK_TO_AGREE}
              </Text>

              <GradientButton
                onPress={onConnectNow}
                text={Strings.CONNECT_NOW}
                isLoading={isLoading}
                gradientColor={Object.values(
                  colors['lightTheme'].secondaryGradient
                )}
                containerStyle={[
                  globalStyles.borderRd10,
                  globalStyles.pV16,
                  globalStyles.alCentJcCenter,
                  globalStyles.mH16,
                ]}
              />

              <TouchableOpacity activeOpacity={0.7}>
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    globalStyles.mV14,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                      textAlign: 'center',
                      textDecorationLine: 'underline',
                    },
                  ]}
                >
                  {Strings.LET_ME}
                </Text>
              </TouchableOpacity>
            </View>
          </BottomSheetView>
        </KeyboardAwareScrollView>
      </BottomSheetModalWrapper>
    );
  }
);
