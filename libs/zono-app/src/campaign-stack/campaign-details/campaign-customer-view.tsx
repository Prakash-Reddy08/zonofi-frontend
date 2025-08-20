import { useState, memo } from 'react';
import { FlatList, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { colors, globalStyles } from '../../styles';
import { CampaignEmptyView } from './campaign-empty-view';
import {
  AllContactsData,
  dispatch,
  ErrorVariants,
  ListFilterKeys,
  MobileSiftScreen,
  showToast,
  useAppSelector,
  getMobileAppliedFilterByScreen,
} from '@zonofi/seller-rtk-store';
import { CustomerItemView } from '../../buyer-to-seller-stack';
import { CampaignCustomerLoader } from './campiagn-customer-loader';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { useNavigation } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../../constants';
import { ChipFilter, getSelectedFilterValues } from '../../smart-filter';
import { CommonSearchCard } from './common-search-card';
import { getMetricValue } from '../../helpers';
import { Strings } from '../../locales';
import { isEmpty } from 'lodash';
import { SVGS } from '../../assets';

interface CampaignCustomerViewInterface {
  campaignCustomerData: AllContactsData[];
  totalCustomer: number;
  isPaging?: boolean;
  isLoading?: boolean;
  pageNo: number;
  handleEndReached: () => void;
  onAddPress?: () => void;
  needSearchIcon?: boolean;
  isEdit?: boolean;
  onRemovePress?: (id: string) => void;
  removeLoader?: boolean;
  checkMode?: string;
  showSelection?: boolean;
  onCustomerEditPress?: (id: string) => void;
  selectedCustomerIds?: string[];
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
  onAddPress,
  needSearchIcon = true,
  isEdit = false,
  onRemovePress,
  removeLoader,
  checkMode = '',
  showSelection = false,
  onCustomerEditPress,
  selectedCustomerIds = [],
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
          }),
        );
      },
    });

  const onSearchPress = () => setShowSearch(!showSearch);

  const onCustomerPress = (item: AllContactsData) => {
    setSelectedCustomer(item?.id);
    getChannelDetailsByCustomer(item?.id, 'C');
  };

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CAMPAIGN_CUSTOMERS),
  );

  const metricName = getSelectedFilterValues(
    appliedFilters,
    ListFilterKeys.CampaignMetrics,
  )[0];

  return (
    <View style={[globalStyles.flex1]}>
      {!isEdit && campaignCustomerData.length > 0 && (
        <ChipFilter
          screen={MobileSiftScreen.CAMPAIGN_CUSTOMERS}
          filterKey={ListFilterKeys.CampaignMetrics}
        />
      )}

      <View
        style={[
          globalStyles.mH16,
          globalStyles.flex1,
          isEdit && globalStyles.mT16,
        ]}
      >
        <CommonSearchCard
          needSearchIcon={needSearchIcon}
          seachSelectedState={showSearch}
          onSearchPress={onSearchPress}
          isLoading={isLoading}
          placeholderText={Strings.SEARCH_CUSTOMER}
          metricLabel={
            !metricName
              ? `${getMetricValue(campaignCustomerData?.length)} ${
                  Strings.CUSTOMERS
                }`
              : `${getMetricValue(
                  campaignCustomerData?.length,
                )}/${getMetricValue(Number(totalCustomer))} ${metricName}`
          }
          childStyle={{
            paddingBottom: 10,
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            backgroundColor: isEmpty(campaignCustomerData)
              ? colors['lightTheme'].cloudedPearl
              : colors['lightTheme'].white,
            paddingHorizontal: isEmpty(campaignCustomerData) ? 0 : 16,
          }}
          parentStyle={{ ...globalStyles.borderRdTop12 }}
          onAddPress={onAddPress}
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
                onCustomerPress={
                  isEdit
                    ? (item: AllContactsData) => onCustomerEditPress?.(item?.id)
                    : onCustomerPress
                }
                loading={channelDetailsIsLoading}
                selectedCustomer={selectedCustomer}
                showRemove={isEdit}
                onRemovePress={onRemovePress}
                removeLoader={removeLoader}
                checkMode={checkMode}
                showSelection={showSelection}
                localSelectedIds={selectedCustomerIds}
              />
            )}
            keyboardShouldPersistTaps={'handled'}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[globalStyles.pB100]}
            onEndReachedThreshold={0.5}
            onEndReached={handleEndReached}
            ListFooterComponent={
              isPaging ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors['lightTheme'].black}
                  style={[globalStyles.mT10]}
                />
              ) : null
            }
            ListEmptyComponent={() => (
              <CampaignEmptyView
                icon={<SVGS.NoCustomerColored />}
                title={Strings.NO_CUSTOMERS_FOUND}
                textTop={10}
              />
            )}
          />
        )}
      </View>
    </View>
  );
};

export const CampaignCustomerView = memo(CampaignCustomerViewComponent);
