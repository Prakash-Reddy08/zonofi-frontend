import {
  RefreshControl,
  TouchableOpacity,
  View,
  Animated as RNAnimated,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { EmptyStateView } from '../common';
import React from 'react';
import Icon from 'react-native-easy-icon';
import { PoDetailsPrimaryInfo } from './po-details-primary-info';
import { PoFile, getActivePoOrderFiles, store } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { AppName, ImportSourceEnum } from '../types';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { FlashList } from '@shopify/flash-list/src';
import UltimateConfig from 'react-native-ultimate-config';

interface CartScreenOrderViewProps {
  onPressNavigation: (id: string) => void;
  getCartList: () => void;
  importSource: ImportSourceEnum;
  headerTransparentOnScroll?: RNAnimated.Value;
}

const AnimatedFlashList = RNAnimated.createAnimatedComponent(FlashList);

export const CartScreenOrderView: React.FC<CartScreenOrderViewProps> = ({
  onPressNavigation,
  getCartList,
  importSource,
  headerTransparentOnScroll,
}) => {
  const cartData = getActivePoOrderFiles(store.getState());
  const [currPage, setCurrPage] = React.useState(1);
  const [data, setData] = React.useState<PoFile[]>([]);
  const itemsPerPage = 20;

  const [refreshing, setRefreshing] = React.useState(false);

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
        item={item}
      />
    ),
    []
  );

  return (
    <AnimatedFlashList
      onScroll={RNAnimated.event(
        [{ nativeEvent: { contentOffset: { y: headerTransparentOnScroll } } }],
        { useNativeDriver: true }
      )}
      data={data}
      contentContainerStyle={{
        paddingTop: UltimateConfig.APP === AppName.PHARMCONNECT ? 0 : 100,
      }}
      keyExtractor={(item) => item.id}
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
  );
};

interface CartScreenOrderItemProps {
  item: PoFile;
  onPressNavigation: (id: string) => void;
}

const CartScreenOrderItem: React.FC<CartScreenOrderItemProps> = ({
  item,
  onPressNavigation,
}) => {
  const lastItemId = React.useRef(item.id);

  if (item.id !== lastItemId.current) {
    lastItemId.current = item.id;
  }

  return (
    <View
      style={[
        globalStyles.flexRowAlFlexStartJcSpaceBetn,
        globalStyles.flex1,
        globalStyles.pV16,
        globalStyles.pH12,
        globalStyles.mH12,
        globalStyles.borderRd8,
        { backgroundColor: colors['lightTheme'].secondary },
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
      />

      <TouchableOpacity
        onPress={() => {
          onPressNavigation(item.id);
        }}
        style={[globalStyles.alignSelfCenter]}
      >
        <Icon
          name="chevron-thin-right"
          type="entypo"
          color={colors['lightTheme'].primary}
          size={30}
          style={[globalStyles.alignSelfCenter]}
        />
      </TouchableOpacity>
    </View>
  );
};

const CartScreenOrderItemMemo = React.memo(CartScreenOrderItem);
