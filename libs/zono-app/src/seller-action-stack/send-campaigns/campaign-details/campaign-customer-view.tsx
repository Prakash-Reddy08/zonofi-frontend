import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import {
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  AllContactsData,
  getSelectedPrincipalAccount,
  useLazyGetCampaignCustomersQuery,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { Strings } from '../../../constants';
import { usePagination } from '../../../helpers';
import { mapStatusValue } from './map-metric-status';
import { colors, globalStyles } from '../../../styles';
import { CampaignEmptyView } from './campaign-empty-view';
import { CustomerItemView } from '../../../buyer-to-seller-stack';
import { CampaignCustomerLoader } from './campiagn-customer-loader';
import { ChipsFilterView } from 'libs/zono-app/src/common';
import { CampaignStatusMap, ChipItem } from 'libs/zono-app/src/types';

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
  const [customerStatsFilter, setCustomerStatsFilter] = useState<ChipItem[]>(
    []
  );
  const [selectedStatsIds, setSelectedStatusIds] = useState([
    { id: '', value: 'All' },
  ]);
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

      const customerChipItems =
        campaignCustomersResponse.data?.data?.customers?.reduce(
          (acc, customer) => {
            if (customer.metric && typeof customer.metric === 'object') {
              Object.keys(customer.metric).forEach((key) => {
                const mappedStatus =
                  CampaignStatusMap[key as keyof typeof CampaignStatusMap];
                if (mappedStatus) {
                  acc.push({
                    id: key,
                    value: mappedStatus,
                  });
                } else {
                  acc.push({
                    id: key,
                    value: 'Failed',
                  });
                }
              });
            }
            return acc;
          },
          [] as ChipItem[]
        );
      const updatedChipItems = [{ id: '', value: 'All' }, ...customerChipItems];

      setCustomerStatsFilter(updatedChipItems);
      setCustomerStatsFilter(customerChipItems);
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

  if (pageNo == 1 && config.loading) {
    return <CampaignCustomerLoader />;
  }

  return (
    <View>
      <ChipsFilterView
        selectedIds={selectedStatsIds}
        onPress={(item) => {}}
        chipsList={customerStatsFilter}
      />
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
        ListEmptyComponent={() => (
          <CampaignEmptyView title={Strings.NO_CUSTOMERS_ADDED} />
        )}
      />
    </View>
  );
};
