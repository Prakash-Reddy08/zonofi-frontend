import React from 'react';
import './order-search-result.scss';
import { Text, View } from '../../common';
import {
  getSearchKey,
  OrderSearchParameter,
  Product,
  ProductVariantCategory,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { Avatar, LoadingSpinner, ProductImage } from '../../components';
import { tagsColorScheme } from '../../constants';

interface OrderSearchResultProps {
  searchResults: any[];
  searchParameter?: OrderSearchParameter;
  onUpdateSearchParameter?: (
    paramId: string,
    value: string,
    updateSearchValue?: string | string[]
  ) => void;
  setShowSearchWindow?: (val: boolean) => void;
  isLoading: boolean;
}

export const OrderSearchResult: React.FC<OrderSearchResultProps> = ({
  searchResults,
  searchParameter = undefined,
  onUpdateSearchParameter = undefined,
  setShowSearchWindow = () => {},
  isLoading,
}) => {
  console.log('searchParameter from search window : ', searchParameter);
  const searchKey = useAppSelector(getSearchKey);
  const { parameterId, value } = searchParameter!;

  const highlightMatchingText = (
    text: string,
    searchValue: string
  ): React.ReactNode => {
    if (!text || !searchValue) return text;

    // Create a case-insensitive regex to find matches
    const regex = new RegExp(`(${searchValue})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) => {
      // Check if this part matches the search value (case-insensitive)
      const isMatch = part.toLowerCase() === searchValue.toLowerCase();

      return isMatch ? (
        <Text
          key={index}
          className="order-search-result-customers-customer-info-name font-bold"
        >
          {part}
        </Text>
      ) : (
        <Text className="order-search-result-customers-customer-info-name font-regular">
          {part}
        </Text>
      );
    });
  };

  const renderTeamMembers = () => {
    return (
      <View className="order-search-result-wrapper">
        <View className="order-search-result-teamMembers">
          {searchResults.map((teamMember, idx, teamMembersArr) => (
            <>
              <View
                className="order-search-result-teamMembers-teamMember"
                key={teamMember?.userId}
                onPress={() => {
                  console.log('teamMember : ', teamMember);
                  onUpdateSearchParameter?.(
                    parameterId,
                    searchKey,
                    teamMember?.userId
                  );
                  setShowSearchWindow?.(false);
                }}
              >
                <Avatar title={teamMember?.name} size={28} />
                <View className="order-search-result-teamMembers-teamMember-info">
                  <Text className="order-search-result-teamMembers-teamMember-info-name font-regular">
                    {highlightMatchingText(teamMember?.name, searchKey)}
                  </Text>
                  <Text className="order-search-result-teamMembers-teamMember-info-mobile font-regular">
                    {teamMember?.mobile?.slice(3)}
                  </Text>
                  <Text className="order-search-result-teamMembers-teamMember-info-bullet font-regular">
                    •
                  </Text>
                  <Text className="order-search-result-teamMembers-teamMember-info-role font-regular">
                    {teamMember?.userType}
                  </Text>
                </View>
              </View>
              {teamMembersArr?.length - 1 > idx && (
                <View className="order-search-result-teamMembers-divider" />
              )}
            </>
          ))}
        </View>
      </View>
    );
  };

  const renderProducts = () => {
    return (
      <View className="order-search-result-wrapper">
        <View className="order-search-result-products">
          {(searchResults as Product[]).map((product, idx, productsArr) => (
            <>
              <View
                className="order-search-result-products-product"
                key={product?.id}
                onPress={() => {
                  console.log('product : ', product);
                  onUpdateSearchParameter?.(parameterId, searchKey, [
                    product?.productVariants?.[0]?.productVariantId!.toString(),
                  ]);
                  setShowSearchWindow?.(false);
                }}
              >
                <View className="order-search-result-products-product-image">
                  <ProductImage
                    productImage={
                      product?.productVariants?.[0]?.assets?.[0]?.redirectUrl
                    }
                  />
                </View>
                <View className="order-search-result-products-product-info">
                  <Text className="order-search-result-products-product-info-name font-semibold">
                    {product?.productVariants?.[0]?.name}
                  </Text>
                  <Text className="order-search-result-products-product-info-tags font-medium">
                    {product?.productVariants?.[0]?.categories?.map(
                      (category: ProductVariantCategory, idx, categories) => {
                        return idx <= 2 ? (
                          <View
                            className="order-search-result-products-product-info-tags-tag"
                            key={category?.categoryId}
                            style={{
                              backgroundColor:
                                tagsColorScheme?.[idx]?.backgroundColor,
                              color: tagsColorScheme?.[idx]?.color,
                            }}
                          >
                            <Text className="order-search-result-products-product-info-tags-tag-text font-semibold">
                              {category?.categoryName}
                            </Text>
                          </View>
                        ) : (
                          <View
                            className="order-search-result-products-product-info-tags-exrta"
                            style={{
                              backgroundColor: '#F0F0F0',
                              color: '#000000',
                            }}
                          >
                            <Text className="order-search-result-products-product-info-tags-exrta-text font-medium">
                              +{categories?.length - 3}
                            </Text>
                          </View>
                        );
                      }
                    )}
                  </Text>
                </View>
              </View>
              {productsArr?.length - 1 > idx && (
                <View className="order-search-result-products-divider" />
              )}
            </>
          ))}
        </View>
      </View>
    );
  };

  const renderCustomers = () => {
    return (
      <View className="order-search-result-wrapper">
        <View className="order-search-result-customers">
          {searchResults.map((customer, idx, customersArr) => (
            <>
              <View
                className="order-search-result-customers-customer"
                key={customer?.id}
                onPress={() => {
                  console.log('customer : ', customer);
                  onUpdateSearchParameter?.(
                    parameterId,
                    searchKey,
                    customer?.id
                  );
                  setShowSearchWindow?.(false);
                }}
              >
                <Avatar title={customer?.name} size={28} />
                <View className="order-search-result-customers-customer-info">
                  <Text className="order-search-result-customers-customer-info-name font-regular">
                    {highlightMatchingText(customer?.name, searchKey)}
                  </Text>
                  <Text className="order-search-result-customers-customer-info-mobile font-regular">
                    {customer?.mobile?.slice(2)}
                  </Text>
                </View>
              </View>
              {customersArr?.length - 1 > idx && (
                <View className="order-search-result-customers-divider" />
              )}
            </>
          ))}
        </View>
      </View>
    );
  };

  const renderSearchResults = () => {
    switch (parameterId) {
      case 'customerId':
        return renderCustomers();
      case 'userId':
        return renderTeamMembers();
      case 'productVariantIds':
        return renderProducts();
      default:
        return null;
    }
  };

  return (
    <View className="order-search-result">
      <Text className="order-search-result-label font-regular">
        {searchResults?.length} result{searchResults?.length > 1 ? 's' : ''}{' '}
        found for "<Text className="font-bold">{value}</Text>"
      </Text>
      {isLoading ? <LoadingSpinner size={'small'} /> : renderSearchResults()}
    </View>
  );
};
