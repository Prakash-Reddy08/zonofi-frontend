import {
  ComOrderDataLine,
  ProductVariants,
  RecentSearchTypes,
  getSearchKey,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetLoggedInUserType,
  useGetProductsList,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import {
  AddProductToOrderModalType,
  InviteUserType,
  OrderEditActionType,
  ProductCardType,
} from '../../types';
import { SearchView } from '../../common';
import { ProductsInfoCard } from '../../quick-links-stack';
import React from 'react';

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
  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const [fetchProductsByTeamMember, productsByTeamMemberResponse] =
    useGetCfaProductsListMutation();
  const searchKey = useAppSelector(getSearchKey);
  const loggedInUser = useGetLoggedInUserType();
  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;

  const FetchProducts = isDistributor
    ? fetchProducts
    : fetchProductsByTeamMember;
  const FetchProductsResponse = isDistributor
    ? fetchProductsResponse
    : productsByTeamMemberResponse;

  const { productsData, totalProducts } = useGetProductsList({
    fetchProducts: FetchProducts,
    fetchProductsResponse: FetchProductsResponse,
    pageNo: 1,
    resetPageNo: () => {},
    searchKey: searchKey,
    customerId: customerId,
    cfaId: !isDistributor ? cfaId : null,
  });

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
      />
    );
  };

  return (
    <SearchView<ProductVariants>
      recentSearchType={RecentSearchTypes.PRODUCTS}
      searchedResponseItems={productsData}
      isLoading={FetchProductsResponse?.isLoading}
      recordsFound={totalProducts}
      searchListElement={renderItem}
      extraData={orderLines}
    />
  );
};
