import React, {
  KeyboardEvent,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import './list.scss';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  InputText,
  SHARED_SVGS,
  Switch,
  TableSkeleton,
  ThemeContext,
  ThemeContextInterface,
} from '@zonofi/shared';
import {
  useAppSelector,
  getConfigByTableKey,
  StringInputItemOptions,
  ListInputItemOptions,
  useProductPriceListMutation,
  dispatch,
  getSelectedFilterIds,
  getAppliedFilters,
  getSearchKey,
  getPaginationKey,
  updatePaginationKey,
  ModifiedList,
  getWorkspaceId,
  getSelectedFilterValues,
  PriceListState,
  useGetProductsListMutation,
  Products,
  InputItem,
  FilterInputs,
} from '@zonofi/seller-rtk-store';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { TexitWithBgColor } from './text-with-bg-color';
import { ProductDetailsDrawer } from '@zonofi/commerce-products-stack';
import { getFormattedAmount } from '@zonofi/common';
import { useLocation } from 'react-router-dom';
import _ from 'lodash';

interface ColumnData {
  sNo: number;
  skuCode: string;
  productTitle: string;
  status: string;
  categories: string;
  id: number;
  sellingPrice: string;
  marginPrice: string;
  price?: string;
  ptr?: string;
  isModified?: boolean;
}
interface InputSet {
  id: string;
  price: string;
  ptr: string;
  isModified: boolean;
}

interface PriceProductListProps {
  priceListData: PriceListState;
  onChange: (key: string, val: any) => any;
  priceListId?: string;
  setAllProductNumber?: (val: number) => void;
  page?: number;
  pageNo: number;
  setPageNo: (val: number) => void;
  pagination?: number;
  pageSize: number;
  setPageSize: (val: number) => void;
  sortDirection?: string;
  setSortDirection?: (val: string) => void;
  sortBy?: string;
  setSortBy?: (val: string) => void;
  modifiedProductsData: any[];
  setModifiedProductsData: React.Dispatch<React.SetStateAction<any[]>>;
  searchKey: string;
  location?: Location;
  modified: boolean;
  modifiedRows: number[];
  isOpenDetailsDrawer: boolean;
  setModified: React.Dispatch<React.SetStateAction<boolean>>;
  selectedStatus?: InputItem[];
  appliedFilters?: FilterInputs;
  getSelectedIds: (key: string) => string[];
  getSelevtedVal?: (key: string) => string[];
  onSelectPage?: (key: number) => void;
  onOpenDrawer: (key: number) => void;
  onCloseDrawer: () => void;
  selectedId: number;
  columnData: ColumnData[];
  columns: any;
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  getColor: any;
  getModifiedData: (key: ModifiedList[]) => ModifiedList[];
  selectedFilters?: [string, InputItem[]][];
  findStatus?: [string, InputItem[]];
  productsResponse?: ReturnType<typeof useGetProductsListMutation>[1];
  productSearchResponse?: ReturnType<typeof useGetProductsListMutation>[1];
  productPriceListRes?: ReturnType<typeof useProductPriceListMutation>[1];
  modifiedColumns: ModifiedList[];
  filteredData: ModifiedList[];
  getUpdatePriceListValue: () => string;
  setFilteredData: React.Dispatch<React.SetStateAction<ModifiedList[]>>;
  temp: ColumnData[];
  setTemp: React.Dispatch<React.SetStateAction<ColumnData[]>>;
  activeRow: number;
  setActiveRow: React.Dispatch<React.SetStateAction<number>>;
  activeInputType: 'price' | 'margin';
  setActiveInputType: React.Dispatch<React.SetStateAction<'price' | 'margin'>>;
  keyboardHandler: (
    itemIndex: number, 
    event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>, 
    field: "ptr" | "price", 
    value: string, 
    item: ColumnData
  ) => void;
  handleInputChange: (
    id: string, 
    field: "price" | "ptr", 
    value: string, 
    productItem: ColumnData
  ) => void
}

