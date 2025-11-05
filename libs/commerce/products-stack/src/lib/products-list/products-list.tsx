import React from 'react';
import { AllInclusiveTable } from '@zonofi/shared';
import {
  ColumnKey,
  ColumnConfig,
  ProductVariants,
  EditLineData,
  Product,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import './product-list.scss';
import { ProductsTable } from '../products-table/products-table';
import { useProductsList } from './use-products-list';

export interface ProductsListProps {
  data: ProductVariants[];
  onOpenDrawer: (id: number, productId?: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  selectedRows: any[];
  setSelectedRows: (row: any) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig> | undefined;
  orderData?: EditLineData[];
  setOrderData?: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string,
    addMultipleLines?: EditLineData[],
    fromAddProduct?: boolean
  ) => void;
  editOrder?: boolean;
  onClickEdit?: (id: number, productId?: number) => any;
  onClickDisableEnable?: (selectedProductId: number, productId: number) => any;
  addingProductToOrder?: boolean;
  categoryEdit?: boolean;
  categoryActionType?: string;
  onSelect?: (selectedProduct: ProductVariants) => any;
  enableProducts?: boolean;
  disableProducts?: boolean;
  setIsOpenDetailsDrawer?: (value: boolean) => void;
  productsResponse?: Product[];
  onClickParentSKU?: (productId: number) => void;
  selectedVariantsIds?: number[];
  setSelectedVariantIds?: React.Dispatch<React.SetStateAction<number[]>>;
  shareCatalogueOpen?: boolean;
  deleteProducts?: boolean;
  selectedDeleteIds?: number[];
  setSelectedDeleteIds?: React.Dispatch<React.SetStateAction<number[]>>;
}

export const ProductsList: React.FC<ProductsListProps> = ({
  data,
  onOpenDrawer,
  selectedIds,
  setSelectedIds,
  setSortBy,
  sortDirection,
  setSortDirection,
  selectedRows,
  setSelectedRows,
  columnConfig,
  orderData,
  setOrderData,
  editOrder = false,
  onClickEdit,
  onClickDisableEnable,
  addingProductToOrder,
  categoryEdit,
  categoryActionType,
  onSelect,
  enableProducts,
  disableProducts,
  setIsOpenDetailsDrawer,
  productsResponse,
  onClickParentSKU,
  selectedVariantsIds,
  setSelectedVariantIds,
  shareCatalogueOpen,
  deleteProducts,
  selectedDeleteIds,
  setSelectedDeleteIds,
}) => {
  const { columns, tableParams, getRowCellDataMap, getGroupedProductTableMap } =
    useProductsList({
      data,
      onOpenDrawer,
      selectedIds,
      setSelectedIds,
      setSortBy,
      sortDirection,
      setSortDirection,
      selectedRows,
      setSelectedRows,
      columnConfig,
      orderData,
      setOrderData,
      editOrder,
      onClickEdit,
      onClickDisableEnable,
      addingProductToOrder,
      categoryEdit,
      categoryActionType,
      onSelect,
      enableProducts,
      disableProducts,
      setIsOpenDetailsDrawer,
      productsResponse,
      selectedVariantsIds,
      setSelectedVariantIds,
      shareCatalogueOpen,
      deleteProducts,
      selectedDeleteIds,
      setSelectedDeleteIds,
    });

  if (productsResponse) {
    return (
      <ProductsTable
        columns={columns}
        data={getGroupedProductTableMap(productsResponse ?? [])}
        onClickParentSKU={onClickParentSKU}
      />
    );
  }

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(data ?? [])}
      containerRef={tableParams.containerRef}
      currentActiveIndex={tableParams.currentActiveIndex}
      listItemRefs={tableParams.listItemRefs}
      wrapperClassName="fixActionColumn product-data-table"
      showFixedColumnShadow={onSelect && true}
      headerPaddingLeft={onSelect && 32}
      rowPaddingLeft={onSelect && 32}
    />
  );
};

export default ProductsList;
