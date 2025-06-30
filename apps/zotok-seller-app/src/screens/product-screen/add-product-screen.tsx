import React, { useEffect, useMemo, useState } from 'react';
import './add-product-screen.scss';
import {
  ScreenWrapper,
  SearchBar,
  SortDirection,
  SVGS,
  View,
  Text,
  AddProductCard,
} from '@zonofi/zotok-app';
import { useNavigate } from 'react-router-dom';
import {
  getOrderDetails,
  getSearchKey,
  Product,
  useAppSelector,
  useGetProductsMutation,
} from '@zonofi/zono-money-store';
import { debounce } from 'lodash';

export const AddProductScreen: React.FC = () => {
  const navigate = useNavigate();
  const orderInfo = useAppSelector(getOrderDetails);
  const searchKey = useAppSelector(getSearchKey);
  const [getProductsListApi, getProductsListApiResponse] =
    useGetProductsMutation();
  const [productsData, setProductsData] = useState<Product[]>([]);
  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

  const fetchProductsWithDelay = useMemo(
    () =>
      debounce((searchValue: string) => {
        getProductsListApi({
          workspaceId: sellerWorkspaceId,
          params: {
            customerId: orderInfo.customerId,
            pageNo: 1,
            pageSize: 20,
          },
          body: {
            ...(searchValue ? { searchKey: searchValue } : {}),
            sortBy: 'sortOrder',
            sortDirection: SortDirection.ASCENDING,
            customerId: orderInfo.customerId,
          },
        });
      }, 500),
    []
  );

  useEffect(() => {
    fetchProductsWithDelay(searchKey || '');

    return () => {
      fetchProductsWithDelay.cancel();
    };
  }, [searchKey, fetchProductsWithDelay]);

  useEffect(() => {
    if (
      getProductsListApiResponse.isSuccess &&
      getProductsListApiResponse.data
    ) {
      setProductsData(getProductsListApiResponse.data.products);
    }
  }, [getProductsListApiResponse]);

  return (
    <ScreenWrapper
      headerProps={{
        title: `Add Products to ${orderInfo.customerName}`,
        subtitle: `Order ID: #${orderInfo.orderRefCode}`,
        onLeftPress: () => navigate(-1),
        leftIcon: SVGS.CrossIcon,
      }}
    >
      <View className="product-details-container">
        <SearchBar placeholderText={'Search for Product'} />

        {getProductsListApiResponse.data?.total && (
          <Text className="product-details-container-total-text font-semibold">{`${getProductsListApiResponse.data?.total} Products`}</Text>
        )}
      </View>

      <View className="product-card-container">
        {productsData.map((product, index) => {
          return <AddProductCard product={product} onAddPress={() => {}} />;
        })}
      </View>
    </ScreenWrapper>
  );
};
