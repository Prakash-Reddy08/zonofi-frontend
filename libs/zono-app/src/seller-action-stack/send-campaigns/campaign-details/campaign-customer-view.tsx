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
import { ChipsFilterView } from '../../../common';
import { CampaignStatusMap, ChipItem } from '../../../types';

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
  const [selectedStatsIds, setSelectedStatusIds] = useState<string[]>(['']);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);

  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  useEffect(() => {
    resetPageNo();
  }, [selectedStatsIds]);

  useEffect(() => {
    if (campaignId && selectedHeaderOptionId === 1) {
      const stats = selectedStatsIds[0];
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
  }, [pageNo, campaignId, selectedHeaderOptionId, selectedStatsIds]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !campaignCustomersResponse.isFetching &&
      campaignCustomersResponse.data?.data?.customers
    ) {
      const currentPageNo = campaignCustomersResponse?.originalArgs?.pageNo;
      const filterData = campaignCustomersResponse.data?.data?.filter;
      const customers = campaignCustomersResponse.data?.data?.customers;
      const customerData = customers.map((customer) => {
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
      });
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

      const customerChipItems: ChipItem[] = filterData.reduce(
        (acc, filterItem) => {
          if (filterItem.type === 'status') {
            filterItem.options.forEach((option) => {
              const mappedStatus =
                CampaignStatusMap[
                  option.name as keyof typeof CampaignStatusMap
                ];

              acc.push({
                id: option.name,
                value: mappedStatus || 'Failed',
              });
            });
          }
          return acc;
        },
        [] as ChipItem[]
      );

      setCustomerStatsFilter([{ id: '', value: 'All' }, ...customerChipItems]);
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

  const handleChipPress = (item: ChipItem) => {
    setSelectedStatusIds([item.id]);
  };

  if (pageNo == 1 && config.loading) {
    return <CampaignCustomerLoader />;
  }

  return (
    <View>
      <ChipsFilterView
        selectedIds={selectedStatsIds}
        onPress={handleChipPress}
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
