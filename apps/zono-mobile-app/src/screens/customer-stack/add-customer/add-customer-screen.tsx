import { useMemo, useRef, useState } from 'react';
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
} from '@zonofi/zono-app';
import {
  isIos,
  emailValidate,
  nameLenValidation,
  valueRequired,
  mobileWithCodeValidate,
  onlyDigits,
  getPhoneMaxLength,
} from '@zonofi/common';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { CountryObject } from '@zonofi/i18n';

export const AddCustomerScreen: React.FC<
  CustomerStackNavProps<'AddCustomerScreen'>
> = ({ navigation, route }) => {
  const { subHeaderText } = useGetHeaderText();
  const inputRef = useRef<AnimatedTextInputRef>(null);
  const [selectedCountry, setSelectedCountry] = useState<CountryObject>({
    name: 'India',
    flag: '🇮🇳',
    code: 'IN',
    dial_code: '+91',
    currency_code: 'INR',
    time_zones: ['Asia/Kolkata'],
  });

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
        validationRules: [valueRequired, mobileWithCodeValidate],
        placeholder: Strings.ENTER_MOBILE_NUMBER,
        validateInput: onlyDigits,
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
        placeholder: Strings.ENTER_EMAIL_ID,
      },
      {
        key: 'address',
        label: `${Strings.ADDRESS}`,
        keyboardType: InputKeyboardType.TEXT,
        placeholder: Strings.ENTER_ADDRESS,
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
  } = useAddCustomer(route?.params ?? {});

  const validateCustomerForm = (): boolean => {
    const { contactName, companyName, mobile, customerCode } = newCustomerInfo;
    const maxMobileDigits = getPhoneMaxLength();

    return (
      !contactName ||
      contactName.length < 3 ||
      !companyName ||
      companyName.length < 3 ||
      !mobile ||
      mobile.length < maxMobileDigits ||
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
        subHeaderText={
          route?.params?.route ? route?.params?.route?.name : subHeaderText
        }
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
          {Strings.CUSTOMER_DETAILS.toUpperCase()}
        </Text>

        <KeyboardAwareScrollView
          enableOnAndroid
          extraScrollHeight={20}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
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
                value={
                  newCustomerInfo[item.key as keyof typeof newCustomerInfo]
                }
                label={`${item.label}`}
                onChangeText={(text) => {
                  onChangeText(text, item.key);
                }}
                onValidate={(isValid) => {
                  if (isValid === errors[item.key as keyof typeof errors]) {
                    onValidateError(isValid, item.key);
                  }
                }}
                needCountryCode={item.key === 'mobile'}
                placeholder={item?.placeholder}
                placeholderTextColor={colors['lightTheme'].ashGray}
                textInputheight={isIos() ? 28 : 47}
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
                validateInput={
                  item.key === 'mobile' ? item.validateInput : undefined
                }
                selectedCountry={selectedCountry}
                setSelectedCountry={setSelectedCountry}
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
        </KeyboardAwareScrollView>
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
    </ScreenWrapper>
  );
};
