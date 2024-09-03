import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import {
  ColumnConfig,
  getAppliedFilters,
  getCurrentChannel,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  ListInputItemOptions,
  useAppSelector,
  useGetCfaProductsListMutation,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import LoadingButton from '@mui/lab/LoadingButton';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  colors,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import React, {
  KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { data } from './dummydata';
import { getFormattedAmount } from '@zonofi/common';
import _ from 'lodash';
import { PriceListItemForPayload } from '../chat-action-send-prices-drawer-new';
import { COMMS_SVGS } from '../../../../assets';

export interface SendPriceListTableProps {
  priceStateData: any;
  onChange: (key: string, val: any) => any;
  selectedOption: Array<string>;
  setSelectedOption: (val: string[]) => void;
  currentStep: number;
  setSelectedPriceListItem: (val: PriceListItemForPayload[]) => void;
  selectedPriceListItem: PriceListItemForPayload[];
  searchPriceListAPI: any;
  searchPriceListAPIResponse: any;
}

export default function SendPriceListTable(props: SendPriceListTableProps) {
  const {
    onChange,
    currentStep,
    selectedPriceListItem,
    setSelectedPriceListItem,
    searchPriceListAPI,
    searchPriceListAPIResponse,
  } = props;
  const [productData, setProductData] = useState<PriceListItemForPayload[]>([]);
  const [pagewiseData, setPageWiseData] = useState<
    Record<number, PriceListItemForPayload[]>
  >({});

  const [pageNo, setPageNo] = useState(1);
  const [sortDirection, setSortDirection] = useState<string>('DESC');
  const [activeRowInput, setActiveRowInput] = useState<number>(0);
  const [cfaPincodeString, setCfaPincodeString] = useState<{
    pincode: string;
    cfa: string;
  }>({ pincode: '', cfa: '' });
  const [customerProductsAPI, customerProductsAPIResponse] =
    useGetCfaProductsListMutation();
  const [getCustomerDetails, getCustomerDetailsResponse] =
    useLazySearchCustomerQuery();
  const [stopFurtherPriceListSearches, setStopFurtherPriceListSearches] =
    useState(false);

  const { theme } = React.useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  React.useEffect(() => {
    if (!stopFurtherPriceListSearches) {
      searchPriceListAPI({
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: currentChannel?.sellerWorkspaceId || workspaceId,
      });
    }
  }, []);

  React.useEffect(() => {
    if (currentStep === 1 && !stopFurtherPriceListSearches) {
      searchPriceListAPI({
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: currentChannel?.sellerWorkspaceId || workspaceId,
        productVariantIds:
          selectedPriceListItem?.map((item) =>
            item.productVariantId.toString()
          ) || [],
      });
      setStopFurtherPriceListSearches(true);
    }
  }, [currentStep]);

  React.useEffect(() => {
    if (searchPriceListAPIResponse?.isSuccess && currentStep === 1) {
      let exisitingSelectedProductData = selectedPriceListItem;
      exisitingSelectedProductData = exisitingSelectedProductData.map(
        (item) => {
          const newPrice =
            searchPriceListAPIResponse?.data?.products.find(
              (fp) => fp?.productVariants?.[0]?.id === item?.productVariantId
            )?.productVariants?.[0]?.price / 100;
          return { ...item, pts: newPrice };
        }
      );

      setSelectedPriceListItem(exisitingSelectedProductData);
    }
  }, [searchPriceListAPIResponse]);

  const tableConfig: Record<any, ColumnConfig> = {
    sNo: {
      name: 'S. No',
      isVisible: false,
    },
    productTitle: {
      name: 'Product Title',
      field: 'checkboxNavigate',
      isCheckboxField: true,
    },
    price: {
      name: 'Price',
      isComponent: true,
      sortField: 'price',
      alignment: 'flex-end',
      isVisible: true,
    },
    newPrice: {
      name: 'Price',
      alignment: 'flex-end',
      field: 'component',
      isVisible: false,
    },
    action: {
      name: '',
      field: 'component',
      isVisible: false,
    },
  };

  const checkboxData = {
    checkboxIcon:
      selectedPriceListItem?.length > 0
        ? productData?.every((x) =>
            selectedPriceListItem?.some(
              (item) => item.productVariantId === x.productVariantId
            )
          )
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (productData.length !== selectedPriceListItem.length) {
        const data = [];
        setSelectedPriceListItem([]);
        for (let i = 0; i < productData.length; i++) {
          data.push({
            productVariantId: Number(productData[i].productVariantId),
            name: productData[i].name,
            ptr: productData[i].ptr,
            pts: productData[i].pts,
            cfas: productData[i].cfas,
            sku: productData[i].sku,
          });
        }
        setSelectedPriceListItem(data);
      } else {
        setSelectedPriceListItem([]);
      }
      onChange('totalSelectedItem', selectedPriceListItem.length);
    },
  };

  if (currentStep === 1) {
    tableConfig['newPrice'].isVisible = true;
    tableConfig['action'].isVisible = true;
    tableConfig['price'].isVisible = false;
    tableConfig['productTitle'].isCheckboxField = false;
    tableConfig['sNo'].isVisible = true;
  } else {
    tableConfig['newPrice'].isVisible = false;
    tableConfig['action'].isVisible = false;
    tableConfig['price'].isVisible = true;
    tableConfig['productTitle'].isCheckboxField = true;
    tableConfig['sNo'].isVisible = false;
  }
  const columns = useReactTableCell(
    tableConfig,
    () => {},
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    '',
    checkboxData
  );

  const getString = (text: string, fontSize?: string) => {
    return (
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: fontSize || '14px',
          color: '#1D1D22',
          textTransform: 'capitalize',
        }}
      >
        {text}
      </span>
    );
  };

  const keyboardHandler = (
    actionType: string,
    itemIndex: number,
    event?: KeyboardEvent<HTMLInputElement>
  ) => {
    if (actionType === 'blur') {
      setActiveRowInput(-1);
    } else if (event.shiftKey && event.code === 'Tab') {
      event.preventDefault();
      if (itemIndex === 0) {
        return;
      }
      const nextIndex = itemIndex - 1;
      setActiveRowInput(nextIndex);
    } else if (event.key === 'Tab') {
      event.preventDefault();
      // if (itemIndex === selectedOptions?.length - 1) {
      //   return;
      // }
      const nextIndex = itemIndex + 1;
      setActiveRowInput(nextIndex);
    }
  };

  const onSelection = (id: string) => {
    let data = [...selectedPriceListItem];
    if (data.find((item) => item.productVariantId.toString() === id)) {
      data = data.filter((item) => item.productVariantId.toString() !== id);
    } else {
      const currentData = productData.find(
        (item) => item?.productVariantId.toString() === id
      );
      currentData &&
        data.push({
          productVariantId: Number(id),
          name: currentData.name,
          ptr: currentData.ptr,
          pts: currentData.pts,
          cfas: currentData.cfas,
          sku: currentData.sku,
        });
    }
    setSelectedPriceListItem(data);
    onChange('totalSelectedItem', selectedPriceListItem.length);
  };

  const loadMore = () => {
    setPageNo(pageNo + 1);
  };

  // Ref for the IntersectionObserver instance
  // Ref for the last element
  const lastElementRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const lastElement = lastElementRef.current;

    if (!container || !lastElement) return;

    const handleScroll = () => {
      // Check if the bottom of the last element is visible in the container
      const containerBottom = container.getBoundingClientRect().bottom;
      const lastElementBottom = lastElement.getBoundingClientRect().bottom;

      if (lastElementBottom <= containerBottom) {
        loadMore();
      }
    };

    // Attach scroll event listener
    container.addEventListener('scroll', handleScroll);

    // Call handleScroll initially to check if we need to load more items
    handleScroll();

    // Cleanup event listener on unmount
    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [data, loadMore]);

  const onDelete = (id: number) => {
    let data = [...selectedPriceListItem];
    data = data.filter((item) => item.productVariantId !== id);
    setSelectedPriceListItem(data);
  };

  // useEffect(() => {
  //   const onScroll = (e) => {
  //     console.log('im scrolling', e.target);
  //     const bottom =
  //       e.target.scrollHeight - e.target.scrollTop === e.target.clientHeight;
  //     if (bottom) {
  //       console.log('reached');
  //       setPageNo(pageNo + 1);
  //     }
  //   };

  //   window.addEventListener('scroll', onScroll);

  //   // Cleanup event listener on component unmount
  //   return () => {
  //     window.removeEventListener('scroll', onScroll);
  //   };
  // }, []);

  const getData = () => {
    const data = [];
    const currentItems =
      currentStep === 0 ? productData : selectedPriceListItem;
    for (let i = 0; i < currentItems.length; i++) {
      const selectedPVIds = selectedPriceListItem.map(
        (item) => item.productVariantId
      );

      data.push({
        sNo: getString((i + 1).toString(), '12px'),
        productVariantId: currentItems[i].productVariantId,
        productTitle: {
          title: getString(currentItems[i].name, '12px'),
          image: tableConfig['productTitle'].isCheckboxField && (
            <img
              alt="img"
              src={
                selectedPVIds.includes(currentItems[i].productVariantId)
                  ? SHARED_SVGS.CheckBoxZonoBlue
                  : SHARED_SVGS.UncheckedBox
              }
              style={{ marginRight: '20px', marginLeft: '5px' }}
              onClick={() =>
                onSelection(currentItems[i].productVariantId.toString())
              }
            />
          ),
          isHyperLink: false,
        },
        price: getString(getFormattedAmount(currentItems[i].pts)),
        newPrice: (
          <InputField
            key={i}
            initialVal={
              selectedPriceListItem
                .find(
                  (item) =>
                    item.productVariantId === currentItems[i].productVariantId
                )
                ?.pts.toString() || ''
            }
            activeRowInput={activeRowInput}
            itemIndex={i}
            keyboardHandler={keyboardHandler}
            onChange={(newVal) => {
              const newData = selectedPriceListItem.map((item) => {
                if (
                  item.productVariantId === currentItems[i].productVariantId
                ) {
                  return {
                    ...item,
                    pts: Number(newVal),
                  };
                }
                return item;
              });
              setSelectedPriceListItem(newData);
              keyboardHandler('blur', activeRowInput);
            }}
          />
        ),
        action: (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <COMMS_SVGS.DeleteIcon
              style={{
                marginLeft: 8,
                cursor: 'pointer',
                color: colors.persianRed.color,
              }}
              width={22}
              onClick={() => onDelete(currentItems[i].productVariantId)}
            />
          </div>
        ),
      });
    }

    return data;
  };

  const productListApiCall = () => {
    customerProductsAPI({
      workspaceId: currentChannel.sellerWorkspaceId || workspaceId,
      params: { pageNo: pageNo, pageSize: 40 },
      body: {
        customerId: currentChannel?.customerId,
        sortDirection: sortDirection,
        cfaIds:
          searchPriceListAPIResponse?.data?.priceList?.cfas?.map(
            (item) => item.id
          ) || [],
        categoryCodes: getSelectedIds(ListInputItemOptions.categories),
        includeCfas: true,
        includeDivisions: true,
        includeFacets: true,
        searchKey: '',
        includeCategoryCodesList: true,
      },
      dispatchFilter:
        getSelectedIds(ListInputItemOptions.categories).length === 0,
    });
  };

  //debounce funtion
  const debounceSearch = useCallback(
    _.debounce((searchKey) => {
      setProductData([]);
      customerProductsAPI({
        workspaceId: currentChannel.sellerWorkspaceId || workspaceId,
        body: { searchKey },
        params: {
          pageNo: 1,
        },
      });
    }, 1000),
    [currentChannel, workspaceId, customerProductsAPI]
  );

  useEffect(() => {
    if (searchKey !== '') {
      debounceSearch(searchKey);
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchKey, debounceSearch]);

  useEffect(() => {
    if (searchPriceListAPIResponse?.isSuccess) {
      productListApiCall();
    }
  }, [pageNo, searchPriceListAPIResponse, sortDirection, appliedFilters]);

  useEffect(() => {
    if (searchPriceListAPIResponse?.isSuccess) {
      setProductData([]);
      setPageNo(1);
      productListApiCall();
    }
  }, [sortDirection, appliedFilters, searchPriceListAPIResponse]);

  useEffect(() => {
    if (customerProductsAPIResponse.isSuccess) {
      const currentPage = pageNo;

      const data: PriceListItemForPayload[] = [];
      for (
        let i = 0;
        i < customerProductsAPIResponse.data.products.length;
        i++
      ) {
        const { name, productVariantId, PTR, price, cfas, sku } =
          customerProductsAPIResponse.data.products[i].productVariants[0];
        data.push({
          name: name,
          productVariantId: productVariantId,
          ptr: Number((PTR ?? 0) / 100),
          pts: Number((price ?? 0) / 100),
          cfas: cfas || [],
          sku: sku,
        });
      }
      console.log(pagewiseData, data, '1111 ============>');
      setPageWiseData({ ...pagewiseData, [currentPage]: data });
    }
  }, [customerProductsAPIResponse]);

  React.useEffect(() => {
    let combinedData: PriceListItemForPayload[] = [];
    Object.values(pagewiseData).forEach((value) => {
      combinedData = [...combinedData, ...value];
    });

    setProductData(combinedData);
  }, [pagewiseData]);

  const tableTtitle =
    currentStep === 0
      ? 'Select Products'
      : currentStep === 1
      ? 'Set Pricing'
      : '';
  const SubTitle =
    currentStep === 0
      ? 'Please select the products you want to send to the customer.'
      : currentStep === 1
      ? 'Set the buying price for the selected products below, or you can choose to keep it the same.'
      : '';

  useEffect(() => {
    if (searchPriceListAPIResponse.isSuccess) {
      const cfasData = searchPriceListAPIResponse?.data?.priceList?.cfas?.map(
        (item) => item.name || []
      );
      const pinCodeData =
        searchPriceListAPIResponse?.data?.priceList?.pinCodes || [];

      const pinCodeDisplayString =
        pinCodeData.slice(0, 3).join(', ') +
        (pinCodeData.length - 3 > 0 ? ` +${pinCodeData.length - 3} more` : '');

      const cfaDisplayString =
        cfasData.slice(0, 3).join(', ') +
        (cfasData.length - 3 > 0 ? ` +${cfasData.length - 3} more` : '');
      setCfaPincodeString({
        cfa: cfaDisplayString,
        pincode: pinCodeDisplayString,
      });
    }
  }, [searchPriceListAPIResponse]);

  useEffect(() => {
    getCustomerDetails({
      workspaceId: workspaceId,
      inviteId: currentChannel.customerId,
      includeInactive: false,
      includeCFA: false,
    });
  }, []);

  const onScroll = (event) => {
    const { scrollTop, clientHeight, scrollHeight } = event.currentTarget;
    console.log(scrollHeight - scrollTop === clientHeight);
    if (scrollHeight - scrollTop === clientHeight) {
      console.log('Reached bottom');
      setPageNo(pageNo + 1);
    }
  };

  return (
    <div className="list-container">
      <CustomHeader
        left={['heading']}
        right={currentStep === 0 ? ['search', 'filter'] : []}
        filter={{
          listInputItemOptions: [ListInputItemOptions.categories],
        }}
        heading={{ text: tableTtitle, fontSize: 16 }}
        customHeight={50}
        subHeading={{
          text: SubTitle,
          fontSize: 12,
          textColor: '#676769',
        }}
        search={{
          handleKeyEnter: () => {},
          placeholderText: 'Search with Product Title',
          onCancelSearch: () => productListApiCall(),
        }}
      />
      <AppliedSmartFilterView />
      <div
        style={{
          // width: '100%',
          height: '100%',
          overflow: 'auto',
          border: '1px solid rgb(228, 232, 240)',
          borderBottom: 0,
          borderRadius: 4,

          display: 'flex',
        }}
      >
        {(customerProductsAPIResponse.isLoading ||
          searchPriceListAPIResponse?.isLoading) &&
        pageNo === 1 ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getData()}
            customStyles={{
              borderTop: 'none',
              borderBottom: '1px solid #DFE0E0',
            }}
            currentActiveIndex={currentStep === 1 && activeRowInput}
            wrapperClassName={'fixActionColumn'}
            onScrollList={onScroll}
          />
        )}
      </div>
    </div>

    // <div

    //   style={{ display: currentStep !== 2 ? 'flex' : 'none', height: '84%' }}
    // >
    //   {currentStep === 1 && (
    //     <div className="info">
    //       <img alt="info" src={SHARED_SVGS.iconInfo} />
    //       <span
    //         style={{
    //           ...theme.fontConfig.regular,
    //           color: '#002966',
    //           fontSize: '12px',
    //         }}
    //       >
    //         {cfaPincodeString.cfa === '' && cfaPincodeString.pincode === '' ? (
    //           `Your CFA: ${getCustomerDetailsResponse.data?.name} does not have any prior price list for the products listed below.`
    //         ) : (
    //           <>
    //             Prices for the products below were fetched from the price list
    //             combination “
    //             <strong>
    //               {cfaPincodeString.pincode !== '' &&
    //                 `Pin Code ${cfaPincodeString.pincode}`}
    //               {cfaPincodeString.cfa !== '' &&
    //                 `, CFA: ${cfaPincodeString.cfa}`}
    //               , exclusive for {currentChannel.channelName}
    //             </strong>
    //             .
    //           </>
    //         )}
    //       </span>
    //     </div>
    //   )}
    //   <div
    //     style={{
    //       margin: '0px 16px',
    //     }}
    //   >
    //     <CustomHeader
    //       left={['heading']}
    //       right={currentStep === 0 ? ['search', 'filter'] : []}
    //       filter={{
    //         listInputItemOptions: [ListInputItemOptions.categories],
    //       }}
    //       heading={{ text: tableTtitle, fontSize: 16 }}
    //       customHeight={50}
    //       subHeading={{
    //         text: SubTitle,
    //         fontSize: 12,
    //         textColor: '#676769',
    //       }}
    //       search={{
    //         handleKeyEnter: () => {},
    //         placeholderText: 'Search with Product Title',
    //         onCancelSearch: () => productListApiCall(),
    //       }}
    //     />
    //     <AppliedSmartFilterView />
    //   </div>
    //   <div
    //     style={{
    //       margin: '0px 16px',
    //       height: '100%',
    //       overflow: 'auto',
    //       background: 'white',
    //       marginTop: '14px',
    //       border: '1px solid #DFE0E0',
    //       borderRadius: '6px',
    //     }}
    //     ref={containerRef}
    //   >
    //     {customerProductsAPIResponse.isLoading && pageNo === 1 ? (
    //       <div style={{ height: '100vh', display: 'flex' }}>
    //         <TableSkeleton columnCount={5} />
    //       </div>
    //     ) : productData.length !== 0 ? (
    //       <div
    //         style={{
    //           display: 'flex',
    //           flexDirection: 'column',
    //           alignItems: 'center',
    //           justifyContent: 'center',
    //         }}
    //       >
    //         <AllInclusiveTable
    //           columns={columns}
    //           data={getData()}
    //           customStyles={{
    //             borderTop: 'none',
    //             borderBottom: '1px solid #DFE0E0',
    //           }}
    //           currentActiveIndex={currentStep === 1 && activeRowInput}
    //           wrapperClassName={'fixActionColumn'}
    //           onScrollList={onScroll}
    //         />
    //         {/* {customerProductsAPIResponse.isLoading && pageNo !== 1 && ( */}
    //         {currentStep === 0 && (
    //           <div>
    //             Count : {customerProductsAPIResponse?.data?.total} , Loaded:{' '}
    //             {productData?.length}{' '}
    //           </div>
    //         )}
    //         {customerProductsAPIResponse?.data?.products.length !== 0 &&
    //           currentStep === 0 && (
    //             <LoadingButton
    //               onClick={() => setPageNo(pageNo + 1)}
    //               loading={customerProductsAPIResponse.isLoading}
    //               variant="outlined"
    //               sx={{ marginTop: '8px', marginBottom: '8px' }}
    //             >
    //               {customerProductsAPIResponse?.isLoading
    //                 ? 'Loading..'
    //                 : 'Load More'}
    //             </LoadingButton>
    //           )}
    //         {/* )} */}
    //       </div>
    //     ) : (
    //       <EmptyView
    //         image={SHARED_SVGS.NoProducts}
    //         minHeight={'75vh'}
    //         header={'No matching orders for the applied filter.'}
    //       />
    //     )}
    //   </div>
    // </div>
  );
}