export const PriceProductList: React.FC<PriceProductListProps> = ({
  priceListData,
  onChange,
  page,
  priceListId,
  setAllProductNumber,
  sortBy,
  setSortBy,
  sortDirection,
  setSortDirection,
  searchKey,
  getSelectedIds,
  pageNo,
  setPageNo,
  selectedId,
  pageSize,
  setPageSize,
  modifiedProductsData,
  setModifiedProductsData,
  getUpdatePriceListValue,
  productsResponse,
  productSearchResponse,
  productPriceListRes,
  modifiedColumns,
  filteredData,
  setFilteredData,
  onSelectPage,
  getModifiedData,
  temp,
  startRecord,
  endRecord,
  totalRecords,
  getColor,
  setTemp,
  modified,
  setModified,
  activeRow,
  setActiveRow,
  activeInputType,
  setActiveInputType,
  keyboardHandler,
  handleInputChange,
  onOpenDrawer,
  onCloseDrawer,
  columnData,
  columns,
  modifiedRows,
  isOpenDetailsDrawer,
}) => {

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const RupeeSymbol = () => (
    <div
      style={{
        backgroundColor: '#F1F2F4',
        padding: '9px 8px',
      }}
    >
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '14px',
          color: '#414854',
        }}
      >
        ₹
      </span>
    </div>
  );

  const SwitchButton = () => (
    <div style={{ display: 'flex', gap: '8px', marginRight: '12px' }}>
      <Switch
        isEnable={modified}
        onChange={() => {
          setModified(!modified);
          setTemp(modified ? columnData : getModifiedData(modifiedProductsData));
        }}
      />
      <span
        style={{
          fontSize: '14px',
          ...theme.fontConfig.regular,
          color: '#091E42',
        }}
      >
        Show Modified
      </span>
    </div>
  );

  const getRowData = useCallback(() => {
    let tableData = page === 3 ? filteredData : temp;
    if (modifiedProductsData.length > 0) {
      const modifiedIds = modifiedProductsData.map((item) => item.id);
      tableData = tableData.map((item) =>{
        const modifiedItem = modifiedProductsData.find((modItem) => modItem.id === item.id);
        return modifiedItem ? { ...item, ...modifiedItem } : item;
      });
    }
    return tableData?.map((item: ColumnData, index) => {
      const modifiedItem: any =
        modifiedColumns.find((col) => col.id === item?.id) || {};
      return {
        sNo: item?.sNo,
        productTitle: item?.productTitle,
        newBuyingPrice: getFormattedAmount(
          Number(item?.price || item?.sellingPrice)
        ),
        newSellingPrice: getFormattedAmount(
          Number(item?.price || item?.marginPrice)
        ),
        skuCode: {
          title: item?.skuCode,
          isHyperLink: true,
          navigate: () => {
            onOpenDrawer(item?.id);
          },
        },
        status: (
          <TexitWithBgColor
            text={item?.status.toUpperCase()}
            bgColor={getColor(item?.status).bgColor}
            fontColor={getColor(item?.status).fontColor}
          />
        ),
        categories: (
          <TexitWithBgColor
            text={item?.categories}
            bgColor={'#FFF3DC'}
            fontColor={'#B27800'}
          />
        ),
        sellingPrice: getFormattedAmount(Number(item?.sellingPrice)),
        sellingPriceInput: (
          <InputText
            key={index}
            name={'price'}
            placeholder={'Enter'}
            type='number'
            error={
              !getUpdatePriceListValue() &&
              item.ptr !== '' &&
              item.price === ''
            }
            onBlur={(value) => {
              setActiveRow(-1);
              setActiveInputType(undefined);
              handleInputChange(item?.id.toString(), 'price', value, item);
            }}
            value={
              ((item?.isModified && item?.price) ?? item?.price) || 
              ((Number(item?.sellingPrice) > 0 && item?.isModified) ? item?.sellingPrice : '') || ''
            }
            startAdornment={<RupeeSymbol />}
            onKeyDown={(e, value) =>
              keyboardHandler(index, e, 'price', value, item)
            }
            focusInput={activeRow === index && activeInputType === 'price'}
            onFocus={() => {
              setActiveRow(index);
              setActiveInputType('price');
            }}
            inputFieldProps={{
              autoComplete: 'off',
            }}
          />
        ),
        marginPriceInput: (
          <InputText
            key={`${index}-marginPriceInput`}
            name={'ptr'}
            placeholder={'Enter'}
            type='number'
            // error={
            //   !getUpdatePriceListValue() &&
            //   modifiedItem.ptr !== '' &&
            //   modifiedItem.price === ''
            // }
            onBlur={(value) => {
              setActiveRow(-1);
              setActiveInputType(undefined);
              handleInputChange(item?.id.toString(), 'ptr', value, item);
            }}
            value={
              ((item?.isModified && item?.ptr) ?? item?.ptr) ||
              ((Number(item?.marginPrice) && item?.isModified)? item?.marginPrice : '') || ''}
            startAdornment={<RupeeSymbol />}
            // onKeyDown={(e, value) =>
            //   keyboardHandler(index, e, 'price', value, item)
            // }
            // focusInput={activeRow === index && activeInputType === 'price'}
            // onFocus={() => {
            //   setActiveRow(index);
            //   setActiveInputType('price');
            // }}
            inputFieldProps={{
              autoComplete: 'off',
            }}
          />
        ),
        marginPrice: getFormattedAmount(Number(item?.marginPrice)),
      };
    });
  }, [filteredData, temp, modifiedColumns, modifiedProductsData, activeRow, activeInputType]);

  return (
    <div
      className={`price-product-list ${page === 3 && 'price-product-list-page-3'
        }`}
    >
      <CustomHeader
        left={['heading']}
        right={
          page === 2
            ? modified
              ? ['other']
              : ['search', 'filter', 'other', 'pagination']
            : ['search']
        }
        heading={{ text: 'Product List' }}
        filter={{
          stringInputItemOptions: [StringInputItemOptions.skuCode],
          listInputItemOptions: [
            ListInputItemOptions.activeStatus,
            ListInputItemOptions.cfa,
            ListInputItemOptions.divisions,
            ListInputItemOptions.categories,
          ],
        }}
        search={{
          placeholderText: 'Search by SKU Code and Product Title ',
        }}
        pagination={{
          startRecord: startRecord ?? 0,
          endRecord: endRecord ?? 0,
          totalRecords: totalRecords ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil((totalRecords || 0) / pageSize),
          setPageSize: onSelectPage,
          pageSize: pageSize,
        }}
        extraJSXElements={page === 2 ? [<SwitchButton />] : []}
      />
      {page === 2 && (
        <div style={{ zIndex: 1, position: 'relative' }}>
          <AppliedSmartFilterView />
        </div>
      )}
      {productPriceListRes?.isLoading ? (
        <div style={{ height: '100vh', display: 'flex' }}>
          <TableSkeleton columnCount={5} />
        </div>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowData()}
          modifiedRowIndices={!modified ? modifiedRows : []}
          wrapperClassName={'fixActionColumn'}
        // currentActiveIndex={page === 2 ? activeRow : null}
        />
      )}
      <ProductDetailsDrawer
        open={isOpenDetailsDrawer}
        closeDrawer={onCloseDrawer}
        selectedId={selectedId}
      />
    </div>
  );
};

export default PriceProductList;
