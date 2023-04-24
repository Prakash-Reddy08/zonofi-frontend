/* eslint-disable-next-line */
import {
  Facets,
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ReactTable, ThemeContext, titleTruncate } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
export interface ProductsDisplayListProps {
  facets: Facets[];
  data: any;
  setIsOpen: (state: boolean) => void;
  setEditableView: (state: boolean) => void;
  setSelectedId: (id: number) => void;
}

export const ProductsDisplayList: React.FC<ProductsDisplayListProps> = ({
  facets,
  data,
  setIsOpen,
  setEditableView,
  setSelectedId,
}) => {
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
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
                  color={theme.text.primary}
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
        ].includes(x.id)
      );
  return (
    <View
      style={{
        height: '100%',
        marginTop: '1%',
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
      }}
    >
      <ReactTable
        columns={requiredColumns}
        padding={5}
        data={data ?? []}
        isCustomer={false}
        navigation={(id: number) => {
          setIsOpen(true);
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

export default ProductsDisplayList;
