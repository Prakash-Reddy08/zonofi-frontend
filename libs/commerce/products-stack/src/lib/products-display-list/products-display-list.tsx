/* eslint-disable-next-line */
import {
  Facets,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  getActiveOrder,
  useUpdateActiveOrderItemMutation
} from '@zonofi/seller-rtk-store';
import { colors, ReactTable, titleTruncate, heightPercentageToDPBoundsViewPort as hvp, fontConfig, } from '@zonofi/shared';
import _ from 'lodash';
import { string } from 'prop-types';
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import EasyIcon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native-gesture-handler';
export interface ProductsDisplayListProps {
  facets: Facets[];
  data: any;
  setIsOpen: (state: boolean) => void;
  setEditableView: (state: boolean) => void;
  setSelectedId: (id: number) => void;
}
enum Action {
  add = 'add',
  delete = 'delete',
}

export const ProductsDisplayList: React.FC<ProductsDisplayListProps> = ({
  facets,
  data,
  setIsOpen,
  setEditableView,
  setSelectedId,
}) => {
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const activeOrder = useAppSelector(getActiveOrder);
  const [post, response] = useUpdateActiveOrderItemMutation();
  const [isAddToCart, setIsAddToCart] = useState(false);

  console.log('Rakshit-product',data);
  console.log('Rakshit-product2',activeOrder);
  let productQuantityInCart: number;

  const changeQuantity = (action: Action, productVariantId : string, quantity : number) => {
    !response.isLoading &&
      post({
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          lines: [
            {
              productVariantId: productVariantId,
              quantity: getQuantity(action),
            },
          ],
        },
      });
    function getQuantity(action: Action) {
      switch (action) {
        case Action.add:
          return quantity + 1;
        case Action.delete:
          return quantity - 1;
        default:
          throw new Error('invalid action');
      }
    }
  };

  

  const columns = [
    {
      id: 'sku-code',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              justifyContent: 'center',
              color: '#9295A5',
              fontSize: 12,
              width: '40%',
              height: 14,
              marginLeft: 15,
              font: 'normal normal normal 12px/15px Fira Sans',
              textAlign: 'end',
            }}
          >
            SKU Code
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '50%',
              display: 'flex',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
              height: 44,
              justifyContent: 'flex-end',
              textAlign: 'end',
              color: data.color,
            }}
          >
            {data?.sku}
          </div>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'product-title',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              textAlign: 'start',
              width: 70,
              color: '#9295A5',
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            Product Title
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'flex-start',
              flexDirection: 'row',
              fontSize: 14,
              // width: '100%',
              fontFamily: 'Fira Sans',
              textAlign: 'left',
              color: data.color,
            }}
          >
            {titleTruncate(data?.name ?? '-', 30)}
          </div>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'upc',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              justifyContent: 'flex-end',
              color: '#9295A5',
              fontSize: 12,
              width: '20%',
              height: 14,
              marginLeft: 60,
              font: 'normal normal normal 12px/15px Fira Sans',
              textAlign: 'center',
            }}
          >
            UPC
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '20%',
              display: 'flex',
              flexDirection: 'row',
              fontSize: 14,
              justifyContent: 'flex-end',
              fontFamily: 'Fira Sans',
              textAlign: 'end',
              color: data.color,
              marginLeft: 60,
            }}
          >
            {data?.ean ?? '-'}
          </div>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'base-uom',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              justifyContent: 'flex-start',
              color: '#9295A5',
              fontSize: 12,
              width: '30%',
              height: 14,
              // marginLeft: 10,
              font: 'normal normal normal 12px/15px Fira Sans',
              textAlign: 'start',
            }}
          >
            Base UOM
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '30%',
              display: 'flex',
              flexDirection: 'row',
              fontSize: 14,
              justifyContent: 'flex-end',
              fontFamily: 'Fira Sans',
              color: data.color,
              textAlign: 'end',
            }}
          >
            {data?.baseUom ?? '-'}
          </div>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'mrp',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              width: '22%',
              color: '#9295A5',
              textAlign: 'end',
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            Price
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <span
            style={{
              alignItems: 'center',
              width: '22%',
              display: 'flex',
              justifyContent: 'flex-end',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
              textAlign: 'end',
              color: data.color,
            }}
          >
            <sup>₹</sup>
            {(data?.price / 100 ?? 0).toFixed(2)}
          </span>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'hsn-code',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              textAlign: 'start',
              width: '32%',
              color: '#9295A5',
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            Tax Category
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              justifyContent: 'flex-start',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
              textAlign: 'start',
              // marginLeft: '12%',
              color: data.color,
            }}
          >
            {data?.taxCategory?.name}
          </div>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'drug',
      Header: (dynamicColumn: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              textAlign: 'start',
              // marginLeft: 2,
              width: '40%',
              color: '#9295A5',
              justifyContent: 'flex-end',
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {!_.isNull(facets) && !_.isNull(facets[0]) ? facets[0]?.name : '-'}
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
              // marginLeft: '17%',
              justifyContent: 'flex-end',
              color: data.color,
            }}
          >
            {data?.facet1}
          </div>
        );
      },
    },
    {
      id: 'molecule',
      Header: (dynamicColumn: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              textAlign: 'end',
              // width: 100,
              width: '55%',
              color: '#9295A5',
              justifyContent: 'flex-end',
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {!_.isNull(facets) && !_.isNull(facets[1]) ? facets[1]?.name : '-'}
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '55%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
              // marginLeft: '17%',
              justifyContent: 'flex-end',
              color: data.color,
            }}
          >
            {data?.facet2}
          </div>
        );
      },
    },
    {
      id: 'edit',
      Header: () => {
        return (
          // eslint-disable-next-line react/jsx-no-useless-fragment
          <>
            {editIcon && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  // marginLeft: -60,
                  textAlign: 'start',
                  width: 60,
                  // width: '55%',
                  color: '#9295A5',
                  justifyContent: 'flex-start',
                  font: 'normal normal normal 12px/15px Fira Sans',
                }}
              ></div>
            )}
          </>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              // width: '5%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
              // marginLeft: '17%',
              justifyContent: 'center',
              color: data.color,
            }}
          >
            {editIcon && (
              <div
                style={{
                  marginLeft: '10%',
                  textAlign: 'start',
                }}
              >
                <Icon
                  type={'feather'}
                  name={'edit-2'}
                  size={20}
                  color={'#FFFFFF'}
                  onPress={() => {
                    setIsOpen(true);
                    setEditableView(true);
                    setSelectedId(data?.id);
                    // setEmptyView(false);
                    // setSelectedId(data?.id);
                  }}
                />
              </div>
            )}
          </div>
        );
      },
    },
    {
      id: 'addToCart',
      Header: () => {
        return (
          // eslint-disable-next-line react/jsx-no-useless-fragment
          <>
              <div
                style={{
                  alignItems: 'center',
              width: '40%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
              marginLeft: '35%',
              justifyContent: 'flex-end',
              color: '#9295A5',
                }}
              >Cart status</div>
          </>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              // width: '5%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
              // marginLeft: '17%',
              justifyContent: 'center',
              color: data.color,
            }}
          >
              { !activeOrder?.orderLine?.find((order) => {
                console.log("Rakshit001", order.productVariantId);
                console.log("Rakshit002", parseInt(data.productVariantId));

                if(parseInt(order.productVariantId) === parseInt(data.productVariantId)){
                  productQuantityInCart = order.quantity;
                  return true;
                }
                }) ? ( 
                  <div style={{ width: '5vw' }}>
                  <TouchableOpacity onPress={() => {
                      changeQuantity(Action.add, data.productVariantId, 0);
                      setIsOpen(false);
                    }}>
                  <div
                    style={{
                      backgroundColor: colors.onyx.color,
                      borderRadius: 6,  
                      paddingLeft: 20,
                      paddingRight: 20,
                      paddingTop: 10,
                      paddingBottom: 10,
                      marginTop: 10,
                      marginBottom: 10,
                      alignItems: 'center',
                    }}
                  >
                    <div
                      style={{
                        ...fontConfig.default.medium,
                        fontSize: 12,
                        color: colors.white.color,
                        textAlign: 'center',
                      }}
                    >
                      Add to cart
                    </div>
                  </div>
                  </TouchableOpacity>
                </div>
                ) : 
              <View style={styles.counterContainer}>
              <EasyIcon
                onPress={() => {
                  changeQuantity(Action.delete, data.productVariantId, productQuantityInCart);
                  setIsAddToCart(true);
                }}
                type="antdesign"
                name="minus"
                color={colors.white.color}
                size={22}
                style={styles.incrementButtons}
              />

              <View style={styles.count}>
                {/* <Text> */}
                  {productQuantityInCart}
                {/* </Text> */}
              </View>

              <EasyIcon
                onPress={() => {
                  changeQuantity(Action.add, data.productVariantId, productQuantityInCart);
                }}
                type="antdesign"
                name="plus"
                size={22}
                color={colors.white.color}
                style={styles.incrementButtons}
              />
            </View>
              } 
          </div>
        );
      },
    },
  ];

  const requiredColumns = editIcon
    ? columns.filter((x) =>
        [
          'sku-code',
          'product-title',
          'upc',
          'base-uom',
          'mrp',
          'hsn-code',
          'drug',
          'molecule',
          'edit',
          'addToCart'
        ].includes(x.id)
      )
    : columns.filter((x) =>
        [
          'sku-code',
          'product-title',
          'upc',
          'base-uom',
          'mrp',
          'hsn-code',
          'drug',
          'molecule',
          'addToCart'
        ].includes(x.id)
      );
  return (
    <View
      style={{
        height: '100%',
      }}
    >
      <ReactTable
        columns={requiredColumns}
        padding={5}
        data={data ?? []}
        isCustomer={false}
        navigation={(id: number) => {
          console.log('zonohr',requiredColumns);
          if(requiredColumns?.find((x)=> x.id === 'addToCart')){
          setIsOpen(false);
          }
          setSelectedId(id);
        }}
      />
      {/* ) : ( */}
      {/* <View
          style={{
            marginTop: '19%',
          }}
        >
          <Text
            style={{
              color: 'gray',
              fontSize: 18,
              textAlign: 'center',
            }}
          >
            No Product Data found
          </Text>
        </View>
      )} */}
    </View>
  );
};

const styles= StyleSheet.create({
  counterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.onyx.color,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: hvp(3),
  },
  count: {
    backgroundColor: colors.darkGunmetal.color,
    padding: 12,
  },
  incrementButtons: { paddingHorizontal: 10, paddingVertical: 5 },
});
export default ProductsDisplayList;
	