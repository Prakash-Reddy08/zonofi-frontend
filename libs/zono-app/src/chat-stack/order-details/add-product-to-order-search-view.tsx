import {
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
  OrderDataLine,
  ProductCardType,
} from '../../types';
import { SearchView } from '../../common';
import { ProductsInfoCard } from '../../quick-links-stack';
import React from 'react';

const defaultOrderLine: OrderDataLine = {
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
  orderLines: OrderDataLine[];
  onSave: (updatedLine: OrderDataLine, isPriceUpdated?: boolean) => void;
  onDelete: (item: OrderDataLine) => void;
  onAddNewProduct: (product: ProductVariants) => void;
  onRemapProduct: (product: ProductVariants) => void;
  searchType: AddProductToOrderModalType;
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
}) => {
  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const [fetchProductsByTeamMember, productsByTeamMemberResponse] =
    useGetCfaProductsListMutation();
  const searchKey = useAppSelector(getSearchKey);
  const loggedInUser = useGetLoggedInUserType();
  const isDistributor = loggedInUser === 'distributor';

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
  });

  const searchedResponseItems = React.useMemo(() => {
    return [...productsData];
  }, [productsData, orderLines]);


  const renderItem = (item: ProductVariants) => {
    const foundOrderLine = orderLines.find(
      (line) => line?.productVariantId === item?.productVariantId
    );

    return (
      <ProductsInfoCard
        type={ProductCardType.ORDER}
        isRemap={searchType === AddProductToOrderModalType.REMAP_PRODUCT}
        onPress={() => {}}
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
      searchedResponseItems={searchedResponseItems}
      isLoading={FetchProductsResponse?.isLoading}
      recordsFound={totalProducts}
      searchListElement={renderItem}
    />
  );
};
