import React, { useEffect, useMemo, useState } from 'react';
import './add-product-screen.scss';
import {
  ScreenWrapper,
  SearchBar,
  SortDirection,
  SVGS,
  View,
  Text,
  TouchableOpacity,
  TagChip,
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
import { hash } from '@zonofi/common/functions/hash';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';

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
            customerId: orderInfo.customerId,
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

  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const onPress = () => setIsExpanded((prev) => !prev);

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

      <View className="product-card-container">
        {productsData.map((product, index) => {
          const { productVariants } = product;
          const productVariant = productVariants?.[0];
          const imageUrl = productVariant?.assets?.[0]?.redirectUrl;
          const remaining = productVariant.categories.length - 2;

          return (
            <View key={product.id} className="product-card-view">
              <View
                className={`product-image-view ${
                  imageUrl ? 'product-image-bg' : 'placeholder-image-bg'
                }`}
              >
                <img
                  className={imageUrl ? 'product-image' : 'placeholder-image'}
                  src={imageUrl ? imageUrl : SVGS.EmptyProduct}
                />
              </View>

              <View className="product-details-view">
                <View className="product-details-view-heading">
                  <Text className="product-details-view-title font-medium">
                    {productVariant.name}
                  </Text>
                  <TouchableOpacity className="product-add-card-view">
                    <Text className="product-add-card-view-text font-medium">
                      {'Add'}
                    </Text>
                  </TouchableOpacity>
                </View>

                {productVariant.categories.length > 0 && (
                  <View
                    onPress={() => setIsExpanded((prev) => !prev)}
                    className="product-category-view"
                  >
                    {productVariant.categories
                      .slice(0, isExpanded ? remaining + 2 : 2)
                      .map((category) => {
                        const colorIndex = hash(category.categoryName, 5);

                        return (
                          <TagChip
                            key={category.categoryId}
                            tagName={category.categoryName}
                            needTagIcon={false}
                            colorIndex={colorIndex}
                          />
                        );
                      })}

                    {!isExpanded && remaining > 0 && (
                      <TagChip
                        key="remaining_count"
                        tagName={`+${remaining}`}
                        needTagIcon={false}
                        isGrayChip={true}
                      />
                    )}
                  </View>
                )}

                <View className="product-price-view">
                  <Text className="title title-color font-medium">
                    {'Price:'}
                  </Text>
                  <Text className="title price-color font-medium">
                    {getFormattedAmount(productVariant?.price / 100)}
                  </Text>

                  <Text className="dot-view">{'•'}</Text>

                  <Text className="title title-color font-medium">
                    {'Margin:'}
                  </Text>
                  <Text className="title margin-color font-medium">
                    {getFormattedAmount(
                      (Number(productVariant?.PTR) - productVariant?.price) /
                        100
                    )}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </ScreenWrapper>
  );
};
