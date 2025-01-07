import { RefreshControl, View, Animated as RNAnimated } from 'react-native';
import { colors, globalStyles } from '../styles';
import { BottomSheetModalWrapper, EmptyStateView } from '../common';
import React, { useEffect } from 'react';
import { PoDetailsPrimaryInfo } from './po-details-primary-info';
import {
  PoFile,
  dispatch,
  getActivePoOrderFiles,
  getSelectedOrders,
  updateSelectedPos,
  updateSelectedOrder,
  useAppSelector,
  store,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { CartScreenModalGroupRefObject, ImportSourceEnum } from '../types';
import { ACTUAL_HEIGHT, Strings } from '../constants';
import { SVGS } from '../assets';
import { FlashList } from '@shopify/flash-list/src';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ViewCart } from '../common/bottom-view-cart-card';
import { PoDetails } from './po-details-order-view';
import { PoDetailsBottomSheetHeader } from '../common/po-details-bottom-sheet-header';
import { CartScreenModalGroup } from '../bottom-navigation-stack';
import { useNavigation } from '@react-navigation/native';
import { getFormattedAmount } from '@zonofi/common';

interface CartScreenOrderViewProps {
  onPressNavigation: (id: string) => void;
  getCartList: () => void;
  importSource: ImportSourceEnum;
  headerTransparentOnScroll?: RNAnimated.Value;
  onInfoModalOpenPress?: (item: any) => void;
}

const AnimatedFlashList = RNAnimated.createAnimatedComponent(FlashList);

export const CartScreenOrderView: React.FC<CartScreenOrderViewProps> = ({
  onPressNavigation,
  getCartList,
  importSource,
  headerTransparentOnScroll,
  onInfoModalOpenPress,
}) => {
  const cartData = getActivePoOrderFiles(store.getState());

  const [currPage, setCurrPage] = React.useState(1);
  const [data, setData] = React.useState<PoFile[]>([]);

  const itemsPerPage = 20;

  const navigation = useNavigation();

  const [refreshing, setRefreshing] = React.useState(false);
  const [poFileId, setPoFileId] = React.useState('');

  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);

  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  const selectedUploads = useAppSelector(getSelectedOrders);

  const presentModal = () => {
    bottomSheetModalRef?.current?.present();
  };

  const cartScreenModalGroupRef =
    React.useRef<CartScreenModalGroupRefObject>(null);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getCartList();
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const handleEndReached = () => {
    // Calculate the maximum number of pages
    const maxPage = Math.ceil(cartData?.length / itemsPerPage);

    // If the current page is less than the maximum page, increment the page
    if (currPage < maxPage) {
      setCurrPage(currPage + 1);
    }
  };

  React.useEffect(() => {
    if (!_.isNil(cartData) && !_.isEmpty(cartData) && currPage >= 1) {
      const uploadData = cartData?.filter(
        (x) => x.importSource === importSource
      );

      // Calculate the start and end indices for the current page
      const startIndex = (currPage - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const d = uploadData
        ?.sort((a, b) => b.uploadedDate.localeCompare(a.uploadedDate))
        ?.slice(startIndex, endIndex); // Get the items for the current page

      setData((prevData) => [...prevData, ...d]);
    }
  }, [currPage, cartData]);

  const renderItem = React.useCallback(
    ({ item }) => (
      <CartScreenOrderItemMemo
        onPressNavigation={onPressNavigation}
        presentModal={presentModal}
        setPoFileId={(id) => setPoFileId(id)}
        item={item}
      />
    ),
    []
  );

  const onCheckoutPress = () => {
    dispatch(updateSelectedPos(selectedUploads?.map((i) => i?.id)));
    cartScreenModalGroupRef?.current?.showCheckOutModal();
  };

  useEffect(() => {
    bottomSheetModalRef?.current?.expand();
  }, []);

  const getTotal = () => {
    let total = 0;
    selectedUploads?.map((i) => (total += i?.totalWithTax));
    return getFormattedAmount(total.toFixed(2));
  };

  return (
    <>
      <AnimatedFlashList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingHorizontal: globalStyles.pH6.paddingHorizontal,
        }}
        ItemSeparatorComponent={() => <View style={[globalStyles.mT12]} />}
        ListEmptyComponent={() => (
          <EmptyStateView
            headerText={Strings.EMPTY_CART.replace(
              'X',
              importSource === ImportSourceEnum.UPLOAD
                ? Strings.UPLOAD_ORDER.toLowerCase()
                : importSource === ImportSourceEnum.WHATSAPP
                ? Strings.WHATSAPP_ORDER.toLowerCase()
                : Strings.EMAIL_ORDER.toLowerCase()
            )}
            icon={<SVGS.EmptyCart />}
            subHeaderText={Strings.YOU_DONT_HAVE_ORDERS.replace(
              'X',
              importSource
            )}
          />
        )}
        ListHeaderComponent={() => <View style={[globalStyles.mT20]} />}
        estimatedItemSize={120}
        renderItem={renderItem}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.2}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      <BottomSheetModalWrapper
        ref={bottomSheetModalRef}
        index={1}
        onDismiss={() => {
          bottomSheetModalRef?.current?.close();
        }}
        snapPoints={snapPoints}
        activeOffsetY={[-250, 250]}
        style={[
          {
            backgroundColor: colors['lightTheme'].background,
          },
          globalStyles.borderRd20,
        ]}
      >
        <PoDetailsBottomSheetHeader
          handleCloseModalPress={() => {
            bottomSheetModalRef?.current?.close();
          }}
        />
        <PoDetails
          poId={poFileId}
          onInfoModalOpenPress={onInfoModalOpenPress}
        />
      </BottomSheetModalWrapper>
      <CartScreenModalGroup
        navigation={navigation}
        enableOrderDetailsCheckOutModal={false}
        ref={cartScreenModalGroupRef}
      />
      {selectedUploads?.length > 0 && (
        <ViewCart
          screen="cart"
          totalOrderValue={getTotal()}
          onPress={() => onCheckoutPress()}
          selectedCount={selectedUploads?.length}
          disabled={selectedUploads?.length === 0}
          buttonText={Strings.CHECK_OUT}
          topGradientStyles={[
            {
              height: ACTUAL_HEIGHT * 0.11,
              borderRadius: 15,
            },
          ]}
          gradientStyles={[
            {
              top: 12,
            },
          ]}
          topGradientColors={[
            colors['lightTheme'].white,
            colors['lightTheme'].white,
          ]}
          gradientColors={Object.values(
            colors['lightTheme'].shadowGreenGradient
          )}
        />
      )}
    </>
  );
};

