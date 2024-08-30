import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  AnimatedTextInput,
  AnimatedTextInputRef,
  BottomSheetModalWrapper,
  colors,
  Divider,
  globalStyles,
  InputKeyboardType,
  mobileNumberValidate,
  Strings,
  Text,
  valueRequired,
} from '@zonofi/zono-app';
import { upperCase } from 'lodash';
import { Ref, forwardRef, useCallback, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface AddCustomerModalProps {
  onLeftPress: () => void;
  onBackdropPress: () => void;
  onRightPress: () => void;
  loading?: boolean;
  onSelectCfaPress?: () => void;
}

export const AddCustomerModal = forwardRef(
  (props: AddCustomerModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      onLeftPress,
      onBackdropPress,
      onRightPress,
      loading = false,
      onSelectCfaPress,
    } = props;
    const inputRef = useRef<AnimatedTextInputRef>();
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const snapPoints = useMemo(() => ['95%'], []);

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

    const inputs = useMemo(
      () => [
        {
          key: 'firmName',
          label: `${Strings.FIRM_NAME} *`,
          keyboardType: InputKeyboardType.TEXT,
          validationRules: [valueRequired],
        },
        {
          key: 'contactName',
          label: `${Strings.CUSTOMER_NAME} *`,
          keyboardType: InputKeyboardType.TEXT,
          validationRules: [valueRequired],
        },
        {
          key: 'mobile',
          label: `${Strings.MOBILE_NUM} *`,
          keyboardType: InputKeyboardType.PHONE,
          prefix: '+91',
          validationRules: [valueRequired, mobileNumberValidate],
          maxLength: 10,
        },
        {
          key: 'customerCode',
          label: `${Strings.CUSTOMER_CODE} *`,
          keyboardType: InputKeyboardType.TEXT,
          validationRules: [valueRequired],
        },
      ],
      []
    );

    const onChangeText = useCallback((text: string, key: string) => {
      setNewCustomerInfo((prev) => ({
        ...prev,
        [key]: text,
      }));
    }, []);

    const onValidateError = (isValid: boolean, key: string) => {
      setErrors((prev) => ({
        ...prev,
        [key]: !isValid,
      }));
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        enablePanDownToClose={false}
        handleIndicatorStyle={{
          width: 100,
          backgroundColor: colors['lightTheme'].silverSand,
        }}
      >
        <BottomSheetView
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View
            style={[
              globalStyles.pH20,
              globalStyles.pB20,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <View
              style={[
                globalStyles.flexRowAlStartJcSpaceBetn,
                globalStyles.mT10,
              ]}
            >
              <TouchableOpacity activeOpacity={0.7} onPress={onLeftPress}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.CLOSE}
                </Text>
              </TouchableOpacity>
              <View style={[globalStyles.centerItem]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold18,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {'Add a Customer'}
                </Text>
              </View>
              {loading ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors['lightTheme'].brandiesBlue}
                  style={[globalStyles.mR10]}
                />
              ) : (
                <TouchableOpacity activeOpacity={0.7} onPress={onRightPress}>
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {Strings.DONE}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
          <Divider
            style={[
              globalStyles.divider,
              { backgroundColor: colors['lightTheme'].grey25Opacity },
            ]}
          />
          <View style={[globalStyles.p16]}>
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
                globalStyles.pH16,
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
                  value={newCustomerInfo[item.key]}
                  label={` ${item.label} `}
                  onChangeText={(text) => {
                    onChangeText(text, item.key);
                  }}
                  onValidate={(isValid) => {
                    if (isValid === errors[item.key]) {
                      onValidateError(isValid, item.key);
                    }
                  }}
                  textInputheight={50}
                  maxLength={item?.maxLength}
                  containerStyle={[
                    globalStyles.width100,
                    globalStyles.alignSelfCenter,
                    globalStyles.height50,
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
                  bordercolor={colors['lightTheme'].textSecondary}
                  labeltextColor={colors['lightTheme'].textSecondary}
                  textFontStyle={globalStyles.ttHovesMedium16}
                  displayErrorTop={globalStyles.mT3}
                />
              ))}
            </View>

            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.mB10,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {'ASSIGN CFA / DIVISION'}
            </Text>

            <TouchableOpacity
              onPress={onSelectCfaPress}
              activeOpacity={0.7}
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.p16,
                globalStyles.borderRd12,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <View style={[globalStyles.flexRowAlCenter]}>
                <View
                  style={[
                    globalStyles.borderRd50,
                    globalStyles.alCentJcCenter,
                    {
                      width: 24,
                      height: 24,
                      backgroundColor: colors['lightTheme'].brandiesBlue,
                    },
                  ]}
                >
                  <Icon
                    type={'feather'}
                    name={'plus'}
                    size={18}
                    color={colors['lightTheme'].white}
                  />
                </View>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    globalStyles.mL8,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {'Select CFA'}
                </Text>
              </View>

              <Icon
                type={'feather'}
                name={'chevron-right'}
                size={28}
                color={colors['lightTheme'].textSecondaryGRey}
              />
            </TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
