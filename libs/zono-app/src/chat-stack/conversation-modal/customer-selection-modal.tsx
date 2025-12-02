import { forwardRef, Ref, useState } from 'react';
import { ActivityIndicator, RefreshControl, View } from 'react-native';
import { BottomSheetFlatList, BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  Avatar,
  BottomSheetModalWrapper,
  Divider,
  EmptyStateView,
  GradientButton,
  Text,
  TouchableEvent,
} from '../../common';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { useCustomerSelection } from '../../hooks';
import { Strings } from '../../locales';
import { CustomerData } from '@zonofi/seller-rtk-store';

interface CustomerSelectionModalProps {
  handleClose?: () => void;
}

export const CustomerSelectionModal = forwardRef(
  (
    { handleClose }: CustomerSelectionModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const [selectedCustomer, setSelectedCustomer] = useState<CustomerData>();
    const { DATA, isPagination, refreshing, setRefreshing, handleEndReached } =
      useCustomerSelection();

    const onClose = () => {
      setSelectedCustomer(undefined);
      handleClose && handleClose();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={['96%']}
        enablePanDownToClose={false}
        enableDynamicSizing={false}
        onBackdropPress={onClose}
        handleComponent={null}
        onDismiss={onClose}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.borderRdTop16,
            globalStyles.pV20,
            globalStyles.pH16,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mB20]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold18,
                { color: colors['lightTheme'].jetBlack },
              ]}
            >
              {Strings.SELECT_CUSTOMER}
            </Text>
            <TouchableEvent onPress={onClose}>
              <SVGS.CrossBlack />
            </TouchableEvent>
          </View>

          <BottomSheetFlatList
            data={DATA}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <TouchableEvent
                style={[globalStyles.flexRowAlCenterJcSpaceBetn]}
                key={index}
                onPress={() => setSelectedCustomer(item)}
              >
                <View style={[globalStyles.flexRowAlCenter, globalStyles.gap8]}>
                  <Avatar
                    size={30}
                    title={item.name || '-'}
                    styles={{ marginHorizontal: 0 }}
                    labelStyles={[globalStyles.ttHovesMedium12]}
                  />
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      { color: colors['lightTheme'].jetBlack },
                    ]}
                  >
                    {item.name}
                  </Text>
                </View>
                {selectedCustomer?.id === item.id ? (
                  <SVGS.SelectedCheck />
                ) : (
                  <SVGS.UnselectedCheck />
                )}
              </TouchableEvent>
            )}
            onEndReachedThreshold={0.1}
            onEndReached={handleEndReached}
            ItemSeparatorComponent={() => (
              <Divider style={[globalStyles.divider, globalStyles.mV10]} />
            )}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => setRefreshing(true)}
              />
            }
            ListEmptyComponent={() => (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                backGroundColor={colors['lightTheme'].white}
                headerText={Strings.NO_CUSTOMERS_FOUND}
              />
            )}
            ListFooterComponent={
              isPagination ? (
                <ActivityIndicator
                  color={colors['lightTheme'].jetBlack}
                  size={'small'}
                  style={[globalStyles.mT10]}
                />
              ) : null
            }
            keyboardShouldPersistTaps={'handled'}
            contentContainerStyle={[globalStyles.pB100]}
          />

          {selectedCustomer && (
            <View
              style={[
                globalStyles.posAbsolute,
                globalStyles.posLeft16,
                globalStyles.posRight16,
                globalStyles.posBottom12,
              ]}
            >
              <GradientButton
                onPress={() => {}}
                text={Strings.CONTINUE}
                gradientColor={Object.values(
                  colors.lightTheme.secondaryGradient
                )}
                disabled={false}
                isLoading={false}
              />
            </View>
          )}
        </View>
      </BottomSheetModalWrapper>
    );
  }
);