interface CartScreenOrderItemProps {
  item: PoFile;
  onPressNavigation: (id: string) => void;
  presentModal?: () => void;
  setPoFileId?: (id: string) => void;
}

const CartScreenOrderItem: React.FC<CartScreenOrderItemProps> = ({
  item,
  onPressNavigation,
  presentModal,
  setPoFileId,
}) => {
  const lastItemId = React.useRef(item.id);

  if (item.id !== lastItemId.current) {
    lastItemId.current = item.id;
  }

  const selectedUploads = useAppSelector(getSelectedOrders);

  const handleCheck = (checked, item) => {
    if (!checked) {
      dispatch(
        updateSelectedOrder(
          selectedUploads ? [...selectedUploads, { ...item }] : [{ ...item }]
        )
      );
    } else {
      const data = selectedUploads?.filter((i) => i?.id !== item?.id);
      dispatch(updateSelectedOrder(data));
    }
  };

  return (
    <View
      style={[
        globalStyles.flexRowAlFlexStartJcSpaceBetn,
        globalStyles.flex1,
        globalStyles.pV16,
        globalStyles.pH12,
        globalStyles.mH12,
        globalStyles.borderRd12,
        {
          backgroundColor: colors['lightTheme'].secondary,
          borderWidth: 1,
          borderColor: colors['lightTheme'].background,
        },
        selectedUploads?.map((i) => i?.id)?.includes(item?.id) && {
          borderWidth: 1,
          borderColor: colors['lightTheme'].black,
        },
        globalStyles.shadowLight,
      ]}
    >
      <PoDetailsPrimaryInfo
        skuCount={item?.skuCount || 0}
        mappedLineCount={item?.mappedLineCount || 0}
        poNumber={item.number || '-'}
        uploadedDate={item?.uploadedDate}
        totalAmt={Number(item?.totalWithTax) || 0}
        status={item?.status}
        freshdeskTicketId={item?.freshdeskTicketId}
        onPress={() => {
          setPoFileId(item.id);
          presentModal();
        }}
        handleCheck={handleCheck}
        isSelected={selectedUploads?.map((i) => i?.id)?.includes(item?.id)}
        item={item}
      />
    </View>
  );
};

const CartScreenOrderItemMemo = React.memo(CartScreenOrderItem);
