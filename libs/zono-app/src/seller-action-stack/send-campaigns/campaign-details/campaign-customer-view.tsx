import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList } from 'react-native';
import {
  AllContactsData,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCampaignCustomersQuery,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../helpers';
import { mapStatusValue } from './map-metric-status';
import { CustomerItemView } from '../../../buyer-to-seller-stack';
import { colors, globalStyles } from '../../../styles';
import { isEmpty } from 'lodash';

interface CampaignCustomerViewInterface {
  campaignId: string;
  selectedHeaderOptionId: number;
}
export const CampaignCustomerView: React.FC<CampaignCustomerViewInterface> = ({
  campaignId,
  selectedHeaderOptionId,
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
              status: mapStatusValue(metric),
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

  const ListEmptyComponent = () => <></>;
  const handleEndReached = () => {
    if (!isEmpty(campaignCustomersResponse.data?.data?.customers)) {
      nextPage();
    }
  };

  return (
    <FlatList
      data={campaignCustomerData}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item, index }) => (
        <CustomerItemView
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
