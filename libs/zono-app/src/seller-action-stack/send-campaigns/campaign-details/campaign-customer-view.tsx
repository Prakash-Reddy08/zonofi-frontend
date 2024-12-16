import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  View,
} from 'react-native';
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
import { getMetricValue, usePagination } from '../../../helpers';
import { AnimatedSearchBar, ChipsFilterView, Text } from '../../../common';
import { mapStatusValue } from './map-metric-status';
import { colors, globalStyles } from '../../../styles';
import { CampaignEmptyView } from './campaign-empty-view';
import { CampaignStatusMap, ChipItem } from '../../../types';
import { CustomerItemView } from '../../../buyer-to-seller-stack';
import { CampaignCustomerLoader } from './campiagn-customer-loader';
import { SVGS } from 'libs/zono-app/src/assets';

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
  }, [searchKey]);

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
  }, [pageNo, searchKey, campaignId, selectedHeaderOptionId, selectedStatsIds]);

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
  }, [campaignCustomersResponse, config, searchKey]);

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
    resetPageNo();
    setShowSearch(false);
  };

  const chiptItem = useMemo(() => {
    return customerStatsFilter?.filter(
      (chipItem) => selectedStatsIds[0] === chipItem?.id
    )[0]?.value;
  }, [selectedStatsIds]);

  const onSearchPress = () => setShowSearch(!showSearch);

  const isloading = true;
  // pageNo == 1 && config.loading
  return (
    <View>
      <ChipsFilterView
        selectedIds={selectedStatsIds}
        onPress={handleChipPress}
        chipsList={customerStatsFilter}
      />
      <View style={[globalStyles.mH16, { elevation: 3 }]}>
        {campaignCustomerData?.length > 0 &&
          (showSearch ? (
            <AnimatedSearchBar
              placeholder={'Search Customer'}
              showSearchIcon
              iconColor={colors['lightTheme'].secondaryBlack}
              placeholderTextColor={colors['lightTheme'].textSecondary}
              placeHolderStyle={[
                globalStyles.ttHovesRegular16,
                globalStyles.height47,
                globalStyles.pV0,
              ]}
              ICON_SIZE={16}
              autoFocus={false}
              onPress={onSearchPress}
              searchParentViewStyle={{
                backgroundColor: colors['lightTheme'].white,
                paddingVertical: 10,
                borderTopLeftRadius: 12,
                borderTopRightRadius: 12,
                gap: 0,
              }}
              hideVerticalSpace={true}
            />
          ) : (
            <View
              style={[
                globalStyles.pH16,
                globalStyles.pT20,
                globalStyles.pB10,
                globalStyles.borderRdTop12,
                globalStyles.flexRowAlFlexEndJcSpaceBetn,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {selectedStatsIds[0] === ''
                  ? `${getMetricValue(campaignCustomerData?.length)} ${
                      Strings.CUSTOMERS
                    }`
                  : `${getMetricValue(
                      campaignCustomerData?.length
                    )}/${getMetricValue(Number(totalCustomer))} ${chiptItem}`}
              </Text>

              <TouchableOpacity activeOpacity={0.7} onPress={onSearchPress}>
                <SVGS.SearchIconBold />
              </TouchableOpacity>
            </View>
          ))}
        {isloading ? (
          <CampaignCustomerLoader />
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
