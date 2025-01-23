import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Ref, forwardRef, useState } from 'react';
import { EmptyStateView, ModalWrapper } from '../../common';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { useCustomerList } from '../campiagn-hooks';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { CustomerItemView } from '../../buyer-to-seller-stack';
import { SVGS } from '../../assets';
import { CampaignCustomerLoader } from './campiagn-customer-loader';

interface AddCampaignCustomerModalProps {
  closeModal: () => void;
}
export const AddCampaignCustomerModal = forwardRef(
  (props: AddCampaignCustomerModalProps, ref: Ref<BottomSheetModal>) => {
    const { closeModal } = props;
    const { customerList, loading, paginatedLoading, handleEndReached } =
      useCustomerList();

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
                    size={'small'}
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
          closeModal();
        }}
        onBackdropPress={closeModal}
        content={renderContent()}
        onActionPress={() => {
          closeModal();
        }}
        rightText={Strings.CLEAR_ALL}
        onRightPress={() => {}}
        loading={false}
        dividerStyle={globalStyles.mT25}
        requireBottomButton
        bottomButtonTitle={'Add customers'}
      />
    );
  }
);
