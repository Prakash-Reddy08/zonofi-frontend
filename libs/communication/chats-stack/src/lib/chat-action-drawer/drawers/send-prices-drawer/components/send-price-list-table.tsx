import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import {
  ColumnConfig,
  getCurrentChannel,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useGetCfaProductsListMutation,
  usePriceListSearchMutation,
} from '@zonofi/seller-rtk-store';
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
import { COMMS_SVGS } from '@zonofi/communication-components';
import _, { filter } from 'lodash';
import { PriceListItemForPayload } from '../chat-action-send-prices-drawer-new';

export interface SendPriceListTableProps {
  priceStateData: any;
  onChange: (key: string, val: any) => any;
  selectedOption: Array<string>;
  setSelectedOption: (val: string[]) => void;
  currentStep: number;
  setSelectedPriceListItem: (val: PriceListItemForPayload[]) => void;
  selectedPriceListItem: PriceListItemForPayload[];
}

export default function SendPriceListTable(props: SendPriceListTableProps) {
  const {
    priceStateData,
    onChange,
    selectedOption,
    setSelectedOption,
    currentStep,
    selectedPriceListItem,
    setSelectedPriceListItem,
  } = props;
  const [productData, setProductData] = useState<PriceListItemForPayload[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [activeRowInput, setActiveRowInput] = useState<number>(0);
  const [customerProductsAPI, customerProductsAPIResponse] =
    useGetCfaProductsListMutation();
  const [searchPriceListAPI, searchPriceListAPIResponse] =
    usePriceListSearchMutation();

  const { theme } = React.useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);
  const searchKey = useAppSelector(getSearchKey);

  React.useEffect(() => {
    console.log('im trying to search', currentChannel, workspaceId);
    searchPriceListAPI({
      customerId: currentChannel?.customerId || '',
      sellerWorkspaceId: currentChannel?.sellerWorkspaceId || workspaceId,
    });
  }, []);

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
      selectedOption?.length > 0
        ? selectedOption?.every((x) => selectedOption?.includes(x))
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      // if (productData.length !== selectedOption.length) {
      //   const data = [];
      //   setSelectedPriceListItem([]);
      //   setSelectedOption([]);
      //   for (let i = 0; i < productData.length; i++) {
      //     data.push(productData[i].productVariantId);
      //   }
      //   setSelectedPriceListItem(data)
      // } else {
      //           setSelectedPriceListItem(data);
      //   setSelectedOption([]);
      // }
      // onChange('totalSelectedItem', selectedOption.length);
    },
  };
  console.log(selectedOption);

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
    '',
    () => {},
    SHARED_SVGS.SortIcon,
    ''
    // checkboxData
  );

  const getString = (text: string) => {
    return (
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '14px',
          color: '#1D1D22',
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
        });
    }
    setSelectedPriceListItem(data);
    onChange('totalSelectedItem', selectedOption.length);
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

  const selectedPVIds = selectedPriceListItem.map(
    (item) => item.productVariantId
  );

  const getData = () => {
    const data = [];

    for (let i = 0; i < productData.length; i++) {
      const selectedPVIds = selectedPriceListItem.map(
        (item) => item.productVariantId
      );

      data.push({
        sNo: i + 1,
        productVariantId: productData[i].productVariantId,
        productTitle: {
          title: getString(productData[i].name),
          image: tableConfig['productTitle'].isCheckboxField && (
            <img
              alt="img"
              src={
                selectedPVIds.includes(productData[i].productVariantId)
                  ? SHARED_SVGS.CheckBoxZonoBlue
                  : SHARED_SVGS.UncheckedBox
              }
              style={{ marginRight: '20px', marginLeft: '5px' }}
              onClick={() =>
                onSelection(productData[i].productVariantId.toString())
              }
            />
          ),
          isHyperLink: false,
        },
        price: getString(getFormattedAmount(productData[i].ptr)),
        newPrice: (
          <InputField
            key={i}
            initialVal={productData[i].ptr.toString()}
            activeRowInput={activeRowInput}
            itemIndex={i}
            keyboardHandler={keyboardHandler}
            onChange={(newVal) => {
              keyboardHandler('blur', activeRowInput);
              const newData = selectedPriceListItem.map((item) => {
                if (item.productVariantId === productData[i].productVariantId) {
                  return {
                    ...item,
                    ptr: Number(newVal),
                  };
                }
                return item;
              });
              setSelectedPriceListItem(newData);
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
              onClick={() => {}}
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
      params: {},
      body: {
        pageNo: pageNo,
        pageSize: 40,
      },
    });
  };

  //debounce funtion
  const debounceSearch = useCallback(
    _.debounce((searchKey) => {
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
    productListApiCall();
  }, [pageNo]);

  useEffect(() => {
    if (customerProductsAPIResponse.isSuccess) {
      const data: PriceListItemForPayload[] = [];
      console.log(customerProductsAPIResponse.data);

      for (
        let i = 0;
        i < customerProductsAPIResponse.data.products.length;
        i++
      ) {
        const { name, productVariantId, PTR, price } =
          customerProductsAPIResponse.data.products[i].productVariants[0];
        data.push({
          name: name,
          productVariantId: productVariantId,
          ptr: Number((PTR ?? 0) / 100),
          pts: Number((price ?? 0) / 100),
        });
      }
      setProductData(data);
    }
  }, [customerProductsAPIResponse]);

  return (
    <>
      <div
        style={{
          margin: '0px 16px',
        }}
      >
        <CustomHeader
          left={['heading']}
          right={['search', 'filter']}
          heading={{ text: 'Select Products', fontSize: 16 }}
          customHeight={50}
          subHeading={{
            text: 'Please select the products you want to send to the customer.',
            fontSize: 12,
            textColor: '#676769',
          }}
          search={{
            handleKeyEnter: () => {},
            placeholderText: 'Search with Product Title',
            onCancelSearch: () => productListApiCall(),
          }}
        />
      </div>
      <div
        style={{
          margin: '0px 16px',
          height: '100%',
          overflow: 'auto',
          background: 'white',
        }}
        ref={containerRef}
      >
        {customerProductsAPIResponse.isLoading ? (
          <div style={{ height: '100vh', display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : productData.length !== 0 ? (
          currentStep === 0 ? (
            <AllInclusiveTable
              columns={columns}
              data={getData() || []}
              currentActiveIndex={
                priceStateData.activeStper === 'Set Pricing' && activeRowInput
              }
              wrapperClassName={'fixActionColumn'}
            />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getData().filter((item) =>
                selectedPVIds.includes(item.productVariantId)
              )}
              currentActiveIndex={
                priceStateData.activeStper === 'Set Pricing' && activeRowInput
              }
              wrapperClassName={'fixActionColumn'}
            />
          )
        ) : (
          <EmptyView
            image={SHARED_SVGS.NoProducts}
            minHeight={'75vh'}
            header={'No matching orders for the applied filter.'}
          />
        )}
      </div>
    </>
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
