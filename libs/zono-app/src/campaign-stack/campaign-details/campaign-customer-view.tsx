import { useMemo, useState, memo, useRef } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { ChipsFilterView } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ChipItem, ErrorVariants } from '../../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import { CampaignEmptyView } from './campaign-empty-view';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { CustomerItemView } from '../../buyer-to-seller-stack';
import { CampaignCustomerLoader } from './campiagn-customer-loader';
import { ACTUAL_HEIGHT, Strings, ZONOAPPROUTES } from '../../constants';
import { AddCampaignCustomerModal } from './add-campaign-customer-modal';
import { AllContactsData, dispatch, showToast } from '@zonofi/seller-rtk-store';
import { CommonSearchCard } from './common-search-card';
import { getMetricValue } from '../../helpers';

interface CampaignCustomerViewInterface {
  campaignCustomerData: AllContactsData[];
  totalCustomer: number;
  isPaging?: boolean;
  isLoading?: boolean;
  pageNo: number;
  selectedStatsIds: string[];
  setSelectedStatusIds: React.Dispatch<React.SetStateAction<string[]>>;
  customerStatsFilter: ChipItem[];
  resetPageNo: () => void;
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
  selectedStatsIds,
  setSelectedStatusIds,
  customerStatsFilter,
  resetPageNo,
  handleEndReached,
}) => {
  const navigation = useNavigation();
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const addCustomerModalRef = useRef<BottomSheetModal>(null);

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

  const handleChipPress = (item: ChipItem) => {
    setSelectedStatusIds(Array.isArray(item.id) ? item.id : [item.id]);
    setShowSearch(false);
    resetPageNo();
  };

  const chiptItemValue = useMemo(() => {
    return customerStatsFilter?.filter((chipItem) => {
      if (Array.isArray(chipItem.id)) {
        return chipItem.id.some((id) => selectedStatsIds[0].includes(id));
      }
      return selectedStatsIds[0] === chipItem?.id;
    })[0]?.value;
  }, [selectedStatsIds, customerStatsFilter]);

  const onSearchPress = () => setShowSearch(!showSearch);

  const onCustomerPress = (id: string) => {
    setSelectedCustomer(id);
    getChannelDetailsByCustomer(id, 'C');
  };

  const onAddPress = () => addCustomerModalRef.current?.present();

  return (
    <View style={[globalStyles.flex1]}>
      {customerStatsFilter.length > 0 && (
        <ChipsFilterView
          selectedIds={selectedStatsIds}
          onPress={handleChipPress}
          chipsList={customerStatsFilter}
        />
      )}

      <View
        style={[
          globalStyles.mH16,
          globalStyles.flex1,
          customerStatsFilter.length === 0 && globalStyles.mT16,
        ]}
      >
        <CommonSearchCard
          showSearch={showSearch}
          onSearchPress={onSearchPress}
          isLoading={isLoading}
          placeholderText={Strings.SEARCH_CUSTOMER}
          metricLabel={
            selectedStatsIds[0] === ''
              ? `${getMetricValue(campaignCustomerData?.length)} ${
                  Strings.CUSTOMERS
                }`
              : `${getMetricValue(
                  campaignCustomerData?.length
                )}/${getMetricValue(Number(totalCustomer))} ${chiptItemValue}`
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
      <AddCampaignCustomerModal
        ref={addCustomerModalRef}
        closeModal={() => addCustomerModalRef.current?.close()}
        onAddCampaignCustomer={(ids) =>
          console.log('onAddCampaignCustomer----<>>', ids)
        }
      />
    </View>
  );
};

export const CampaignCustomerView = memo(CampaignCustomerViewComponent);
