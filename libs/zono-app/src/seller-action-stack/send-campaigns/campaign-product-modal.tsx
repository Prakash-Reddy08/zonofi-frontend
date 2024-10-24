import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Ref, forwardRef, useCallback, useEffect, useState } from 'react';
import { EmptyStateView, ModalWrapper } from '../../common';
import { Strings } from '../../constants';
import { useGetProductsList } from '../../hooks';
import { usePagination } from '../../helpers';
import {
  ProductVariants,
  getCurrentChannel,
  getSearchKey,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';
import { isEmpty } from 'lodash';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { Text } from '../../common';
interface CampaignProductModalProps {
  onClose: () => void;
}

export const CampaignProductModal = forwardRef(
  (props: CampaignProductModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;

    const searchKey = useAppSelector(getSearchKey);
    const channel = getCurrentChannel(store.getState());
    const { customerId } = channel || {};

    const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

    const { getProducts, productsResponse } = useGetProductsList({
      pageNo: pageNo,
      searchKey,
      resetPageNo: resetPageNo,
      customerId: customerId,
    });

    const [refreshing, setRefreshing] = useState(false);
    const [lastPageNo, setLastPageNo] = useState<number | null>(null);
    const [productsList, setProductsList] = useState<ProductVariants[]>([]);

    const onRefresh = useCallback(() => {
      setRefreshing(true);
      getProducts();
      setTimeout(() => setRefreshing(false), 2000);
    }, [getProducts]);

    useEffect(() => {
      if (
        !config.loading &&
        !config.paginatedLoading &&
        productsResponse.data?.products
      ) {
        const currentPageNo = productsResponse?.originalArgs?.params?.pageNo;
        setProductsList((prevData) => {
          if (currentPageNo === 1) {
            return productsResponse.data?.products;
          } else {
            if (currentPageNo !== lastPageNo) {
              return [...prevData, ...productsResponse.data?.products];
            } else {
              return prevData;
            }
          }
        });
        setLastPageNo(Number(currentPageNo));
      }
    }, [productsResponse, config]);

    useEffect(() => {
      if (refreshing) {
        resetPageNo();
      }
    }, [refreshing]);

    const handleEndReached = () => {
      if (!isEmpty(productsResponse?.data?.products)) {
        nextPage();
      }
    };

    useEffect(() => {
      paginate(productsResponse, productsResponse?.data?.products, () => {});
    }, [productsResponse]);

    const RenderItem = ({ item, index }) => {
      return (
        <View>
          <Text>{item.shortDescription}</Text>
        </View>
      );
    };

    const RenderContent = () => {
      return (
        <FlatList
          data={productsList}
          keyExtractor={(item) => item.productVariantId.toString()}
          renderItem={({ item, index }) => (
            <RenderItem item={item} index={index} />
          )}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            config.paginatedLoading && searchKey === '' ? (
              <ActivityIndicator
                size={'large'}
                color={colors['lightTheme'].secondaryBlack}
                style={[globalStyles.mT5]}
              />
            ) : null
          }
          contentContainerStyle={[globalStyles.pB50]}
          ListEmptyComponent={() => (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText={Strings.NO_PRODUCT}
            />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          onEndReachedThreshold={0.2}
          onEndReached={handleEndReached}
        />
      );
    };

    return (
      <ModalWrapper
        ref={ref}
        title={Strings.ADD_PRODUCTS}
        leftText={Strings.CLOSE}
        onLeftPress={onClose}
        onBackdropPress={onClose}
        content={<RenderContent />}
        requireSearchBar
        onSearchChangeText={(text: string) => {}}
        onCrossIconPress={() => {}}
        rightText={'+Add'}
        onRightPress={() => {}}
        loading={false}
      />
    );
  }
);
