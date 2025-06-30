import React, { useEffect } from 'react';
import './add-product-screen.scss';
import {
  ScreenWrapper,
  SearchBar,
  SortDirection,
  SVGS,
  View,
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';
import {
  getOrderDetails,
  useAppSelector,
  useGetProductsMutation,
} from '@zonofi/zono-money-store';

export const AddProductScreen: React.FC = () => {
  const navigate = useNavigate();
  const orderInfo = useAppSelector(getOrderDetails);
  const { orderId } = useParams();
  const [listProductsAPI, listProductsAPIResponse] = useGetProductsMutation();
  const sellerWorkspceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

  useEffect(() => {
    if (orderId) {
      listProductsAPI({
        workspaceId: sellerWorkspceId,
        params: {
          customerId: orderInfo.customerId,
          pageNo: 1,
          pageSize: 20,
        },
        body: {
          searchKey: '',
          sortBy: 'sortOrder',
          sortDirection: SortDirection.ASCENDING,
          includeCategoryCodesList: false,
          includeCategoryTreeList: true,
        },
      });
    }
  }, [orderId]);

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
        <SearchBar />
      </View>
    </ScreenWrapper>
  );
};
