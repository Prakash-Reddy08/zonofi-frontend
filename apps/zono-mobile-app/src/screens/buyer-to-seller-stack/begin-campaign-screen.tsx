import { useEffect, useRef, useState } from 'react';
import { Keyboard, Image, View } from 'react-native';
import {
  Text,
  SVGS,
  PNGS,
  colors,
  Strings,
  globalStyles,
  ZONOAPPROUTES,
  GradientButton,
  HeaderWithSteps,
  AnimatedTextInput,
  InputKeyboardType,
  AnimatedTextInputRef,
  BuyerToSellerStackNavProps,
} from '@zonofi/zono-app';
import {
  dispatch,
  getWorkspaces,
  useAppSelector,
  getWorkspaceId,
  updateHeaderSteps,
  useLazyValidateGstInQuery,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const IMAGE_SIZE = 198;
const steps = [
  { id: 1, label: 'Seller Account' },
  { id: 2, label: 'Add Customers' },
  { id: 3, label: 'Campaign' },
  { id: 4, label: 'Add Products' },
  { id: 5, label: 'Review' },
];

export const BeginCampaignScreen: React.FC<
  BuyerToSellerStackNavProps<'BeginCampaignScreen'>
> = ({ navigation }) => {
  const inputRef = useRef<AnimatedTextInputRef>();
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const workspaceInfo = useAppSelector(getWorkspaces);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const businessDetails = workspaceInfo[0]?.businessDetails;

  const [validateGstInApi, validateGstInApiReponse] =
    useLazyValidateGstInQuery();

  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [state, setState] = useState({
    gstNumber: '',
    errorMessage: '',
  });

  useEffect(() => {
    dispatch(updateHeaderSteps(steps));
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const onValidateGSTPress = () => {
    if (!isEmpty(state.gstNumber) && state.gstNumber.trim().length === 15) {
      validateGstInApi({
        gstNumber: state.gstNumber.trim(),
        sellerWorkspaceId,
      });
    } else {
      setState((prevState) => ({
        ...prevState,
        errorMessage: Strings.ENTER_VALID_GSTIN,
      }));
    }
  };

  useEffect(() => {
    // Pre-fill GSTIN from businessDetails if available
    if (!isEmpty(businessDetails) && !isEmpty(businessDetails.gstin)) {
      setState((prevState) => ({
        ...prevState,
        errorMessage: '',
        gstNumber: businessDetails.gstin,
      }));
    }
  }, [workspaceInfo]);

  useEffect(() => {
    if (validateGstInApiReponse.isSuccess && validateGstInApiReponse.data) {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
        screen: ZONOAPPROUTES.VALIDATE_GSTIN_DETAILS_SCREEN,
        params: {
          data: validateGstInApiReponse.data,
        },
      });
    }
    if (validateGstInApiReponse.isError) {
      setState((prevState) => ({
        ...prevState,
        //@ts-ignore
        errorMessage: validateGstInApiReponse.error.data?.message?.message,
      }));
    }
  }, [validateGstInApiReponse]);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <HeaderWithSteps
        headerText={Strings.CREATE_CAMPAIGN}
        currentStep={1}
        onCrossPress={handleGoBack}
      />
      <KeyboardAwareScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        extraScrollHeight={keyboardVisible ? 170 : 0}
        enableAutomaticScroll={true}
      >
        <View style={[globalStyles.alCentJcCenter, globalStyles.mT32]}>
          <Image
            source={PNGS.CampaignAnnouncement}
            style={{ width: IMAGE_SIZE, height: IMAGE_SIZE }}
          />
          <Text
            style={[
              globalStyles.ttHovesBold24,
              globalStyles.textAlignCenter,
              globalStyles.mT24,
              { color: colors['lightTheme'].black },
            ]}
          >
            {Strings.START_WITH_CAMPAIGN}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              globalStyles.textAlignCenter,
              globalStyles.mT12,
              globalStyles.mB40,
              { color: colors['lightTheme'].red70Opacity, lineHeight: 20 },
            ]}
          >
            {Strings.REGISTER_AS_SELLER_WITH_GSTIN}
          </Text>
        </View>

        <View style={[globalStyles.mH32]}>
          <AnimatedTextInput
            //@ts-ignore
            ref={inputRef}
            editable={true}
            value={state.gstNumber}
            label={` GSTIN `}
            onChangeText={(text) => {
              setState((prevState) => ({
                ...prevState,
                errorMessage: '',
                gstNumber: text,
              }));
            }}
            textInputheight={47}
            containerStyle={[
              globalStyles.width100,
              globalStyles.height47,
              !!state.errorMessage && globalStyles.mB5,
            ]}
            keyboardType={InputKeyboardType.TEXT}
            labelText={globalStyles.ttHovesMedium15.fontFamily}
            bordercolor={
              state.errorMessage
                ? colors['lightTheme'].red70Opacity
                : colors['lightTheme'].textSecondary
            }
            labeltextColor={
              state.errorMessage
                ? colors['lightTheme'].red70Opacity
                : colors['lightTheme'].textSecondary
            }
            textFontStyle={globalStyles.ttHovesMedium16}
            autofocus={false}
            requireCount
            maxLength={15}
          />
          {state.errorMessage && (
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].red70Opacity },
              ]}
            >
              {state.errorMessage}
            </Text>
          )}
          <View
            style={[
              globalStyles.borderWidth1,
              globalStyles.p8,
              globalStyles.borderRd6,
              globalStyles.flexRowAlCenter,
              globalStyles.mT12,
              {
                borderColor: colors['lightTheme'].powderBlue,
                backgroundColor: colors['lightTheme'].lightIceBlue,
              },
            ]}
          >
            <SVGS.InfoIconBlue width={22} height={22} />
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                globalStyles.mL10,
                { color: colors['lightTheme'].royalBlue },
              ]}
            >
              {Strings.USE_GSTIN_TO_FETCH_INFORMATION}
            </Text>
          </View>
        </View>
      </KeyboardAwareScrollView>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft16,
          globalStyles.posRight16,
          globalStyles.posBottom12,
        ]}
      >
        <GradientButton
          onPress={onValidateGSTPress}
          text={Strings.VALIDATE_GSTIN}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={false}
          isLoading={validateGstInApiReponse.isLoading}
        />
      </View>
    </View>
  );
};
