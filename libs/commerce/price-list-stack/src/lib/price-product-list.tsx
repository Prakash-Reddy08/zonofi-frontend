import React, { useCallback, useContext, useEffect, useState } from 'react';
import './list.scss';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  InputText,
  SHARED_SVGS,
  Switch,
  ThemeContext,
} from '@zonofi/shared';
import {
  useAppSelector,
  getConfigByTableKey,
  StringInputItemOptions,
  ListInputItemOptions,
  useProductPriceListMutation,
  getCfaCustomerIds,
  getPrincipalWorkspaceDetails,
  dispatch,
  addModifiedList,
  getModifiedList,
  getSelectedFilterIds,
  getAppliedFilters,
  getSearchKey,
  getPaginationKey,
  updatePaginationKey,
  ModifiedList,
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
  pts?: string;
  ptr?: string;
}
interface InputSet {
  id: string;
  pts: string;
  ptr: string;
  isModified: boolean;
}

interface PriceProductListProps {
  setAllProductNumber?: (val: number) => void;
  page?: number;
}

export const PriceProductList = (props: PriceProductListProps) => {
  const { setAllProductNumber, page } = props;
  const [temp, setTemp] = useState<ColumnData[]>([]);
  const [columnData, setColumnData] = useState<ColumnData[]>([]);
  const [allInputData, setAllInputData] = useState<InputSet[]>([
    {
      id: '',
      pts: '',
      ptr: '',
      isModified: false,
    },
  ]);
  const [isOpenDeatilsDrawer, setIsOpenDeatilsDrawer] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [modifiedData, setModifiedData] = useState<any>([]);
  const currentTheme = useContext(ThemeContext);
  const [modified, setModified] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [sortDirection, setSortDirection] = useState<string>('DESC');
  const location = useLocation();
  const [sortBy, setSortBy] = useState(
    location?.state?.importSource === 'manual' ? 'pts' : ''
  );
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const { theme } = currentTheme;
  const columnConfig = useAppSelector(
    getConfigByTableKey('priceProductListConfig')
  );
  const [productPriceListReq, productPriceListRes] =
    useProductPriceListMutation();
  const getCfaAndCustomerId = useAppSelector(getCfaCustomerIds);
  const { cfaIds, customerIds } = getCfaAndCustomerId;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    () => {}
  );
  const modifiedColumns = useAppSelector(getModifiedList);
  const [filteredData, setFilteredData] = useState(modifiedColumns);
  const searchKey = useAppSelector(getSearchKey) || '';
  const selectedFilters =
    (appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem)) ||
    [];
  const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
  const selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
  const pagination = useAppSelector(getPaginationKey) || 0;
  const [pageSize, setPageSize] = useState(pagination);

  useEffect(() => {
    if (page === 3) {
      let tempData = [...modifiedColumns];
      if (sortBy === 'newBuyingPrice') {
        if (sortDirection === 'ASC') {
          tempData = tempData?.sort((a, b) => Number(a?.pts) - Number(b?.pts));
        } else {
          tempData = tempData?.sort((a, b) => Number(b?.pts) - Number(a?.pts));
        }
      }

      if (sortBy === 'newSellingPrice') {
        if (sortDirection === 'ASC') {
          tempData = tempData?.sort((a, b) => Number(a?.ptr) - Number(b?.ptr));
        } else {
          tempData = tempData?.sort((a, b) => Number(b?.ptr) - Number(a?.ptr));
        }
      }
      tempData = tempData.map((item, index) => ({ ...item, sNo: index + 1 }));
      setFilteredData(tempData);
    }
  }, [modifiedColumns, page, sortBy, sortDirection]);

  useEffect(() => {
    if (page === 3) {
      if (searchKey.length > 2) {
        const tempData = modifiedColumns.filter(
          (item: ModifiedList) =>
            item.productTitle.toLowerCase().includes(searchKey.toLowerCase()) ||
            item.skuCode.toLowerCase().includes(searchKey.toLowerCase())
        );
        setFilteredData(tempData);
      } else {
        setFilteredData(modifiedColumns);
      }
    }
  }, [searchKey, modifiedColumns, page]);

  const isFilterEmpty = () => {
    if (
      getSelectedIds(ListInputItemOptions.cfa).length === 0 &&
      getSelectedIds(ListInputItemOptions.divisions).length === 0
    ) {
      return true;
    }
    return false;
  };

  useEffect(() => {
    if (page === 2) {
      if (searchKey.length >= 3) {
        productPriceListReq({
          productPriceList: {
            sellerWorkspaceId: selectedPrincipal.sellerId,
            searchKey: searchKey,
          },
          dispatchFilters: isFilterEmpty(),
        });
      }
    }
  }, [selectedPrincipal.sellerId, searchKey, productPriceListReq]);

  useEffect(() => {
    if (page === 2) {
      if (searchKey?.length === 0) {
        productPriceListReq({
          productPriceList: {
            sellerWorkspaceId: selectedPrincipal.sellerId,
            skuCode:
              appliedFilters?.stringInputItem?.[
                StringInputItemOptions.skuCode
              ] || '',
            cfaIds:
              getSelectedIds(ListInputItemOptions.cfa).length === 0
                ? cfaIds
                : getSelectedIds(ListInputItemOptions.cfa),
            customerIds:
              getSelectedIds(ListInputItemOptions.divisions).length === 0
                ? customerIds
                : getSelectedIds(ListInputItemOptions.divisions),
            includeDivisions: true,
            includeCfas: true,
            pageNo: pageNo,
            pageSize: pageSize,
            includeCategoryCodesList: true,
            statusFilter: selectedStatus
              ?.filter((x) => x.selected)
              .map((x) => x.id)
              .toString(),
          },
          dispatchFilters: isFilterEmpty(),
        });
      }
    }
  }, [
    cfaIds,
    customerIds,
    productPriceListReq,
    selectedPrincipal.sellerId,
    page,
    appliedFilters,
    searchKey,
    pageNo,
    pageSize,
  ]);

  useEffect(() => {
    if (productPriceListRes.isSuccess) {
      const inputData: InputSet[] = [];
      const data = productPriceListRes.data?.products
        ?.flatMap((x) => x.productVariants)
        .map((pvItems, index) => {
          inputData.push({
            id: pvItems.productVariantId.toString(),
            pts: '',
            ptr: '',
            isModified: false,
          });
          return {
            sNo: (pageNo - 1) * pageSize + index + 1,
            skuCode: pvItems.sku,
            productTitle: pvItems.name || '-',
            status: pvItems.enabled ? 'ACTIVE' : 'EXPIRED',
            categories:
              pvItems.categories?.map((category) => category.categoryName)[0] ||
              '-',
            id: pvItems.productVariantId,
            sellingPrice: (pvItems.price / 100).toString() || '',
            marginPrice: ((pvItems.PTR || 0) / 100)?.toString() || '',
          };
        });
      setColumnData(data);
      setTemp(data);
      setAllInputData(inputData);
      setAllProductNumber &&
        setAllProductNumber(productPriceListRes.data?.endRecord || 0);
    }
  }, [productPriceListRes]);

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
    <div style={{ display: 'flex', gap: '8px' }}>
      <Switch
        isEnable={modified}
        onChange={() => {
          setModified(!modified);
          setTemp(modified ? columnData : modifiedColumns);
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

  const getColor = (status: string) => {
    if (status === 'EXPIRED') {
      return {
        bgColor: '#C935321A',
        fontColor: '#C93532',
      };
    } else if (status === 'SCHEDULED') {
      return {
        bgColor: '#DBE9FF',
        fontColor: '#0067FF',
      };
    } else if (status === 'DRAFT') {
      return {
        bgColor: '#F1F2F4',
        fontColor: '#626F86',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };

  const handleInputChange = useCallback(
    (
      id: string,
      field: 'pts' | 'ptr',
      value: string,
      productItem: ColumnData
    ) => {
      const newData = allInputData.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      );

      const updatedItem = newData.find((item) => item.id === id);

      if (updatedItem) {
        updatedItem.isModified = !(
          updatedItem.pts === '' && updatedItem.ptr === ''
        );
      }

      setAllInputData(newData);

      const tempArr =
        newData
          .filter(
            (item) => item.isModified && item.id === productItem.id.toString()
          )
          .map((item) => ({
            ...item,
            ...productItem,
            pts: item.pts,
            ptr: item.ptr,
          }))[0] || null;

      let modifiedArr = [...modifiedData];
      const exists = modifiedArr.findIndex(
        (data) => data?.id === productItem.id
      );

      if (exists !== -1) {
        if (tempArr) {
          modifiedArr[exists] = { ...modifiedArr[exists], ...tempArr };
        } else {
          modifiedArr.splice(exists, 1);
        }
      } else if (tempArr) {
        modifiedArr.push(tempArr);
      }
      modifiedArr = modifiedArr.map((item, index) => ({
        ...item,
        sNo: index + 1,
      }));
      setModifiedData(modifiedArr);
    },
    [allInputData, modifiedData, setAllInputData, setModifiedData]
  );

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const getRowData = useCallback(() => {
    const tableData = (page === 3 ? filteredData : temp);
    return tableData?.map((item: ColumnData) => {
      const modifiedItem: any =
        modifiedColumns.find((col) => col.id === item.id) || {};
      const handleBlur = (field: 'pts' | 'ptr', value: string) => {
        handleInputChange(item.id.toString(), field, value, item);
      };

      return {
        sNo: item.sNo,
        productTitle: item.productTitle,
        newBuyingPrice: getFormattedAmount(Number(item.pts)),
        newSellingPrice: getFormattedAmount(Number(item.ptr)),
        skuCode: {
          title: item.skuCode,
          isHyperLink: true,
          navigate: () => {
            onOpenDrawer(item.id);
          },
        },
        status: (
          <TexitWithBgColor
            text={item.status.toUpperCase()}
            bgColor={getColor(item.status).bgColor}
            fontColor={getColor(item.status).fontColor}
          />
        ),
        categories: (
          <TexitWithBgColor
            text={item.categories}
            bgColor={'#FFF3DC'}
            fontColor={'#B27800'}
          />
        ),
        sellingPrice: (
          <div onBlur={(e) => e.stopPropagation()}>
            <InputText
              key={item.id}
              name={'sellingPrice'}
              placeholder={item.sellingPrice}
              error={modifiedItem.ptr !== '' && modifiedItem.pts === ''}
              onChange={(e) => {
                e.preventDefault();
                handleInputChange(
                  item.id.toString(),
                  'pts',
                  e.target.value,
                  item
                );
              }}
              inputFieldProps={{
                onBlur: (e) => {
                  e.preventDefault();
                  handleBlur('pts', e.target.value);
                },
              }}
              value={modifiedItem.pts || ''}
              startAdornment={<RupeeSymbol />}
            />
          </div>
        ),
        marginPrice: (
          <InputText
            name={'marginPrice'}
            error={modifiedItem.pts !== '' && modifiedItem.ptr === ''}
            placeholder={item.marginPrice}
            onChange={(e) => {
              e.preventDefault();
              handleInputChange(
                item.id.toString(),
                'ptr',
                e.target.value,
                item
              );
            }}
            inputFieldProps={{
              onBlur: (e) => {
                e.preventDefault();
                handleBlur('ptr', e.target.value);
              },
            }}
            value={modifiedItem.ptr || ''}
            startAdornment={<RupeeSymbol />}
          />
        ),
      };
    });
  }, [filteredData, handleInputChange, temp, modifiedColumns]);

  const onOpenDrawer = (id: number) => {
    setIsOpenDeatilsDrawer(true);
    setSelectedId(id);
  };

  const onCloseDrawer = () => {
    setIsOpenDeatilsDrawer(false);
    setSelectedId(0);
  };

  useEffect(() => {
    if (page === 2) {
      dispatch(addModifiedList(modifiedData));
    }
  }, [modifiedData, page]);

  return (
    <div className="from-header">
      <CustomHeader
        left={['heading']}
        right={
          page === 2 ? ['search', 'filter', 'other', 'pagination'] : ['search']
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
          startRecord: productPriceListRes?.data?.startRecord ?? 0,
          endRecord: productPriceListRes?.data?.endRecord ?? 0,
          totalRecords: productPriceListRes.data?.total ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(
            (productPriceListRes.data?.total || 0) / pageSize
          ),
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
      <div style={{ zIndex: -1 }}>
        <AllInclusiveTable
          columns={columns}
          data={getRowData()}
          wrapperClassName={'fixActionColumn'}
        />
      </div>
      <ProductDetailsDrawer
        open={isOpenDeatilsDrawer}
        closeDrawer={onCloseDrawer}
        selectedId={selectedId}
      />
    </div>
  );
};

export default PriceProductList;
