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
} from '@zonofi/seller-rtk-store';
import { CustomHeader } from '@zonofi/seller-design-system';
import { TexitWithBgColor } from './text-with-bg-color';
import { ProductDetailsDrawer } from '@zonofi/commerce-products-stack';
import { getFormattedAmount } from '@zonofi/common';
import { useLocation } from 'react-router-dom';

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
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [modified, setModified] = useState(false);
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

  useEffect(() => {
    if (page === 3) {
      console.log(modifiedColumns, 'modifiedColumns');
      setTemp(modifiedColumns);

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

      setTemp(tempData);
    }
  }, [modifiedColumns, page, sortBy, sortDirection]);

  useEffect(() => {
    if (page === 2) {
      if (cfaIds.length !== 0 || customerIds.length !== 0) {
        productPriceListReq({
          productPriceList: {
            sellerWorkspaceId: selectedPrincipal.sellerId,
            cfaIds: getSelectedIds(ListInputItemOptions.cfa),
            customerIds: customerIds,
            includeDivisions: true,
            includeCfas: true,
            divisionIds: getSelectedIds(ListInputItemOptions.divisions),
          },
        });
      }
    }
  }, [
    cfaIds,
    customerIds,
    productPriceListReq,
    selectedPrincipal.sellerId,
    appliedFilters,
    page,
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
            sNo: index + 1,
            skuCode: pvItems.sku,
            productTitle: pvItems.name || '-',
            status: pvItems.enabled ? 'ACTIVE' : 'EXPIRED',
            categories:
              pvItems.categories?.map((category) => category.categoryName)[0] ||
              '-',
            id: pvItems.productVariantId,
            sellingPrice: pvItems.MRP.toString() || '',
            marginPrice: pvItems.PTR?.toString() || '',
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
          setTemp(modified ? columnData : modifiedData);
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
      index: number,
      field: 'pts' | 'ptr',
      value: string,
      productItem: ColumnData
    ) => {
      const newData = [...allInputData];
      newData[index][field] = value;

      if (newData[index].pts === '' && newData[index].ptr === '') {
        newData[index].isModified = false;
      } else {
        newData[index].isModified = true;
      }

      setAllInputData(newData);

      const tempArr =
        newData
          .filter(
            (item) => item.isModified && item.id === productItem.id.toString()
          )
          .map((item) => ({ ...item, ...productItem }))[0] || null;

      const modifiedArr = [...modifiedData];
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

      setModifiedData(modifiedArr);
      console.log('🚀 ~ PriceProductList ~ modifiedArr:', modifiedArr);
    },
    [allInputData, modifiedData, setAllInputData, setModifiedData]
  );

  const getRowData = useCallback(() => {
    return temp.map((item: ColumnData, index) => ({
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
        <InputText
          key={index}
          name={'sellingPrice'}
          placeholder={item.marginPrice}
          error={
            allInputData[item.sNo - 1]?.ptr !== '' &&
            allInputData[item.sNo - 1]?.pts === ''
          }
          onChange={(e) => {
            e.preventDefault();
            handleInputChange(item.sNo - 1, 'pts', e.target.value, item);
          }}
          value={allInputData[item.sNo - 1]?.pts}
          startAdornment={<RupeeSymbol />}
        />
      ),
      marginPrice: (
        <InputText
          name={'marginPrice'}
          error={
            allInputData[item.sNo - 1]?.pts !== '' &&
            allInputData[item.sNo - 1]?.ptr === ''
          }
          placeholder={item.marginPrice}
          onChange={(e) =>
            handleInputChange(item.sNo - 1, 'ptr', e.target.value, item)
          }
          value={allInputData[item.sNo - 1]?.ptr}
          startAdornment={<RupeeSymbol />}
        />
      ),
    }));
  }, [allInputData, columnData, handleInputChange, temp]);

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
        right={['search', 'filter', 'other']}
        heading={{ text: 'Price List' }}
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
          handleKeyEnter: () => {},
          // renderSearchCard: renderSearchCard,
          // searchData: SearchResponse?.data?.cfas,
          placeholderText: 'Search by CFA Name, Mobile Number, CFA Code',
          showSearchCard: showSearchCard,
        }}
        extraJSXElements={page === 2 ? [<SwitchButton />] : []}
      />
      <AllInclusiveTable
        columns={columns}
        data={getRowData()}
        wrapperClassName={'fixActionColumn'}
      />
      <ProductDetailsDrawer
        open={isOpenDeatilsDrawer}
        closeDrawer={onCloseDrawer}
        selectedId={selectedId}
      />
    </div>
  );
};

export default PriceProductList;
