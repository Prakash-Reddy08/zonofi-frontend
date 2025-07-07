import React from 'react';
import './order-search-result.scss';
import { Text, View } from '../../common';
import { OrderSearchParameter } from '@zonofi/zono-money-store';
import { Avatar } from '../../components';

interface OrderSearchResultProps {
  searchResults: any[];
  searchParameter?: OrderSearchParameter;
  onUpdateSearchParameter?: (
    paramId: string,
    value: string,
    updateSearchValue?: string
  ) => void;
}

export const OrderSearchResult: React.FC<OrderSearchResultProps> = ({
  searchResults,
  searchParameter = undefined,
  onUpdateSearchParameter = undefined,
}) => {
  console.log('searchParameter from search window : ', searchParameter);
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
                  value,
                  teamMember?.userId
                );
              }}
            >
              <Avatar title={teamMember?.name} size={28} />
              <View className="order-search-result-teamMembers-teamMember-info">
                <Text className="order-search-result-teamMembers-teamMember-info-name font-regular">
                  {highlightMatchingText(teamMember?.name, value)}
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
    );
  };
  //   const renderOrders = () => {
  //     return (
  //       <View className="order-search-result-orders">
  //         {searchResults.map((order, idx, ordersArr) => (
  //           <>
  //             <View
  //               className="order-search-result-orders-customer"
  //               key={order?.id}
  //               onPress={() => {
  //                 console.log('customer : ', order);
  //                 onUpdateSearchParameter(parameterId, value, order?.id);
  //               }}
  //             >
  //               <Avatar title={order?.name} size={28} />
  //               <View className="order-search-result-orders-order-info">
  //                 <Text className="order-search-result-orders-order-info-name font-regular">
  //                   {highlightMatchingText(order?.name, value)}
  //                 </Text>
  //                 <Text className="order-search-result-orders-order-info-mobile font-regular">
  //                   {order?.mobile?.slice(2)}
  //                 </Text>
  //               </View>
  //             </View>
  //             {ordersArr?.length - 1 > idx && (
  //               <View className="order-search-result-orders-divider" />
  //             )}
  //           </>
  //         ))}
  //       </View>
  //     );
  //   };
  const renderProducts = () => {
    return (
      <View className="order-search-result-products">
        {searchResults.map((product, idx, productsArr) => (
          <>
            <View
              className="order-search-result-products-product"
              key={product?.id}
              onPress={() => {
                console.log('product : ', product);
                onUpdateSearchParameter?.(parameterId, value, product?.id);
              }}
            >
              <Avatar title={product?.name} size={28} />
              <View className="order-search-result-products-product-info">
                <Text className="order-search-result-products-product-info-name font-regular">
                  {highlightMatchingText(product?.name, value)}
                </Text>
                <Text className="order-search-result-products-product-info-mobile font-regular">
                  {product?.mobile?.slice(2)}
                </Text>
              </View>
            </View>
            {productsArr?.length - 1 > idx && (
              <View className="order-search-result-products-divider" />
            )}
          </>
        ))}
      </View>
    );
  };
  const renderCustomers = () => {
    return (
      <View className="order-search-result-customers">
        {searchResults.map((customer, idx, customersArr) => (
          <>
            <View
              className="order-search-result-customers-customer"
              key={customer?.id}
              onPress={() => {
                console.log('customer : ', customer);
                onUpdateSearchParameter?.(parameterId, value, customer?.id);
              }}
            >
              <Avatar title={customer?.name} size={28} />
              <View className="order-search-result-customers-customer-info">
                <Text className="order-search-result-customers-customer-info-name font-regular">
                  {highlightMatchingText(customer?.name, value)}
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
    );
  };

  const renderSearchResults = () => {
    switch (parameterId) {
      case 'customerId':
        return renderCustomers();
      case 'userId':
        return renderTeamMembers();
      case 'productVariantId':
        return renderProducts();
      default:
        return renderCustomers();
    }
  };

  return (
    <View className="order-search-result">
      <Text className="order-search-result-label font-regular">
        {searchResults?.length} result{searchResults?.length > 1 ? 's' : ''}{' '}
        found for "<Text className="font-bold">{value}</Text>"
      </Text>
      {renderSearchResults()}
    </View>
  );
};
