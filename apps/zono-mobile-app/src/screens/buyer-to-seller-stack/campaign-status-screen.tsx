import { useEffect, useState } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import {
  Text,
  SVGS,
  colors,
  Strings,
  globalStyles,
  ZONOAPPROUTES,
  GradientButton,
  CustomerItemView,
  BuyerToSellerStackNavProps,
  mapStatusValue,
} from '@zonofi/zono-app';
import {
  getWorkspaceId,
  useAppSelector,
  AllContactsData,
  useLazyGetCampaignCustomersQuery,
} from '@zonofi/seller-rtk-store';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const CampaignStatusScreen: React.FC<
  BuyerToSellerStackNavProps<'CampaignStatusScreen'>
> = ({ navigation, route }) => {
  const { id: campaignId } = route?.params ?? {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const insets = useSafeAreaInsets();

  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();

  const [campaignStatusData, setCampaignStatusData] = useState<
    AllContactsData[]
  >([]);
  const [fetchCount, setFetchCount] = useState(0);

  useEffect(() => {
    getCustomerList();
  }, []);

  useEffect(() => {
    if (
      campaignCustomersResponse.isSuccess &&
      campaignCustomersResponse.data?.data
    ) {
      const { customers } = campaignCustomersResponse.data?.data ?? [];
      const hasMetricsData = customers.some((customer) => customer?.metric);

      if (!hasMetricsData && fetchCount < 5) {
        setTimeout(() => {
          getCustomerList();
        }, 5000);
      }

      const campaignCustomerData = customers.map((customer) => {
        const {
          inviteId,
          customerCode,
          firmName,
          firstName,
          phoneNumber,
          metric,
        } = customer;

        return {
          id: inviteId,
          phone: phoneNumber || '',
          customerDetails: {
            name: firstName || '',
            telephone: phoneNumber || '',
            companyName: firmName || '',
            status: mapStatusValue(metric),
            customerCode: customerCode || '',
            isActive: true,
          },
        };
      });

      setCampaignStatusData(campaignCustomerData);
    }
  }, [campaignCustomersResponse]);

  const getCustomerList = () => {
    if (fetchCount < 5) {
      fetchCampaignCustomer({
        id: campaignId,
        workspaceId: workspaceId,
        pageNo: 1,
        pageSize: 2000,
        sellerWorkspaceId: workspaceId,
      });
      setFetchCount((prev) => prev + 1);
    }
  };

  const onFullCampaignPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
      params: {
        id: campaignId,
        fromScreen: ZONOAPPROUTES.CAMPAIGN_STATUS_SCREEN,
      },
    });
  };

  return (
    <>
      <StatusBar backgroundColor={colors['lightTheme'].background} />
      <View
        style={[
          globalStyles.flex1,
          {
            backgroundColor: colors['lightTheme'].background,
            marginTop: insets.top,
          },
        ]}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[globalStyles.pB100]}
        >
          <View style={[globalStyles.alCentJcCenter, globalStyles.mT36]}>
            <SVGS.VerifiedGreen />
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.textAlignCenter,
                globalStyles.mT8,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.CAMPAIGN_SENT_SUCCESS}
            </Text>
          </View>
          <View style={[globalStyles.mH24, globalStyles.mT24]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.mB12,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.CAMPAIGN_STATUS}
            </Text>
          </View>
          {campaignStatusData?.map((item, index) => (
            <View key={index}>
              <CustomerItemView
                item={item}
                index={index}
                isDisabled={true}
                datalength={campaignStatusData?.length}
                showStatus
                containerStyle={{ elevation: 2, marginHorizontal: 16 }}
              />
            </View>
          ))}
        </ScrollView>
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posBottom12,
            globalStyles.posLeft60,
            globalStyles.posRight60,
          ]}
        >
          <GradientButton
            onPress={onFullCampaignPress}
            text={Strings.VIEW_CAMPIAGN_STATUS}
            gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
            disabled={false}
            isLoading={false}
          />
        </View>
      </View>
    </>
  );
};
