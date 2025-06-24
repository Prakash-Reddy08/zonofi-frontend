import { useEffect, useMemo, useRef } from 'react';
import { View } from 'react-native';
import {
  CustomerStackNavProps,
  TopHeader,
  colors,
  globalStyles,
  useGetHeaderText,
  Text,
  Strings,
  InputKeyboardType,
  AnimatedTextInput,
  AnimatedTextInputRef,
  GradientButton,
  useAddCustomer,
  ScreenWrapper,
  SVGS,
  TouchableEvent,
  ZONOAPPROUTES,
  Divider,
  SuccessModal,
} from '@zonofi/zono-app';
import {
  isIos,
  emailValidate,
  mobileNumberValidate,
  nameLenValidation,
  valueRequired,
} from '@zonofi/common';
import { upperCase } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const AddCustomerScreen: React.FC<
  CustomerStackNavProps<'AddCustomerScreen'>
> = ({ navigation }) => {
  const { subHeaderText } = useGetHeaderText();
  const inputRef = useRef<AnimatedTextInputRef>(null);
  const successRef = useRef<BottomSheetModal>(null);

  const onCustomerSuccess = () => {
    successRef.current?.present();
  };

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const inputs = useMemo(
    () => [
      {
        key: 'companyName',
        label: `${Strings.COMPANY_NAME} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired, nameLenValidation],
        placeholder: Strings.ENTER_COMPANY_NAME,
      },
      {
        key: 'contactName',
        label: `${Strings.CUSTOMER_NAME} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired, nameLenValidation],
        placeholder: Strings.ENTER_CUSTOMER_NAME,
      },
      {
        key: 'mobile',
        label: `${Strings.MOBILE_NUM} *`,
        keyboardType: InputKeyboardType.PHONE,
        prefix: '+91',
        validationRules: [valueRequired, mobileNumberValidate],
        maxLength: 10,
        placeholder: Strings.ENTER_MOBILE_NUMBER,
      },
      {
        key: 'customerCode',
        label: `${Strings.CUSTOMER_CODE} *`,
        keyboardType: InputKeyboardType.TEXT,
        placeholder: Strings.ENTER_CUSTOMER_CODE,
        validationRules: [valueRequired],
      },
      {
        key: 'email',
        label: `${Strings.EMAIL_ID}`,
        keyboardType: InputKeyboardType.EMAIL,
        validationRules: [emailValidate],
        placeholder: 'Enter Email Id',
      },
      {
        key: 'address',
        label: `${Strings.ADDRESS}`,
        keyboardType: InputKeyboardType.TEXT,
        placeholder: 'Enter Address',
        requireCount: true,
        maxLength: 255,
        multiline: true,
      },
    ],
    []
  );

  const {
    newCustomerInfo,
    errors,
    onChangeText,
    onValidateError,
    onAddCustomerPress,
    hasBothDefaultCfasAndDivision,
    isLoading,
  } = useAddCustomer({ onCustomerSuccess });

  const validateCustomerForm = (): boolean => {
    const { contactName, companyName, mobile, customerCode } = newCustomerInfo;

    return (
      !contactName ||
      contactName.length < 3 ||
      !companyName ||
      companyName.length < 3 ||
      !mobile ||
      mobile.length < 10 ||
      !customerCode
    );
  };

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
    >
      <TopHeader
        headerText={Strings.CUSTOMER_ADD}
        onCrossPress={onGoBack}
        subHeaderText={subHeaderText}
        truncateText={false}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />

      <View style={[globalStyles.flex1, globalStyles.p16]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mB10,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {upperCase(Strings.CUSTOMER_DETAILS)}
        </Text>

        <View
          style={[
            globalStyles.pH12,
            globalStyles.pT20,
            globalStyles.pB20,
            globalStyles.borderRd12,
            globalStyles.mB24,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          {inputs.map((item, index) => (
            <AnimatedTextInput
              key={item.key}
              ref={inputRef}
              value={newCustomerInfo[item.key as keyof typeof newCustomerInfo]}
              label={`${item.label}`}
              onChangeText={(text) => {
                onChangeText(text, item.key);
              }}
              onValidate={(isValid) => {
                if (isValid === errors[item.key as keyof typeof errors]) {
                  onValidateError(isValid, item.key);
                }
              }}
              placeholder={item?.placeholder}
              placeholderTextColor={colors['lightTheme'].ashGray}
              textInputheight={isIos() ? 28 : 50}
              maxLength={item?.maxLength}
              containerStyle={[
                globalStyles.width100,
                globalStyles.alignSelfCenter,
                item.multiline ? null : globalStyles.height55,
                globalStyles.pV0,
                index !== inputs.length - 1 && globalStyles.mB24,
              ]}
              keyboardType={item.keyboardType}
              displayError={true}
              prefix={item?.prefix || ''}
              prefixTextStyle={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].textPrimary },
              ]}
              validationRules={item.validationRules}
              labelText={globalStyles.ttHovesMedium14.fontFamily}
              bordercolor={colors['lightTheme'].dimGray}
              labeltextColor={colors['lightTheme'].textSecondary}
              textFontStyle={globalStyles.ttHovesMedium16}
              displayErrorTop={globalStyles.mT2}
              errorTextStyle={[
                globalStyles.ttHovesMedium12,
                globalStyles.textAlignLeft,
                { color: colors['lightTheme'].danger },
              ]}
              needErrorIcon
              requireCount={item.requireCount}
              multiline={item.multiline}
            />
          ))}
          <TouchableEvent
            onPress={() =>
              navigation.navigate(ZONOAPPROUTES.ADDRESS_LOCATION_SCREEN)
            }
            style={[globalStyles.flexRowAlCenter, globalStyles.mT10]}
          >
            <SVGS.CurrentLocationMarker />
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.mL4,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {Strings.USE_MY_CURRENT_LOCATION}
            </Text>
          </TouchableEvent>
        </View>
        <View
          style={[
            globalStyles.posAbsolute,
            isIos() ? globalStyles.posBottom0 : globalStyles.posBottom20,
            globalStyles.posLeft16,
            globalStyles.posRight16,
          ]}
        >
          <GradientButton
            onPress={onAddCustomerPress}
            text={
              hasBothDefaultCfasAndDivision
                ? Strings.ADD_CUSTOMER
                : Strings.SAVE
            }
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
            disabled={validateCustomerForm()}
            isLoading={hasBothDefaultCfasAndDivision && isLoading}
          />
        </View>
      </View>
      <SuccessModal
        ref={successRef}
        primaryText={Strings.CUSTOMER_CREATION_SUCCESS}
        secondaryText={Strings.REACH_OUT_TO_HEAD_OFFICE}
        primaryBtn={{
          text: Strings.BACK_TO_THREADS,
          onPress: () =>
            // @ts-ignore
            navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
              screen: ZONOAPPROUTES.THREAD_SCREEN,
              params: { refetch: true },
            }),
        }}
      />
    </ScreenWrapper>
  );
};
