import { useEffect, useMemo, useRef, useState } from 'react';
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
  ZONOAPPROUTES,
  handleCustomerCreation,
  useAddCustomer,
} from '@zonofi/zono-app';
import {
  mobileNumberValidate,
  nameLenValidation,
  valueRequired,
} from '@zonofi/common';
import {
  dispatch,
  getCustomerHasDefaultCfas,
  getCustomerHasDefaultDivision,
  getWorkspaceId,
  updateNewCustomerData,
  useAddCustomersMutation,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { upperCase } from 'lodash';

export const AddCustomerScreen: React.FC<
  CustomerStackNavProps<'AddCustomerScreen'>
> = ({ navigation, route }) => {
  const { subHeaderText } = useGetHeaderText();
  const inputRef = useRef<AnimatedTextInputRef>(null);
  const hasDefaultCfas = useAppSelector(getCustomerHasDefaultCfas);
  const hasDefaultDivision = useAppSelector(getCustomerHasDefaultDivision);
  const workspaceId = useAppSelector(getWorkspaceId);
  const loggedInUserType = useGetLoggedInUserType();

  const [createCustomersAPI, createCustomersAPIResponse] =
    useAddCustomersMutation();

  const hasBothDefaultCfasAndDivision = useMemo(() => {
    return hasDefaultCfas && hasDefaultDivision;
  }, []);

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const inputs = useMemo(
    () => [
      {
        key: 'firmName',
        label: `${Strings.FIRM_NAME} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired, nameLenValidation],
        placeholder: 'Enter Firm Name',
      },
      {
        key: 'contactName',
        label: `${Strings.CUSTOMER_NAME} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired, nameLenValidation],
        placeholder: 'Enter Customer Name',
      },
      {
        key: 'mobile',
        label: `${Strings.MOBILE_NUM} *`,
        keyboardType: InputKeyboardType.PHONE,
        prefix: '+91',
        validationRules: [valueRequired, mobileNumberValidate],
        maxLength: 10,
        placeholder: 'Enter Mobile Number',
      },
      {
        key: 'customerCode',
        label: `${Strings.CUSTOMER_CODE} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired],
        placeholder: 'Enter Customer Code',
      },
    ],
    []
  );

  // const {
  //   newCustomerInfo,
  //   errors,
  //   onChangeText,
  //   onValidateError,
  //   onAddCustomerPress,
  //   hasBothDefaultCfasAndDivision,
  //   createCustomersAPIResponse,
  // } = useAddCustomer();

  const [newCustomerInfo, setNewCustomerInfo] = useState({
    firmName: '',
    contactName: '',
    mobile: '',
    customerCode: '',
  });

  const [errors, setErrors] = useState({
    firmName: true,
    contactName: true,
    mobile: true,
    customerCode: true,
  });

  const onChangeText = (text: string, key: string) => {
    setNewCustomerInfo((prev) => ({
      ...prev,
      [key]: text,
    }));
  };

  const onValidateError = (isValid: boolean, key: string) => {
    setErrors((prev) => ({
      ...prev,
      [key]: !isValid,
    }));
  };

  const onAddCustomerPress = () => {
    if (hasBothDefaultCfasAndDivision) {
      const newCustomer = {
        senderWorkspaceId: workspaceId,
        phone: '091' + (newCustomerInfo?.mobile || ''),
        customerDetails: {
          name: newCustomerInfo?.contactName,
          companyName: newCustomerInfo?.firmName,
          telephone: '091' + newCustomerInfo?.mobile,
          customerCode: newCustomerInfo?.customerCode,
        },
      };

      createCustomersAPI({
        sellerWorkspaceId: workspaceId,
        customers: [newCustomer],
      });
    } else {
      //naviagtion to assign-cfa screen
      dispatch(updateNewCustomerData(newCustomerInfo));
      navigation.navigate(ZONOAPPROUTES.ASSIGN_CFA_SCREEN);
    }
  };

  useEffect(() => {
    handleCustomerCreation(
      createCustomersAPIResponse,
      navigation,
      loggedInUserType
    );
  }, [createCustomersAPIResponse]);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={'Add a customer'}
        onCrossPress={onGoBack}
        subHeaderText={subHeaderText}
      />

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
            globalStyles.pV20,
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
              label={` ${item.label} `}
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
              textInputheight={50}
              maxLength={item?.maxLength}
              containerStyle={[
                globalStyles.width100,
                globalStyles.alignSelfCenter,
                globalStyles.height55,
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
                {
                  color: colors['lightTheme'].danger,
                },
              ]}
            />
          ))}
        </View>
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posBottom12,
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
            disabled={
              !newCustomerInfo.contactName ||
              !newCustomerInfo.firmName ||
              !newCustomerInfo.customerCode ||
              !newCustomerInfo.mobile
            }
            isLoading={
              hasBothDefaultCfasAndDivision &&
              createCustomersAPIResponse.isLoading
            }
          />
        </View>
      </View>
    </View>
  );
};
