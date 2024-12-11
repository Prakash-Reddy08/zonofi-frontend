import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList } from 'react-native';
import {
  AllContactsData,
  ListInputItemOptions,
  getAppliedFilters,
  getSearchKey,
  getSelectedFilterIds,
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

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const getSelectedIds = (key: string) =>
    getSelectedFilterIds(appliedFilters, key);

  useEffect(() => {
    resetPageNo();
  }, []);

  useEffect(() => {
    if (campaignId && selectedHeaderOptionId === 1) {
      const stats = getSelectedIds(ListInputItemOptions.messageStatus)?.join(
        ','
      );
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
      campaignCustomersResponse.isSuccess &&
      campaignCustomersResponse.data?.data?.customers
    ) {
      setCampaignCustomerData((prevData) => {
        const customerData =
          campaignCustomersResponse.data?.data?.customers.map((customer) => {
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
          });

        if (pageNo === 1) {
          return customerData ?? [];
        } else {
          return [...prevData, ...(customerData ?? [])];
        }
      });
    }
  }, [campaignCustomersResponse]);

  useEffect(() => {
    paginate(
      campaignCustomersResponse,
      campaignCustomersResponse.data?.data,
      () => {}
    );
  }, [campaignCustomersResponse]);

  const ListEmptyComponent = () => <></>;
  const handleEndReached = () => {
    if (!isEmpty(campaignCustomersResponse.data?.data)) {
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
          isLoading={pageNo === 1 && config.loading}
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
