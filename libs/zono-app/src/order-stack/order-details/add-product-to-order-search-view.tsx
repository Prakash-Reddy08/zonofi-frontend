import {
  CatalogueView,
  ComOrderDataLine,
  ProductVariants,
  RecentSearchTypes,
  getCatalogConfig,
  getSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  AddProductToOrderModalType,
  OrderEditActionType,
  ProductCardType,
} from '../../types';
import { SearchView } from '../../common';
import { ProductsInfoCard } from '../../quick-links-stack';
import React, { useMemo } from 'react';
import { useGetProductsList } from '../../hooks';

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
    type?: OrderEditActionType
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
  const searchKey = useAppSelector(getSearchKey);
  const catalogueConfg = useAppSelector(getCatalogConfig);

  const { productsResponse } = useGetProductsList({
    pageNo: 1,
    orderCfaId: cfaId ? [cfaId] : undefined,
    searchKey,
    customerId,
  });

  const productsData = useMemo(
    () => productsResponse?.data?.products,
    [productsResponse]
  );

  const renderItem = (item: ProductVariants) => {
    const foundOrderLine = orderLines.find(
      (line) => line?.productVariantId === item?.productVariantId
    );

    return (
      <ProductsInfoCard
        type={ProductCardType.ORDER}
        isRemap={searchType === AddProductToOrderModalType.REMAP_PRODUCT}
        onProductCardPress={() => {}}
        item={item}
        orderLine={foundOrderLine || defaultOrderLine}
        onSave={onSave}
        onDelete={onDelete}
        onAddNewProduct={onAddNewProduct}
        onRemapProduct={onRemapProduct}
        cfaId={cfaId}
        isShowImg={catalogueConfg === CatalogueView.ListWithImagesView}
      />
    );
  };

  return (
    <SearchView<ProductVariants>
      recentSearchType={RecentSearchTypes.PRODUCTS}
      searchedResponseItems={productsData}
      isLoading={productsResponse?.isLoading}
      recordsFound={productsResponse?.data?.total}
      searchListElement={renderItem}
      extraData={orderLines}
      isShowInitialData={true}
    />
  );
};
