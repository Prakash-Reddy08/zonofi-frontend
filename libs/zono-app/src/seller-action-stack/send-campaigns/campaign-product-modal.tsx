import { Ref, forwardRef, useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import {
  ProductVariants,
  dispatch,
  getAllSelectedItems,
  getCurrentChannel,
  getSearchKey,
  store,
  updateAllSelectedItem,
  updateCampaignsProductData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { EmptyStateView, ModalWrapper } from '../../common';
import { Strings } from '../../constants';
import { useGetProductsList } from '../../hooks';
import { usePagination } from '../../helpers';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CampaignProductItem } from './campaign-product-item';

interface CampaignProductModalProps {
  onClose: () => void;
}

export const CampaignProductModal = forwardRef(
  (props: CampaignProductModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;

    const searchKey = useAppSelector(getSearchKey);
    const channel = getCurrentChannel(store.getState());
    const { customerId } = channel || {};
    const selectedIds = useAppSelector(getAllSelectedItems);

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
    const [addLoader, setAddLoader] = useState(false);

    const onRefresh = useCallback(() => {
      setRefreshing(true);
      getProducts();
      setTimeout(() => setRefreshing(false), 2000);
    }, [getProducts]);

    useEffect(() => {
      if (
        !config.loading &&
        productsResponse.isSuccess &&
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

    const onCampaignProductPress = (id: number) => {
      dispatch(updateAllSelectedItem({ id }));
    };

    const onAddPress = () => {
      setAddLoader(true);
      const selectedProducts = productsList.filter((product) =>
        selectedIds.some((selected) => selected.id === product.productVariantId)
      );
      dispatch(updateCampaignsProductData(selectedProducts));
      //@ts-ignore
      ref?.current?.close();
      setAddLoader(false);
    };

    const RenderContent = () => {
      return (
        <Animated.View
          entering={SlideInDown.duration(300)}
          exiting={SlideOutDown.duration(300)}
          style={[
            globalStyles.flex1,
            globalStyles.pH16,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          <FlatList
            data={productsList}
            keyExtractor={(item) => item.productVariantId.toString()}
            renderItem={({ item, index }) => (
              <CampaignProductItem
                item={item}
                onCampaignProductPress={onCampaignProductPress}
              />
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
            contentContainerStyle={[globalStyles.pB40]}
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
        </Animated.View>
      );
    };

    return (
      <ModalWrapper
        ref={ref}
        title={Strings.ADD_PRODUCTS}
        leftText={Strings.CLOSE}
        onLeftPress={onClose}
        onBackdropPress={onClose}
        content={RenderContent()}
        requireSearchBar
        onCrossIconPress={resetPageNo}
        rightText={!isEmpty(selectedIds) && '+Add'}
        onRightPress={onAddPress}
        loading={addLoader}
      />
    );
  }
);
