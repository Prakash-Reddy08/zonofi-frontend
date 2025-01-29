import { Ref, forwardRef, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { getMetricValue } from '../../helpers';
import { colors, globalStyles } from '../../styles';
import { useAllPaginatedCustomerList } from '../campiagn-hooks';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { EmptyStateView, ModalWrapper } from '../../common';
import { CustomerItemView } from '../../buyer-to-seller-stack';
import { CampaignCustomerLoader } from './campiagn-customer-loader';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';

interface AddCampaignCustomerModalProps {
  closeModal: () => void;
  onAddCampaignCustomer: (ids: string[]) => void;
  showLoader: boolean;
}
export const AddCampaignCustomerModal = forwardRef(
  (props: AddCampaignCustomerModalProps, ref: Ref<BottomSheetModal>) => {
    const { closeModal, onAddCampaignCustomer, showLoader } = props;
    const { customerList, loading, paginatedLoading, handleEndReached } =
      useAllPaginatedCustomerList(false);

    const [selectedCustomerIds, setSelectedCustomerIds] = useState<string[]>(
      []
    );

    const onCustomerPress = (id: string) => {
      setSelectedCustomerIds((prevSelectedIds) => {
        if (prevSelectedIds.includes(id)) {
          return prevSelectedIds.filter((customerId) => customerId !== id);
        } else {
          return [...prevSelectedIds, id];
        }
      });
    };

    useEffect(() => {
      if (ref?.current?.close()) {
        setSelectedCustomerIds([]);
      }
    }, [ref]);

    const renderContent = () => {
      return (
        <View
          style={[
            globalStyles.flex1,
            globalStyles.pH16,
            globalStyles.pT16,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          {loading ? (
            <CampaignCustomerLoader
              length={10}
              containerStyle={{ ...globalStyles.borderRdTop12 }}
            />
          ) : (
            <FlatList
              data={customerList}
              keyExtractor={(item) => item?.id?.toString()}
              renderItem={({ item, index }) => (
                <CustomerItemView
                  item={item}
                  index={index}
                  datalength={customerList?.length}
                  onCustomerPress={onCustomerPress}
                  showSelection
                  needTopRadius
                  isDisabled
                  localSelectedIds={selectedCustomerIds}
                />
              )}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                paginatedLoading ? (
                  <ActivityIndicator
                    size={'large'}
                    color={colors['lightTheme'].secondaryBlack}
                  />
                ) : null
              }
              contentContainerStyle={[globalStyles.pB100]}
              ListEmptyComponent={() => (
                <EmptyStateView
                  icon={<SVGS.NoProduct />}
                  headerText={Strings.NO_CUSTOMERS_FOUND}
                />
              )}
              onEndReachedThreshold={0.2}
              onEndReached={handleEndReached}
              keyboardShouldPersistTaps="handled"
            />
          )}
        </View>
      );
    };

    return (
      <ModalWrapper
        ref={ref}
        title={Strings.ADD_CUSTOMER}
        leftText={Strings.CLOSE}
        onLeftPress={() => {
          setSelectedCustomerIds([]);
          closeModal();
        }}
        onBackdropPress={closeModal}
        content={renderContent()}
        onActionPress={() => closeModal()}
        rightText={Strings.CLEAR_ALL}
        onRightPress={() => setSelectedCustomerIds([])}
        loading={false}
        requireSearchBar
        requireBottomButton={selectedCustomerIds?.length > 0}
        bottomRightTitle={Strings.ADD}
        bottomLeftTitle={`${getMetricValue(selectedCustomerIds?.length)} ${
          Strings.ADD_CUSTOMER
        }`}
        bottomButtonLoader={showLoader}
        onCrossIconPress={() => {
          dispatch(updateSearchKey(''));
        }}
        onBottomButtonPress={() => onAddCampaignCustomer(selectedCustomerIds)}
      />
    );
  }
);
