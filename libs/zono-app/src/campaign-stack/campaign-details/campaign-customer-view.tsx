import { useEffect, useMemo, useState } from 'react';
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
import { Strings } from '../../constants';
import { usePagination } from '../../helpers';
import { ChipsFilterView } from '../../common';
import { colors, globalStyles } from '../../styles';
import { mapStatusValue } from './map-metric-status';
import { CampaignStatusMap, ChipItem } from '../../types';
import { CampaignEmptyView } from './campaign-empty-view';
import { SearchOrStatsCard } from './search-or-stats-card';
import { CustomerItemView } from '../../buyer-to-seller-stack';
import { CampaignCustomerLoader } from './campiagn-customer-loader';

interface CampaignCustomerViewInterface {
  campaignId: string;
  selectedHeaderOptionId: number;
  isPublished?: boolean;
  totalCustomer?: number;
}

export const CampaignCustomerView: React.FC<CampaignCustomerViewInterface> = ({
  campaignId,
  selectedHeaderOptionId,
  isPublished,
  totalCustomer,
}) => {
  const [campaignCustomerData, setCampaignCustomerData] = useState<
    AllContactsData[]
  >([]);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>(undefined);
  const [customerStatsFilter, setCustomerStatsFilter] = useState<ChipItem[]>(
    []
  );
  const [selectedStatsIds, setSelectedStatusIds] = useState<string[]>(['']);
  const [showSearch, setShowSearch] = useState<boolean>(false);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);

  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  useEffect(() => {
    resetPageNo();
  }, [selectedStatsIds, searchKey?.length === 0]);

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
  }, [campaignId, selectedStatsIds, pageNo, searchKey]);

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

      const updateCustomerData = () => {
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
      };

      if (searchKey && searchKey.length > 2) {
        updateCustomerData();
      } else {
        updateCustomerData();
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
                  value: mappedStatus ?? 'Failed',
                });
              });
            }
            return acc;
          },
          [] as ChipItem[]
        );

        setCustomerStatsFilter([
          { id: '', value: 'All' },
          ...customerChipItems,
        ]);
      }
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
    setShowSearch(false);
  };

  const chiptItemValue = useMemo(() => {
    return customerStatsFilter?.filter(
      (chipItem) => selectedStatsIds[0] === chipItem?.id
    )[0]?.value;
  }, [selectedStatsIds]);

  const onSearchPress = () => setShowSearch(!showSearch);

  return (
    <View>
      <ChipsFilterView
        selectedIds={selectedStatsIds}
        onPress={handleChipPress}
        chipsList={customerStatsFilter}
      />
      <View style={[globalStyles.mH16, { elevation: 3 }]}>
        {campaignCustomerData?.length > 0 && (
          <SearchOrStatsCard
            showSearch={showSearch}
            onSearchPress={onSearchPress}
            campaignCustomerDataLength={campaignCustomerData?.length}
            selectedStatsIds={selectedStatsIds}
            totalCustomer={totalCustomer}
            chiptItemValue={chiptItemValue}
            isloading={campaignCustomersResponse?.isLoading || config.loading}
          />
        )}
        {pageNo == 1 && config.loading ? (
          <CampaignCustomerLoader
            containerStyle={
              campaignCustomerData?.length === 0
                ? globalStyles.borderRdTop12
                : {}
            }
          />
        ) : (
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
              />
            )}
            keyboardShouldPersistTaps={'handled'}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[globalStyles.pB50]}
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
        )}
      </View>
    </View>
  );
};
