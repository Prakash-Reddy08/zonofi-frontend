import { useState, memo } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { ErrorVariants } from '../../types';
import { CampaignEmptyView } from './campaign-empty-view';
import {
  AllContactsData,
  dispatch,
  ListFilterKeys,
  MobileSiftScreen,
  showToast,
  useAppSelector,
  getMobileFilterByScreen,
  getMobileAppliedFilterByScreen,
} from '@zonofi/seller-rtk-store';
import { CustomerItemView } from '../../buyer-to-seller-stack';
import { CampaignCustomerLoader } from './campiagn-customer-loader';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { useNavigation } from '@react-navigation/native';
import { ACTUAL_HEIGHT, Strings, ZONOAPPROUTES } from '../../constants';
import { ChipFilter, getSelectedMobileFilterValues } from '../../smart-filter';
import { CommonSearchCard } from './common-search-card';
import { getMetricValue } from '../../helpers';
import { isEmpty } from 'lodash';

interface CampaignCustomerViewInterface {
  campaignCustomerData: AllContactsData[];
  totalCustomer: number;
  isPaging?: boolean;
  isLoading?: boolean;
  pageNo: number;
  handleEndReached: () => void;
}

const CampaignCustomerViewComponent: React.FC<
  CampaignCustomerViewInterface
> = ({
  campaignCustomerData,
  totalCustomer,
  isPaging = false,
  isLoading = false,
  pageNo,
  handleEndReached,
}) => {
  const navigation = useNavigation();
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [showSearch, setShowSearch] = useState<boolean>(false);

  const { channelDetailsIsLoading, getChannelDetailsByCustomer } =
    useGetChannelDetails({
      onSuccess: () => {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
          screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
        });
      },
      onError: () => {
        dispatch(
          showToast({
            message: Strings.SOMETHING_WENT_WRONG,
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      },
    });

  const onSearchPress = () => setShowSearch(!showSearch);

  const onCustomerPress = (id: string) => {
    setSelectedCustomer(id);
    getChannelDetailsByCustomer(id, 'C');
  };

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CAMPAIGN_CUSTOMERS)
  );

  const metricName = getSelectedMobileFilterValues(
    appliedFilters,
    ListFilterKeys.CampaignMetrics
  )[0];

  const customerStatsFilter = useAppSelector(
    getMobileFilterByScreen(MobileSiftScreen.CAMPAIGN_PRODUCTS)
  );

  return (
    <View style={[globalStyles.flex1]}>
      <ChipFilter
        screen={MobileSiftScreen.CAMPAIGN_CUSTOMERS}
        filterKey={ListFilterKeys.CampaignMetrics}
      />
      <View
        style={[
          globalStyles.mH16,
          globalStyles.flex1,
          isEmpty(
            customerStatsFilter.filters.listFilter?.[
              ListFilterKeys.CampaignMetrics
            ]
          ) && globalStyles.mT16,
        ]}
      >
        <CommonSearchCard
          showSearch={showSearch}
          onSearchPress={onSearchPress}
          isLoading={isLoading}
          placeholderText={Strings.SEARCH_CUSTOMER}
          metricLabel={
            !metricName
              ? `${getMetricValue(campaignCustomerData?.length)} ${
                  Strings.CUSTOMERS
                }`
              : `${getMetricValue(
                  campaignCustomerData?.length
                )}/${getMetricValue(Number(totalCustomer))} ${metricName}`
          }
          childStyle={{
            paddingBottom: 10,
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            backgroundColor: colors['lightTheme'].white,
          }}
          parentStyle={{
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
          }}
        />
        {pageNo === 1 && isLoading ? (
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
                datalength={campaignCustomerData?.length}
                showStatus
                onCustomerPress={onCustomerPress}
                loading={channelDetailsIsLoading}
                selectedCustomer={selectedCustomer}
              />
            )}
            keyboardShouldPersistTaps={'handled'}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[globalStyles.pB50]}
            onEndReachedThreshold={0.5}
            onEndReached={handleEndReached}
            ListFooterComponent={
              isPaging ? (
                <ActivityIndicator
                  size={'large'}
                  color={colors['lightTheme'].black}
                />
              ) : null
            }
            ListEmptyComponent={() => (
              <CampaignEmptyView
                emptyViewHeight={ACTUAL_HEIGHT * 0.6}
                needTopRadius={false}
                title={Strings.NO_CUSTOMERS_FOUND}
              />
            )}
          />
        )}
      </View>
      {/* <AddCampaignCustomerModal
        ref={addCustomerModalRef}
        closeModal={() => addCustomerModalRef.current?.close()}
        onAddCampaignCustomer={(ids) =>
          console.log('onAddCampaignCustomer----<>>', ids)
        }
      /> */}
    </View>
  );
};

export const CampaignCustomerView = memo(CampaignCustomerViewComponent);
