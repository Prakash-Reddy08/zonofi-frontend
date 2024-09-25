import { Drawer, IconButton } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import { titleTruncate } from '@zonofi/common';
import { OfferTooltip } from '@zonofi/seller-design-system';
import {
  ColumnConfig,
  EditLineData,
  ProductVariants,
  SchemeTypes,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useGetProductsListMutation,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  CustomPopUp,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { isArray, isEmpty, isString } from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';
import ProductsList from '../products-list/products-list';

interface ProductListDrawerProps {
  open: boolean;
  onClose?: () => any;
  headingText: string;
  onSelect: (selectedProduct: ProductVariants) => any;
}

export const ProductListDrawer: React.FC<ProductListDrawerProps> = ({
  open,
  onClose,
  headingText,
  onSelect,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const loggedInUserType = useGetLoggedInUserType();

  const [searchKey, setSearchKey] = useState('');
  const [productsData, setProductsData] = useState<ProductVariants[]>([]);

  const [productsListAPI, productsListAPIResponse] =
    useGetProductsListMutation();

  const columnConfig: Record<any, ColumnConfig> = {
    skuCode: {
      name: 'SKU Code',
      isHyperlink: true,
    },
    productTitle: {
      name: 'Product Title',
      field: 'multiLine',
    },
    packSize: {
      name: 'MOQ',
      alignment: 'flex-end',
    },
    margin: {
      name: 'Margin',
      alignment: 'flex-end',
    },
    taxCategory: {
      name: 'Tax',
      alignment: 'flex-end',
    },
    pts: {
      name: 'Price',
      alignment: 'flex-end',
    },
    select: {
      name: '',
      field: 'component',
    },
  };

  useEffect(() => {
    if (open) {
      productsListAPI({
        workspaceId,
        params: {
          pageNo: 1,
          pageSize: 20,
        },
        body: {
          searchKey: searchKey,
        },
      });
    }
  }, [searchKey]);

  useEffect(() => {
    if (
      productsListAPIResponse?.data &&
      productsListAPIResponse?.data?.products
    ) {
      let temp: ProductVariants[] = [];
      productsListAPIResponse?.data?.products.map((item) => {
        temp = [...temp, ...item.productVariants];
      });
      const productVariantData = temp;
      const stateList = isArray(productsListAPIResponse?.data?.products)
        ? productVariantData
        : [];

      const data = stateList?.map((object) => {
        return {
          ...object,
          id: object.id,
          productInCart: 0,
        };
      });
      setProductsData(data);
    }
  }, [productsListAPIResponse]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: { width: '55%', overflowX: 'hidden', zIndex: 999999 },
      }}
    >
      <div
        style={{
          backgroundColor: theme.drawer.header,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: 20,
        }}
      >
        <span
          style={{
            color: theme.text.primary,
            fontSize: 20,
            ...theme.fontConfig.semiBold,
          }}
        >
          {headingText}
        </span>
        <div style={{ display: 'flex', gap: 14 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid #D5DAE3',
              padding: '0 15px',
              background: '#fff',
              borderRadius: 6,
              minWidth: 280,
              gap: 5,
            }}
          >
            <img src={SVGS.SearchIconGrey} style={{ width: 20 }} />
            <input
              placeholder="Search with Customer Name or phone"
              style={{ border: 'none', width: '100%' }}
              onChange={(e) => setSearchKey(e?.target?.value)}
            />
          </div>
          <div></div>
          <IconButton aria-label="close">
            <img
              src={SHARED_SVGS.Default}
              onClick={onClose}
              style={{ cursor: 'pointer' }}
              alt=""
            />
          </IconButton>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          flex: 1,
          overflow: 'hidden',
        }}
      >
        {productsListAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : productsListAPIResponse?.isSuccess &&
          productsListAPIResponse?.data?.products?.length === 0 ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <span style={{ ...theme.fontConfig.regular, textAlign: 'center' }}>
              No Customers Found
            </span>
          </div>
        ) : (
          <ProductsList
            data={productsData ?? []}
            columnConfig={columnConfig}
            onOpenDrawer={function (id: number): void {}}
            selectedIds={[]}
            setSelectedIds={function (ids: number[]): void {}}
            selectedRows={[]}
            setSelectedRows={function (row: any): void {}}
            setSortBy={function (value: string): void {}}
            sortDirection={''}
            setSortDirection={function (value: string): void {}}
            onSelect={onSelect}
          />
        )}
      </div>
    </Drawer>
  );
};
