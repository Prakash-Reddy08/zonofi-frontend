import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import '../price-list.scss';
import Icon from 'react-native-easy-icon';
import {
  AllInclusiveTable,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import {
  Criteria,
  CriteriaDrawer,
  Details,
  TexitWithBgColor,
} from '@zonofi/commerce-price-list-stack';
import {
  dispatch,
  getConfigByTableKey,
  getPaginationKey,
  getSearchKey,
  getWorkspaceId,
  updateMultipleColumnsState,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  useProductPriceListMutation,
} from '@zonofi/seller-rtk-store';
import { useLocation, useNavigate } from 'react-router-dom';
import { getFormattedAmount } from '@zonofi/common';
import { ProductDetailsDrawer } from '@zonofi/commerce-products-stack';
import { CustomHeader, Z_SVGS } from '@zonofi/seller-design-system';
import {
  useGetIsUserPermitted,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import moment from 'moment';
import { Skeleton } from '@mui/material';
import { margin } from '@mui/system';

interface EditColumnData {
  sNo: number;
  skuCode: string;
  productTitle: string;
  status: string;
  categories: string;
  id: number;
  sellingPrice: string;
  marginPrice: string;
  newBuyingPrice?: string;
  newSellingPrice?: string;
  currentPrice?: string;
}

export const EditPriceList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [cfaNames, setCfaNames] = useState([]);
  const [segments, setSegments] = useState([]);
  const [tableData, setTableData] = useState<EditColumnData[]>([]);
  const [disableEdit, setDisableEdit] = useState(true);
  const [filteredData, setFilteredData] = useState(tableData);
  const [isOpenDeatilsDrawer, setIsOpenDeatilsDrawer] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [customerNames, setCustomerNames] = useState([]);
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState<string>('DESC');
  const [details, setDetails] = useState<{
    name: string;
    code: string;
    startDate?: string;
    endDate?: string;
  }>({
    name: '',
    code: '',
    startDate: '-',
    endDate: '-',
  });
  const [modifiedRows, setModifiedRow] = useState<number[]>([]);
  const [priceListDetails, priceListDetailsResponse] =
    useProductPriceListMutation();
  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const pagination = useAppSelector(getPaginationKey);
  const [isCriteriaDrawerOpen, setIsCriteriaDrawerOpen] = useState(false);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const columnConfig = useAppSelector(
    getConfigByTableKey('priceProductListConfig2')
  );
  const priceListPermission = useGetIsUserPermitted(['price_list_write']);

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  useEffect(() => {
    if (searchKey?.length > 2) {
      const tempData = tableData.filter(
        (item) =>
          item.productTitle.toLowerCase().includes(searchKey.toLowerCase()) ||
          item.skuCode.toLowerCase().includes(searchKey.toLowerCase())
      );
      setFilteredData(tempData);
    } else {
      setFilteredData(tableData);
    }
  }, [searchKey, tableData]);

  const priceListId = useLocation().state.id;
  const totalProducts = location?.state?.totalProducts || 20;

  useEffect(() => {
    if (!selectedPrincipal && !priceListId) return;
    const abortController = new AbortController();
    priceListDetails({
      productPriceList: {
        sellerWorkspaceId: selectedPrincipal,
        pageNo: pageNo,
        pageSize: pageSize,
      },
      dispatchFilters: false,
      includeAllProducts: false,
      priceListId: priceListId,
      abortController,
    });
    return () => {
      abortController.abort();
    };
  }, [selectedPrincipal, priceListId, pageNo, pageSize]);

  useEffect(() => {
    if ((priceListDetailsResponse.isSuccess, priceListDetailsResponse?.data)) {
      const details = priceListDetailsResponse?.data?.priceList?.[0];
      const allCfalNames = details?.cfas?.map((item) => item?.cfaName);
      const allCustomerNames = details?.customers?.map(
        (item) => item?.customerName
      );
      setDetails({
        name: details.name,
        code: details.code,
        startDate: details?.startDate
          ? moment(details?.startDate, 'DD-MM-YYYY HH:mm:ss').format(
              'YYYY-MM-DD'
            )
          : '-',
        endDate: details?.endDate
          ? moment(details?.endDate, 'DD-MM-YYYY HH:mm:ss').format('YYYY-MM-DD')
          : '-',
      });
      setCfaNames(allCfalNames);
      setCustomerNames(allCustomerNames);

      setSegments(details?.segments.map((s) => s.channelName) ?? []);
      const data: any =
        priceListDetailsResponse?.data?.products
          ?.flatMap((x) => x.productVariants)
          .map((pvItems, index) => {
            console.log(
              pvItems,
              columnConfig,
              'pvItems =========================> Hi'
            );
            return {
              sNo: index + 1,
              skuCode: pvItems?.sku,
              productTitle: pvItems?.name || '-',
              status: pvItems?.enabled ? 'ACTIVE' : 'EXPIRED',
              categories:
                pvItems?.categories?.map(
                  (category) => category.categoryName
                )[0] || '-',
              id: pvItems?.productVariantId,

              sellingPrice: pvItems?.mPrice / 100,
              marginPrice: pvItems?.mPTR / 100,
            };
          }) ?? [];

      const modifiedIndices = priceListDetailsResponse?.data?.products?.flatMap(
        (item, index) => (item.isModified ? [index] : [])
      );
      setModifiedRow(modifiedIndices);
      setTableData(data);
      setDisableEdit(false);
    }
  }, [priceListDetailsResponse]);

  useEffect(() => {
    dispatch(
      updateMultipleColumnsState({
        key: 'priceProductListConfig',
        toggleColumns: [
          { toggleColumn: 'sellingPrice', isVisible: false },
          { toggleColumn: 'marginPrice', isVisible: false },
          { toggleColumn: 'newSellingPrice', isVisible: true },
        ],
      })
    );
  }, []);

  useEffect(() => {
    let tempData: EditColumnData[] = [...tableData];
    if (sortBy === 'newBuyingPrice') {
      if (sortDirection === 'ASC') {
        tempData = tempData?.sort(
          (a, b) => Number(a?.newBuyingPrice) - Number(b?.newBuyingPrice)
        );
      } else {
        tempData = tempData?.sort(
          (a, b) => Number(b?.newBuyingPrice) - Number(a?.newBuyingPrice)
        );
      }
    }

    if (sortBy === 'newSellingPrice') {
      if (sortDirection === 'ASC') {
        tempData = tempData?.sort(
          (a, b) => Number(a?.newSellingPrice) - Number(b?.newSellingPrice)
        );
      } else {
        tempData = tempData?.sort(
          (a, b) => Number(b?.newSellingPrice) - Number(a?.newSellingPrice)
        );
      }
    }
    tempData = tempData?.map((item, index) => ({ ...item, sNo: index + 1 }));
    setTableData(tempData);
  }, [sortBy, sortDirection]);

  const getColor = (status: string) => {
    if (status === 'EXPIRED' || status === 'DEACTIVATE') {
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

  const onOpenDrawer = (id: number) => {
    setIsOpenDeatilsDrawer(true);
    setSelectedId(id);
  };

  const onCloseDrawer = () => {
    setIsOpenDeatilsDrawer(false);
    setSelectedId(0);
  };

  const getRowData = useCallback(() => {
    return filteredData?.map((item: EditColumnData, index) => ({
      sNo: item.sNo,
      productTitle: item.productTitle,
      sellingPrice: getFormattedAmount(Number(item.sellingPrice)),
      marginPrice: getFormattedAmount(Number(item.marginPrice)),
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
    }));
  }, [filteredData]);

  const removeSearchKey = () => {
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
  };

  const countModifiedIndices = useMemo(() => {
    let res = 0;

    if (priceListDetailsResponse?.isSuccess) {
      priceListDetailsResponse?.data?.products?.forEach((product) => {
        if (product?.isModified) {
          res++;
        }
      });
    }
    return res;
  }, [priceListDetailsResponse]);

  return (
    <div className="price-list-upload">
      <div className="edit-header">
        <div
          className="header-left"
          onClick={() => {
            navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST);
            removeSearchKey();
          }}
        >
          <div>
            <Icon
              type={'entypo'}
              name={'chevron-thin-left'}
              size={16}
              style={{ top: 2, position: 'relative' }}
            />
          </div>
          {priceListDetailsResponse.isLoading ? (
            <Skeleton animation="wave" width={'144px'} height={'22px'} />
          ) : (
            <>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  textTransform: 'capitalize',
                  fontSize: '16px',
                  color: `${colors.raisinBlack.secondary}`,
                }}
              >
                {details.name}
              </span>
              <TexitWithBgColor
                text={priceListDetailsResponse?.data?.priceList[0]?.status.toUpperCase()}
                bgColor={
                  getColor(
                    priceListDetailsResponse?.data?.priceList[0]?.status.toLocaleUpperCase()
                  ).bgColor
                }
                fontColor={
                  getColor(
                    priceListDetailsResponse?.data?.priceList[0]?.status.toLocaleUpperCase()
                  ).fontColor
                }
              />
            </>
          )}
        </div>
        {priceListDetailsResponse.isLoading ? (
          <Skeleton animation="wave" width={'144px'} height={'22px'} />
        ) : (
          priceListPermission && (
            <div
              className="header-right"
              onClick={() => {
                !disableEdit &&
                  navigate(
                    `${CFA_COMMERCE_APP_ROUTES.PRICE_LIST_UPLOAD}?updatePriceList=true&id=${priceListId}`,
                    {
                      state: {
                        totalProducts: totalProducts,
                      },
                    }
                  );
                removeSearchKey();
              }}
              style={{ cursor: `${disableEdit ? 'not-allowed' : 'pointer'}` }}
            >
              <CustomSvg
                svg={SHARED_SVGS.EditIcon}
                colors={{
                  fill: '#33A7E8',
                }}
                height={20}
                width={20}
                style={{ ...globalStyles.mR4 }}
              />

              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '16px',
                  color: '#33A7E8',
                }}
              >
                Edit Price List
              </span>
            </div>
          )
        )}
      </div>
      <div className="edit-price-list-details">
        <div
          style={{
            backgroundColor: 'white',
            padding: '18px 16px',
            borderRadius: '4px',
          }}
        >
          <Details
            isLoading={priceListDetailsResponse.isLoading}
            name={details.name}
            code={details.code}
            startDate={details.startDate}
            endDate={details.endDate}
          />
          <div className="divider" />
          <Criteria
            isLoading={priceListDetailsResponse.isLoading}
            cfaNames={cfaNames}
            segments={segments}
            customerNames={customerNames}
            totalCount={
              priceListDetailsResponse?.data?.priceList?.[0]?.totalCount
            }
            onShowMore={() => setIsCriteriaDrawerOpen(true)}
          />
        </div>
        <div className="edit-column-header">
          <CustomHeader
            left={['heading']}
            right={['search', 'break', 'pagination']}
            heading={{ text: 'Price List' }}
            pagination={{
              startRecord: priceListDetailsResponse?.data?.startRecord || 0,
              endRecord: priceListDetailsResponse?.data?.endRecord || 0,
              totalRecords: priceListDetailsResponse?.data?.totalRecords || 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage:
                Math.ceil(
                  (priceListDetailsResponse?.data?.totalRecords || 0) / pageSize
                ) || 0,
              setPageSize: setPageSize,
              pageSize: pageSize,
            }}
            subHeaderRight={true}
            subHeading={{
              text: `${countModifiedIndices} of ${
                priceListDetailsResponse?.data?.totalRecords || 0
              } showing modified`,
            }}
            search={{
              placeholderText: 'Search by SKU Code and Product Title',
            }}
          />
          {priceListDetailsResponse.isLoading ? (
            <div style={{ height: '100vh', display: 'flex' }}>
              <TableSkeleton columnCount={5} />
            </div>
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getRowData()}
              modifiedRowIndices={modifiedRows}
              wrapperClassName={'fixActionColumn'}
            />
          )}
          <ProductDetailsDrawer
            open={isOpenDeatilsDrawer}
            closeDrawer={onCloseDrawer}
            selectedId={selectedId}
          />
          {isCriteriaDrawerOpen && priceListDetailsResponse?.data && (
            <CriteriaDrawer
              onCloseDrawer={() => {
                setIsCriteriaDrawerOpen(false);
              }}
              priceListId={priceListId}
              criteria={priceListDetailsResponse?.data?.priceList[0]?.criteria}
              totalCount={
                priceListDetailsResponse?.data?.priceList[0]?.totalCount || 0
              }
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default EditPriceList;