const InputField = ({
  initialVal,
  onChange,
  activeRowInput,
  itemIndex,
  keyboardHandler,
}: {
  initialVal: string;
  onChange: (val: string) => any;
  activeRowInput: number;
  itemIndex: number;
  keyboardHandler: (
    actionType: string,
    itemIndex: number,
    e?: KeyboardEvent<HTMLInputElement>
  ) => any;
}) => {
  const [val, setVal] = useState(initialVal);
  const ref = useRef(null);

  useEffect(() => {
    if (activeRowInput === itemIndex) {
      ref.current.focus();
    }
  }, [activeRowInput]);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        style={{
          display: 'flex',
          borderRadius: 4,
          borderWidth: 1,
          borderColor: colors.steelBlue.opacity50,
          borderStyle: 'solid',
          width: 110,
        }}
      >
        <div
          style={{
            display: 'flex',
            padding: 8,
          }}
        >
          {`₹ `}
          <input
            style={{
              border: 'none',
              textAlign: 'right',
              width: '100%',
              background: 'inherit',
            }}
            ref={ref}
            onChange={(e) => {
              if (!isNaN(Number(e?.target.value))) {
                setVal(e?.target.value);
              }
            }}
            onKeyDown={(e) => {
              keyboardHandler('', itemIndex, e);
            }}
            onBlur={() => {
              if (!isNaN(Number(val))) {
                onChange(val);
              }
            }}
            value={val}
          />
        </div>
      </div>
    </div>
  );
};
