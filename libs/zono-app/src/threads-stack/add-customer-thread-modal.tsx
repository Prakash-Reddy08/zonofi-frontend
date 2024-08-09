import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref } from 'react';
import { AnimatedTextInput, BottomSheetModalWrapper } from '../common';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { colors, globalStyles } from '../styles';
import { Strings, ZONOAPPROUTES } from '../constants';
import { Text, TouchableOpacity } from 'react-native';
import { View } from 'react-native';
import {
  AnimatedTextInputRef,
  ErrorVariants,
  InputKeyboardType,
} from '../types';
import {
  dispatch,
  getWorkspaceId,
  showToast,
  store,
  updateCurrentChannel,
  useCreateCustomerThreadMutation,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { mobileNumberValidate, valueRequired } from '../helpers';
import { ActivityIndicator } from 'react-native';

interface Props {
  navigation: any;
}
export const AddCustomerThreadModal = React.forwardRef(
  (props: Props, ref: Ref<BottomSheetModal>) => {
    const { navigation } = props;
    // modal related props
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    // const activeOffsetX = [-999, 999];
    const activeOffsetY = [-50, 50];
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const scrollViewRef = React.useRef<KeyboardAwareScrollView>(null);
    const inputRef = React.useRef<AnimatedTextInputRef>();
    const [createCustomerThread, createCustomerThreadRes] =
      useCreateCustomerThreadMutation();
    const [getChannelDetails] = useLazyGetChannelDetailsQuery();
    const workspaceId = getWorkspaceId(store.getState());
    const [newCustomerInfo, setNewCustomerInfo] = React.useState({
      firmName: '',
      contactName: '',
      mobile: '',
      customerCode: '',
    });

    const onClearNewCustomerFields = () => {
      setNewCustomerInfo({
        firmName: '',
        contactName: '',
        mobile: '',
        customerCode: '',
      });
      setErrors({
        firmName: true,
        contactName: true,
        mobile: true,
        customerCode: true,
      });
    };

    const [errors, setErrors] = React.useState({
      firmName: true,
      contactName: true,
      mobile: true,
      customerCode: true,
    });
    const isAnyFieldInValid = React.useMemo(
      () => Object.values(errors).some((error) => error),
      [errors]
    );

    const onCloseModal = () => {
      onClearNewCustomerFields();
      ref?.current?.dismiss();
    };

    const inputs = React.useMemo(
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

    const onChangeText = React.useCallback((text: string, key: string) => {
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

    const onPressAddCustomer = React.useCallback(() => {
      createCustomerThread({
        workspaceId: workspaceId,
        body: [
          {
            phone: '091' + newCustomerInfo.mobile,
            isActive: true,
            senderWorkspaceId: workspaceId,
            customerDetails: {
              name: newCustomerInfo.contactName,
              companyName: newCustomerInfo.firmName,
              distributorCode: newCustomerInfo.customerCode,
            },
          },
        ],
      });
    }, [newCustomerInfo, workspaceId]);

    const actions = React.useMemo(
      () => [
        {
          color: colors['lightTheme'].primaryTextBlack,
          background: colors['lightTheme'].grayishblue,
          text: Strings.CANCEL,
          onPress: onCloseModal,
        },
        {
          color: isAnyFieldInValid
            ? colors['lightTheme'].primaryTextBlack
            : colors['lightTheme'].white,
          background: isAnyFieldInValid
            ? colors['lightTheme'].grayishblue
            : colors['lightTheme'].black,
          text: Strings.ADD_CUSTOMER,
          onPress: onPressAddCustomer,
          isLoading: createCustomerThreadRes.isLoading,
          isDisabled: createCustomerThreadRes.isLoading || isAnyFieldInValid,
        },
      ],
      [createCustomerThreadRes, isAnyFieldInValid, onPressAddCustomer]
    );

    React.useEffect(() => {
      if (createCustomerThreadRes.isSuccess && createCustomerThreadRes.data) {
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.ADD_USER_SUCCESS_TEXT,
            responseStatus: '',
            type: ErrorVariants.SUCCESS,
          })
        );
        onCloseModal();
        const threadId = createCustomerThreadRes.data?.[0]?.customerThread?.id;
        dispatch(updateCurrentChannel(threadId));
        getChannelDetails({
          channelId: threadId,
          workspaceId,
          sellerWorkspaceId: workspaceId,
        }).then(() => {
          navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
            screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
          });
        });
      }

      if (createCustomerThreadRes.isError) {
        onCloseModal();
        dispatch(
          showToast({
            canDisplay: true,
            message: createCustomerThreadRes.error?.data?.message as string,
            responseStatus: '',
            type: ErrorVariants.DANGER,
          })
        );
      }
    }, [createCustomerThreadRes]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        index={0}
        hasBlur={true}
        enablePanDownToClose={false}
        onBackAction={() => true}
      >
        <KeyboardAwareScrollView
          ref={scrollViewRef}
          keyboardShouldPersistTaps={'handled'}
          enableOnAndroid={true}
        >
          <BottomSheetView
            onLayout={handleContentLayout}
            style={[
              globalStyles.flex1,
              globalStyles.alignItemsCenter,
              globalStyles.flexColJcSpaceBetn,
              globalStyles.gap28,
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold18,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {Strings.ADD_A_CUSTOMER}
            </Text>
            <View>
              {inputs.map((item) => (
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
                  maxLength={item?.maxLength}
                  containerStyle={[
                    globalStyles.width86,
                    globalStyles.mB20,
                    globalStyles.alignSelfCenter,
                  ]}
                  keyboardType={item.keyboardType}
                  displayError={true}
                  prefix={item?.prefix || ''}
                  validationRules={item.validationRules}
                />
              ))}
            </View>
            <View
              style={[
                globalStyles.flexRow,
                globalStyles.gap16,
                globalStyles.width86,
              ]}
            >
              {actions.map((item, index) => (
                <TouchableOpacity
                  disabled={item.isDisabled}
                  key={index}
                  style={[
                    globalStyles.flex1,
                    globalStyles.pV16,
                    globalStyles.borderRd12,
                    { backgroundColor: item.background },
                  ]}
                  onPress={item.onPress}
                >
                  {item?.isLoading ? (
                    <ActivityIndicator color={colors['lightTheme'].white} />
                  ) : (
                    <Text
                      style={[
                        globalStyles.ttHovesDemiBold16,
                        globalStyles.textAlignCenter,
                        { color: item.color },
                      ]}
                    >
                      {item.text}
                    </Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </BottomSheetView>
        </KeyboardAwareScrollView>
      </BottomSheetModalWrapper>
    );
  }
);
