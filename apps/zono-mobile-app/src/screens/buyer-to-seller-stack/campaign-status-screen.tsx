import { useEffect, useState } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import {
  Text,
  SVGS,
  colors,
  Strings,
  globalStyles,
  CustomerItemView,
  BuyerToSellerStackNavProps,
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
  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();

  const [campaignStatusData, setCampaignStatusData] = useState<
    AllContactsData[]
  >([]);

  useEffect(() => {
    const getCustomerList = () => {
      fetchCampaignCustomer({
        id: campaignId,
        workspaceId: workspaceId,
        pageNo: 1,
        pageSize: 2000,
        sellerWorkspaceId: workspaceId,
      });
    };
    getCustomerList();
  }, []);

  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (
      campaignCustomersResponse.isSuccess &&
      campaignCustomersResponse.data?.data
    ) {
      const { customers } = campaignCustomersResponse.data?.data;
      const campaignCustomerData = customers.map((customer, index) => {
        let status = '';
        if (customer.metric?.MESSAGE_SENT) {
          status = 'send';
        } else if (!customer.metric?.MESSAGE_SENT) {
          status = 'failed';
        } else {
          status = 'sending';
        }

        return {
          id: customer.inviteId,
          phone: customer.phoneNumber || '',
          customerDetails: {
            name: customer.firstName || '',
            telephone: customer.phoneNumber || '',
            companyName: customer.firmName || '',
            status: status,
            customerCode: customer.customerCode || '',
          },
        };
      });
      setCampaignStatusData(campaignCustomerData);
    }
  }, [campaignCustomersResponse]);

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
          contentContainerStyle={[globalStyles.pB50]}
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
          {campaignStatusData?.map((item, index) => {
            return (
              <View key={index}>
                <CustomerItemView
                  item={item}
                  index={index}
                  isDisabled={true}
                  datalength={campaignStatusData?.length}
                  showStatus
                />
              </View>
            );
          })}
        </ScrollView>
      </View>
    </>
  );
};
