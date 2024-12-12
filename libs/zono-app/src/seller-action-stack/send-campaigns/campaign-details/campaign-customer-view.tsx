import { useEffect, useState } from 'react';
import { View, ActivityIndicator, FlatList } from 'react-native';
import {
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  AllContactsData,
  getSelectedPrincipalAccount,
  useLazyGetCampaignCustomersQuery,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../helpers';
import { mapStatusValue } from './map-metric-status';
import { CustomerItemView } from '../../../buyer-to-seller-stack';
import { colors, globalStyles } from '../../../styles';
import { isEmpty } from 'lodash';
import { ACTUAL_HEIGHT, Strings } from '../../../constants';
import { Text } from '../../../common';
import { CampaignCustomerLoader } from './campiagn-customer-loader';

interface CampaignCustomerViewInterface {
  campaignId: string;
  selectedHeaderOptionId: number;
  isPublished?: boolean;
}
export const CampaignCustomerView: React.FC<CampaignCustomerViewInterface> = ({
  campaignId,
  selectedHeaderOptionId,
  isPublished,
}) => {
  const [campaignCustomerData, setCampaignCustomerData] = useState<
    AllContactsData[]
  >([]);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>(undefined);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);

  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  useEffect(() => {
    resetPageNo();
  }, []);

  useEffect(() => {
    if (campaignId && selectedHeaderOptionId === 1) {
      const stats = '';
      fetchCampaignCustomer({
        id: campaignId,
        ...(searchKey ? { searchKey } : {}),
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: 20,
        ...(stats ? { stats } : {}),
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      });
    }
  }, [campaignId, selectedHeaderOptionId]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !campaignCustomersResponse.isFetching &&
      campaignCustomersResponse.data?.data?.customers
    ) {
      const currentPageNo = campaignCustomersResponse?.originalArgs?.pageNo;
      const customerData = campaignCustomersResponse.data?.data?.customers.map(
        (customer) => {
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
              status: isPublished ? mapStatusValue(metric) : '',
              customerCode: customerCode || '',
            },
          };
        }
      );
      setCampaignCustomerData((prevData) => {
        if (currentPageNo === 1) {
          return customerData ?? [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [...prevData, ...(customerData ?? [])];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [campaignCustomersResponse, config]);

  useEffect(() => {
    paginate(
      campaignCustomersResponse,
      campaignCustomersResponse.data?.data?.customers,
      () => {}
    );
  }, [campaignCustomersResponse]);

  const handleEndReached = () => {
    if (!isEmpty(campaignCustomersResponse.data?.data?.customers)) {
      nextPage();
    }
  };

  const ListEmptyComponent = () => (
    <View
      style={[
        globalStyles.mH16,
        globalStyles.borderRd12,
        globalStyles.alCentJcCenter,
        {
          backgroundColor: colors['lightTheme'].white,
          height: ACTUAL_HEIGHT * 0.75,
          elevation: 2,
        },
      ]}
    >
      <View style={[globalStyles.p16]}>
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].black },
          ]}
        >
          {Strings.NO_CUSTOMERS_ADDED}
        </Text>
      </View>
    </View>
  );

  if (pageNo == 1 && config.loading) {
    return <CampaignCustomerLoader />;
  }

  return (
    <FlatList
      data={campaignCustomerData}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item, index }) => (
        <CustomerItemView
          key={index}
          item={item}
          index={index}
          isDisabled={true}
          datalength={campaignCustomerData?.length}
          showStatus
          containerStyle={{ elevation: 3 }}
        />
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[globalStyles.mT16, globalStyles.pB50]}
      onEndReachedThreshold={0.5}
      onEndReached={handleEndReached}
      ListFooterComponent={
        config.paginatedLoading ? (
          <ActivityIndicator
            size={'large'}
            color={colors['lightTheme'].black}
          />
        ) : null
      }
      ListEmptyComponent={() => <ListEmptyComponent />}
    />
  );
};
