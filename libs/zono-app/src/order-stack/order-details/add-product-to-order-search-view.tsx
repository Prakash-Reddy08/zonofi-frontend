import React, { useEffect, useState } from 'react';
import {
  ComOrderDataLine,
  ProductVariants,
  RecentSearchTypes,
  getSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  AddProductToOrderModalType,
  OrderEditActionType,
  ProductCardType,
} from '../../types';
import { SearchView } from '../../common';
import { ProductCard } from '../../quick-links-stack';
import { useGetProductsList } from '../../hooks';
import { isEmpty } from 'lodash';
import { usePagination } from '../../helpers';

const defaultOrderLine: ComOrderDataLine = {
  sequence: 1,
  orderId: 1223,
  orderLineId: 1,
  poFileLineId: '',
  skuCode: '',
  title: '',
  moq: 1,
  quantity: 0,
  price: 0,
  newPrice: 0,
  total: 0,
  newQty: 0,
  productVariantId: 1,
  deleted: false,
  isEdited: false,
  promotionNames: [],
  discountedPrice: 1,
  discountedTotal: 1,
  promotionIds: [],
};
interface AddProductToOrderSearchViewProps {
  orderLines: ComOrderDataLine[];
  onSave: (
    updatedLine: ComOrderDataLine,
    isPriceUpdated?: boolean,
    type?: OrderEditActionType,
  ) => void;
  onDelete: (item: ComOrderDataLine) => void;
  onAddNewProduct: (product: ProductVariants) => void;
  onRemapProduct: (product: ProductVariants) => void;
  searchType: AddProductToOrderModalType;
  customerId: string;
  cfaId: string;
}

export const AddProductToOrderSearchView: React.FC<
  AddProductToOrderSearchViewProps
> = ({
  orderLines,
  onSave,
  onDelete,
  onAddNewProduct,
  onRemapProduct,
  searchType,
  customerId,
  cfaId,
}) => {
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const searchKey = useAppSelector(getSearchKey);
  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | null>(null);

  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
    orderCfaId: cfaId ? [cfaId] : undefined,
    searchKey,
    customerId,
  });

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      productsResponse.data?.products
    ) {
      const currentPageNo = productsResponse?.originalArgs?.params?.pageNo;
      setProductsList((prevData) => {
        if (currentPageNo === 1) {
          return productsResponse.data?.products || [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [...prevData, ...(productsResponse.data?.products || [])];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(Number(currentPageNo));
    }
  }, [productsResponse, config]);

  useEffect(() => {
    paginate(productsResponse, productsResponse?.data?.products, () => {});
  }, [productsResponse]);

  const handleEndReached = () => {
    if (!isEmpty(productsResponse?.data?.products)) {
      nextPage();
    }
  };

  const renderItem = (item: ProductVariants) => {
    const foundOrderLine = orderLines.find(
      (line) => line?.productVariantId === item?.productVariantId,
    );

    return (
      <ProductCard
        key={item?.productVariantId}
        item={item}
        onProductCardPress={() => {}}
        type={ProductCardType.ORDER}
        orderLine={foundOrderLine || defaultOrderLine}
        isRemap={searchType === AddProductToOrderModalType.REMAP_PRODUCT}
        onSave={onSave}
        onDelete={onDelete}
        onRemapProduct={onRemapProduct}
        onAddNewProduct={onAddNewProduct}
      />
    );
  };

  return (
    <SearchView<ProductVariants>
      recentSearchType={RecentSearchTypes.PRODUCTS}
      searchedResponseItems={productsList as ProductVariants[]}
      isLoading={config?.loading}
      isPaginatedLoading={pageNo !== 1 && config?.paginatedLoading}
      recordsFound={productsResponse?.data?.total}
      searchListElement={renderItem}
      extraData={orderLines}
      isShowInitialData={true}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.2}
    />
  );
};
