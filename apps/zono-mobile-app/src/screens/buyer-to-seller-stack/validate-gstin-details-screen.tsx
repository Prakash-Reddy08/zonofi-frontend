import { useEffect, useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import {
  GradientButton,
  HeaderWithSteps,
  SVGS,
  Strings,
  Text,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  ErrorVariants,
  UserAddress,
  dispatch,
  getRefreshToken,
  getToken,
  getUserData,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useBuyerToSellerApiMutation,
  useLazyGetWorkspaceQuery,
  useRegenerateTokenMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty, upperCase } from 'lodash';
import { BuyerToSellerStackNavProps } from '../../navigation';

export const ValidateGSTINDetailsScreen: React.FC<
  BuyerToSellerStackNavProps<'ValidateGSTINDetailsScreen'>
> = ({ navigation, route }) => {
  const { data } = route?.params || {};
  const { firm_name, valid_till, address, gstin_number } = data || {};

  const [buyerToSellerApi, buyerToSellerApiResponse] =
    useBuyerToSellerApiMutation();
  const [regenerateToken, regenerateTokenResponse] =
    useRegenerateTokenMutation();
  const [fetchWorkspaces, fetchWorkspacesResponse] = useLazyGetWorkspaceQuery();

  const workspaceId = useAppSelector(getWorkspaceId) ?? '';
  const uerData = useAppSelector(getUserData);
  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);
  const { firstName, mobile, email } = uerData || {};

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const formatAddress = (address: UserAddress) => {
    if (isEmpty(address)) return '';
    const { flno, bno, bnm, st, loc, dst, stcd, pncd } = address;
    const parts = [flno, bno, bnm, st, loc, dst, stcd].filter((part) => part);
    const addressString = parts.join(', ');

    return `${addressString} ${pncd}`;
  };

  const GSTINDetails = [
    {
      label: Strings.FIRM_NAME,
      value: firm_name ?? 'N.A.',
      isfirst: true,
    },
    {
      label: Strings.ADDRESS,
      value: formatAddress(address) ?? 'N.A',
    },
    {
      label: Strings.VALID_TILL,
      value: valid_till ?? 'N.A.',
    },
    {
      label: Strings.GSTIN_NUMBER,
      value: gstin_number ?? 'N.A.',
      islast: true,
    },
  ];

  const OtherDetails = [
    {
      label: Strings.SELLER_NAME,
      value: firstName ?? 'N.A.',
      isfirst: true,
    },
    {
      label: Strings.ZOTOK_SELLER_CODE,
      value: 'N.A.',
    },
    {
      label: Strings.MOBILE_NUMBER,
      value: `+91${mobile?.slice(3)}` ?? 'N.A.',
    },
    {
      label: Strings.EMAIL_ID,
      value: email ?? 'N.A.',
      islast: true,
    },
  ];

  const allDetailsMapping = [
    {
      key: 0,
      title: Strings.GSTIN_DETAILS,
      data: GSTINDetails,
    },
    {
      key: 1,
      title: upperCase(Strings.OTHER_DETAILS),
      data: OtherDetails,
    },
  ];

  const onConfirmAndContinue = () => {
    buyerToSellerApi({
      sellerWorkspaceId: String(workspaceId),
    });
  };

  useEffect(() => {
    if (buyerToSellerApiResponse.isSuccess) {
      if (token && refreshToken) {
        regenerateToken({
          token: token,
          refreshToken: refreshToken,
        });
      }
    } else if (buyerToSellerApiResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [buyerToSellerApiResponse]);

  useEffect(() => {
    if (regenerateTokenResponse.isSuccess) {
      fetchWorkspaces();
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
        screen: ZONOAPPROUTES.CONTACTS_TO_CUSTOMER_SCREEN,
      });
    }
  }, [regenerateTokenResponse]);

  const isAnyApiLoading = useMemo(
    () =>
      buyerToSellerApiResponse.isLoading ||
      regenerateTokenResponse.isLoading ||
      fetchWorkspacesResponse.isLoading,
    [buyerToSellerApiResponse, regenerateTokenResponse, fetchWorkspacesResponse]
  );

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <HeaderWithSteps
        headerText={Strings.VALIDATE_GSTIN}
        subHeaderText={Strings.CREATE_CAMPAIGN}
        currentStep={1}
        onGoBack={handleGoBack}
        stepsBackgroundColor={colors['lightTheme'].background}
        isUpcomingBackgroundColor={colors['lightTheme'].background}
      />
      <ScrollView
        contentContainerStyle={[globalStyles.pB100]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            globalStyles.alCentJcCenter,
            globalStyles.mT16,
            globalStyles.mH24,
          ]}
        >
          <SVGS.Active width={60} height={63} />
          <Text
            style={[
              globalStyles.ttHovesDemiBold20,
              globalStyles.mT12,
              { color: colors['lightTheme'].black },
            ]}
          >
            {Strings.GSTIN_VALIDATED}
          </Text>

          <Text
            style={[
              globalStyles.ttHovesRegular14,
              globalStyles.mT12,
              globalStyles.mB5,
              globalStyles.textAlignCenter,
              { color: colors['lightTheme'].davysGrey, lineHeight: 18 },
            ]}
          >
            {Strings.CONFIRM_GSTIN_RELATED_DETAILS}
          </Text>
        </View>

        {allDetailsMapping.map((section) => (
          <View
            key={section.key}
            style={[globalStyles.pH24, globalStyles.mT24]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.mB12,
                globalStyles.letterSpaceOne,
                { color: colors.lightTheme.secondaryBlack },
              ]}
            >
              {section.title}
            </Text>
            {section?.data.map((item, index) => (
              <View
                key={index}
                style={[
                  globalStyles.pH16,
                  globalStyles.pB16,
                  item.isfirst && globalStyles.pT24,
                  item.islast && globalStyles.pB24,
                  item.isfirst && globalStyles.borderRdTop12,
                  item.islast && globalStyles.borderRdBottom12,
                  { backgroundColor: colors['lightTheme'].white },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {item.label}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].secondaryTextBlack },
                  ]}
                >
                  {item.value}
                </Text>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft16,
          globalStyles.posRight16,
          globalStyles.posBottom20,
        ]}
      >
        <GradientButton
          onPress={onConfirmAndContinue}
          text={Strings.CONFIRM_AND_CONTINUE}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={false}
          isLoading={isAnyApiLoading}
        />
      </View>
    </View>
  );
};
