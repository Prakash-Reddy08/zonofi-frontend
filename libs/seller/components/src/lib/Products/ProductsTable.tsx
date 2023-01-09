import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import _ from 'lodash';
import ReactTable from '../ReactTable';
import {
  getProductsState,
  Product,
  ProductVariantsDaum,
  useAppSelector,
} from '@zonofi/seller-store';
import ProductDetailsDrawer from './ProductDetailsDrawer';
import { BlurView } from '../BlurView';

const ProductsTable = (props) => {
  const state = useAppSelector(getProductsState);
  const [data, setData] = useState<ProductVariantsDaum[]>([]);
  useEffect(() => {
    const stateList = _.isArray(state?.product) ? state.product : [];
    const data = stateList?.map((object) => {
      return { ...object, id: object.id };
    });
    setData(data);
  }, [state?.product]);
  const titleTruncate = (title: string, total: number) => {
    return title && title.length > total
      ? `${title.substring(0, total - 5)}...`
      : title;
  };
  const [isOpen, setIsOpen] = React.useState(false);
  console.log(data, 'products data');
  const [selectedId, setSelectedId] = useState('');
  const columns = useMemo(
    () => [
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
                width: 90,
                height: 14,
                marginLeft: 15,
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              SKU Code
            </div>
          );
        },
        accessor: (data: ProductVariantsDaum) => {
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
              }}
            >
              {/* {data?.variants[0]?.sku ?? '-'} */}
              {data?.sku}
            </div>
          );
        },
        alignment: 'flex-end',
      },
      {
        id: 'sku-name',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-start',
                textAlign: 'right',
                width: 100,
                color: '#9295A5',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              SKU Name
            </div>
          );
        },
        accessor: (data: ProductVariantsDaum) => {
          return (
            <div
              style={{
                alignItems: 'center',
                display: 'flex',
                justifyContent: 'flex-start',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'left',
              }}
            >
              {titleTruncate(data?.translations[0]?.name ?? '-', 21)}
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
                width: '40%',
                height: 14,
                marginLeft: 20,
                font: 'normal normal normal 12px/15px Fira Sans',
                textAlign: 'center',
              }}
            >
              UPC
            </div>
          );
        },
        accessor: (data: ProductVariantsDaum) => {
          return (
            <div
              style={{
                alignItems: 'center',
                width: '40%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                justifyContent: 'flex-end',
                fontFamily: 'Fira Sans',
                color: 'white',
                textAlign: 'end',
              }}
            >
              {data?.productVariantAttribute?.ean ?? '-'}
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
                justifyContent: 'flex-end',
                color: '#9295A5',
                fontSize: 12,
                width: '40%',
                height: 14,
                marginLeft: 10,
                font: 'normal normal normal 12px/15px Fira Sans',
                textAlign: 'end',
              }}
            >
              Base UOM
            </div>
          );
        },
        accessor: (data: ProductVariantsDaum) => {
          return (
            <div
              style={{
                alignItems: 'center',
                width: '40%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                justifyContent: 'flex-end',
                fontFamily: 'Fira Sans',
                color: 'white',
                textAlign: 'end',
              }}
            >
              {data?.productVariantAttribute?.baseUom ?? '-'}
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
                justifyContent: 'flex-end',
                width: '24%',
                color: '#9295A5',
                textAlign: 'end',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Price
            </div>
          );
        },
        accessor: (data: ProductVariantsDaum) => {
          return (
            <span
              style={{
                alignItems: 'center',
                width: '30%',
                display: 'flex',
                justifyContent: 'flex-end',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'end',
              }}
            >
              {data?.productVariantPrices[0]?.price}
              {/* {data?.variants[0]?.productVariantPrices[0]?.price ?? '-'} */}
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
                justifyContent: 'flex-end',
                textAlign: 'start',
                width: '30%',
                color: '#9295A5',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Tax Category
            </div>
          );
        },
        accessor: (data: ProductVariantsDaum) => {
          return (
            <div
              style={{
                alignItems: 'center',
                width: '40%',
                display: 'flex',
                justifyContent: 'flex-end',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'start',
              }}
            >
              {data?.taxCategory?.name}
            </div>
          );
        },
        alignment: 'flex-end',
      },
      {
        id: 'description',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-start',
                width: '10%',
                color: '#9295A5',
                textAlign: 'start',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Description
            </div>
          );
        },
        accessor: (data: ProductVariantsDaum) => {
          return (
            <div
              style={{
                alignItems: 'center',
                width: '130px',
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                // textAlign: 'start',
                textAlign: 'center',
              }}
            >
              {titleTruncate(
                data?.translations[0]?.shortDescription ?? '-',
                21
              )}
            </div>
          );
        },
        alignment: 'flex-start',
      },
      {
        id: 'franchise',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                textAlign: 'right',
                marginLeft: 2,
                width: 100,
                color: '#9295A5',

                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Franchise
            </div>
          );
        },
        accessor: (data: ProductVariantsDaum) => {
          return (
            <div
              style={{
                alignItems: 'center',
                width: '60%',
                display: 'flex',
                textAlign: 'center',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                // marginLeft: '17%',
                justifyContent: 'center',
              }}
            >
              {/* {data?.facetValues[1]?.code ?? '-'} */}
              {'-'}
            </div>
          );
        },
      },
      {
        id: 'brand',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                marginLeft: 2,
                textAlign: 'right',
                width: 100,
                color: '#9295A5',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Brand
            </div>
          );
        },
        accessor: (data: ProductVariantsDaum) => {
          return (
            <div
              style={{
                alignItems: 'center',
                width: '60%',
                display: 'flex',
                textAlign: 'center',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                // marginLeft: '17%',
                justifyContent: 'center',
              }}
            >
              {/* {data?.facetValues[0]?.code ?? '-'} */}
              {'-'}
            </div>
          );
        },
      },
    ],
    []
  );

  return (
    <View style={{ height: '100%' }}>
      <br />
      {/* {isOpen && (
        <View
          style={[
            StyleSheet.absoluteFill,
            { opacity: 0.18, backgroundColor: '#fff' },
          ]}
        />
      )} */}
      {data?.length > 0 ? (
        <ReactTable
          columns={columns}
          padding={5}
          data={data ?? []}
          isloading={state?.productLoadingState}
          isCustomer={false}
          navigation={(id) => {
            setIsOpen(true);
            setSelectedId(id);
          }}
        />
      ) : (
        <View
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
      )}
      <ProductDetailsDrawer
        open={isOpen}
        closeDrawer={() => setIsOpen(false)}
      />
    </View>
  );
};

const styles = EStyleSheet.create({});

export default ProductsTable;
