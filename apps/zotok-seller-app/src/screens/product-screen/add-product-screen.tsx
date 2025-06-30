import React, { useEffect, useMemo, useState } from 'react';
import './add-product-screen.scss';
import {
  ScreenWrapper,
  SearchBar,
  SortDirection,
  SVGS,
  View,
  Text,
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';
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
  const { orderId } = useParams();
  const [getProductsListApi, getProductsListApiResponse] =
    useGetProductsMutation();
  const [productsData, setProductsData] = useState<Product[]>([]);
  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

  const fetchProductsWithDelay = useMemo(
    () =>
      debounce((searchValue: string) => {
        if (!orderId) return;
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
            includeCategoryCodesList: false,
            includeCategoryTreeList: true,
          },
        });
      }, 500),
    [orderId]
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

        <Text className="product-details-container-total-text font-semibold">{`${getProductsListApiResponse.data?.total} Products`}</Text>
      </View>

      <View>
        {productsData.map(() => {
          return <View className="product-card-container"></View>;
        })}
      </View>
    </ScreenWrapper>
  );
};
