import React, {
  KeyboardEvent,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import './list.scss';
import {
  AllInclusiveTable,
  Switch,
  TableSkeleton,
  ThemeContext,
  Tooltip,
  globalStyles,
  SegmentTag,
  SegmentTagsPopup,
} from '@zonofi/shared';
import {
  StringInputItemOptions,
  ListInputItemOptions,
  useProductPriceListMutation,
  ModifiedList,
  PriceListState,
  useGetProductsListMutation,
  InputItem,
  FilterInputs,
  Facet,
  ProductSegment,
} from '@zonofi/seller-rtk-store';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { TexitWithBgColor } from './text-with-bg-color';
import { ProductDetailsDrawer } from '@zonofi/commerce-products-stack';
import { getFormattedAmount } from '@zonofi/common';
import { i18nService } from '@zonofi/i18n';
import { ZoInputText } from '@zonofi/zo-components';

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
  facets?: Facet[];
  segments?: ProductSegment[];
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
  setAllInputData: React.Dispatch<React.SetStateAction<InputSet[]>>;
  setModifiedData: React.Dispatch<any[]>;
  activeRow: number;
  setActiveRow: React.Dispatch<React.SetStateAction<number>>;
  activeInputType: 'price' | 'margin';
  setActiveInputType: React.Dispatch<React.SetStateAction<'price' | 'margin'>>;
  keyboardHandler: (
    itemIndex: number,
    event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: 'ptr' | 'price',
    value: string,
    item: ColumnData
  ) => void;
  handleInputChange: (
    id: string,
    field: 'price' | 'ptr',
    value: string,
    productItem: ColumnData
  ) => void;
  setIsSearchFocused?: (val: boolean) => void;
  isSearchFocused?: boolean;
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
  setAllInputData,
  setModifiedData,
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
  setIsSearchFocused,
  isSearchFocused,
}) => {
  const [visibleTagsCount, setVisibleTagsCount] = useState(2);
  const updateVisibleTags = () => {
    if (window.innerWidth < 1460) {
      setVisibleTagsCount(1);
    } else {
      setVisibleTagsCount(2);
    }
  };

  useEffect(() => {
    updateVisibleTags();
    window.addEventListener('resize', updateVisibleTags);
    return () => {
      window.removeEventListener('resize', updateVisibleTags);
    };
  }, []);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const SwitchButton = () => (
    <div style={{ display: 'flex', gap: '8px', marginRight: '12px' }}>
      <Switch
        isEnable={modified}
        onChange={() => {
          setModified(!modified);
          setTemp(
            modified ? columnData : getModifiedData(modifiedProductsData)
          );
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
    if (modifiedProductsData.length > 0 && page !== 3) {
      const modifiedIds = modifiedProductsData.map((item) => item.id);
      tableData = tableData.map((item) => {
        const modifiedItem = modifiedProductsData.find(
          (modItem) => modItem.id === item.id
        );
        return modifiedItem ? { ...item, ...modifiedItem } : item;
      });
    }
    return tableData?.map((item: ColumnData, index) => {
      const modifiedItem: any =
        modifiedColumns.find((col) => col.id === item?.id) || {};
      const priceInputKey = `price-input-${index}`;
      const marginInputKey = `margin-input-${index}`;
      const segments = item?.segments || [];
      const visibleSegments = segments.slice(0, visibleTagsCount);
      const moreSegments = segments.slice(visibleTagsCount);

      return {
        sNo: item?.sNo,
        productTitle: (
          <>
            <div className="primary-font-semibold">{item?.productTitle}</div>{' '}
            <Tooltip
              title={(item?.facets || [])
                ?.map(
                  (item) => `${item?.name}: ${item?.values?.[0]?.facetValue}`
                )
                .join(' • ')}
            >
              <span className="primary-font-regular product-title-with-image-facets">
                {(item?.facets || [])?.map((item, i, arr) => {
                  return `${item?.name}: ${item?.values?.[0]?.facetValue}${
                    i < arr.length - 1 ? ' • ' : ''
                  }`;
                })}
              </span>
            </Tooltip>
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
                gap: 8,
              }}
            >
              {visibleSegments.map((item, index) =>
                item ? (
                  <SegmentTag key={index} mainText={item.segmentName} />
                ) : null
              )}
              {moreSegments.length > 0 && (
                <SegmentTagsPopup tags={moreSegments} />
              )}
            </div>
          </>
        ),
        newBuyingPrice: getFormattedAmount(
          Number(item?.price || item?.sellingPrice)
        ),
        newSellingPrice: getFormattedAmount(
          page === 3
            ? Number(item?.sellingPrice)
            : Number(item?.price || item?.marginPrice)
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
          <ZoInputText
            key={priceInputKey}
            name={'price'}
            placeholder={'Enter'}
            error={
              !getUpdatePriceListValue() && item.ptr !== '' && item.price === ''
            }
            onBlur={(value) => {
              if (
                value &&
                item?.price !== value &&
                i18nService.isValidDecimalCurrency(value)
              ) {
                handleInputChange(item?.id.toString(), 'price', value, item);
              }
            }}
            value={
              item?.isModified && item?.price
                ? i18nService.convertToMajorCurrency(Number(item.price) ?? 0)
                : ''
            }
            startAdornment={i18nService.getCurrencySymbol()}
            onKeyDown={(e, value) =>
              keyboardHandler(index, e, 'price', value, item)
            }
            focusInput={
              !isSearchFocused &&
              activeRow === index &&
              activeInputType === 'price'
            }
            onFocus={() => {
              setActiveRow(index);
              setIsSearchFocused?.(false);
              setActiveInputType('price');
            }}
            inputFieldProps={{
              autoComplete: 'off',
              onChange: (e: { target: { value: string } }) => {
                const raw = e.target.value;
                if (i18nService.isValidDecimalCurrency(raw)) {
                  handleInputChange(item?.id.toString(), 'price', raw, item);
                }
              },
            }}
          />
        ),
        marginPriceInput: (
          <ZoInputText
            key={marginInputKey}
            name={'ptr'}
            placeholder={'Enter'}
            onBlur={(value) => {
              if (
                value &&
                item?.ptr !== value &&
                i18nService.isValidDecimalCurrency(value)
              ) {
                handleInputChange(item?.id.toString(), 'ptr', value, item);
              }
            }}
            value={
              item?.isModified && item?.ptr && item?.ptr !== item?.marginPrice
                ? i18nService.convertToMajorCurrency(Number(item.ptr) ?? 0)
                : ''
            }
            startAdornment={i18nService.getCurrencySymbol()}
            onKeyDown={(e, value) =>
              keyboardHandler(index, e, 'ptr', value, item)
            }
            focusInput={
              !isSearchFocused &&
              activeRow === index &&
              activeInputType === 'margin'
            }
            onFocus={() => {
              setActiveRow(index);
              setIsSearchFocused?.(false);
              setActiveInputType('margin');
            }}
            inputFieldProps={{
              autoComplete: 'off',
              onChange: (e: { target: { value: string } }) => {
                const raw = e.target.value;
                if (i18nService.isValidDecimalCurrency(raw)) {
                  handleInputChange(item?.id.toString(), 'ptr', raw, item);
                }
              },
            }}
          />
        ),
        marginPrice: getFormattedAmount(Number(item?.marginPrice)),
      };
    });
  }, [
    page,
    filteredData,
    temp,
    modifiedProductsData,
    modifiedColumns,
    getColor,
    getUpdatePriceListValue,
    activeRow,
    activeInputType,
    onOpenDrawer,
    setActiveRow,
    setActiveInputType,
    handleInputChange,
    keyboardHandler,
  ]);

  return (
    <div
      className={`price-product-list ${
        page === 3 && 'price-product-list-page-3'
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
          setIsSearchFocused,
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
