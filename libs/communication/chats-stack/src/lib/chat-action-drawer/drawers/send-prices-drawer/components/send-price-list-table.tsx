import { CustomHeader } from '@zonofi/seller-design-system';
import {
  ColumnConfig,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useGetCfaProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  colors,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import React, { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { data } from './dummydata';
import { getFormattedAmount } from '@zonofi/common';
import { COMMS_SVGS } from '@zonofi/communication-components';

export interface SendPriceListTableProps {
  priceStateData: any;
}

export default function SendPriceListTable(props: SendPriceListTableProps) {
  const { priceStateData } = props;
  const [productData, setProductData] = useState<any>([]);
  const [activeRowInput, setActiveRowInput] = useState<number>(0);
  const [customerProductsAPI, customerProductsAPIResponse] =
    useGetCfaProductsListMutation();

  const { theme } = React.useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);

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
    checkboxIcon: SHARED_SVGS.CheckBoxZonoBlue,
    // selectedIds?.length > 0
    //   ? selectedData?.every((x) => selectedIds?.includes(x))
    //     ? SHARED_SVGS.CheckBoxBlueSVG
    //     : SHARED_SVGS.Neutral
    //   : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      // if (selectedData?.length === selectedIds?.length) {
      //   setSelectedIds([]);
      // } else {
      //   selectedData && setSelectedIds([...selectedData]);
      // }
    },
  };

  if (priceStateData.activeStep === 'Set Pricing') {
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
    '',
    checkboxData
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

  const getData = () => {
    return productData.map((item, index) => ({
      sNo: index + 1,
      productTitle: {
        title: getString(item.productTitle),
        image: tableConfig['productTitle'].isCheckboxField && (
          <img
            alt="img"
            src={
              // selectedOption.includes(
              //   productListData[i].productVariants[0].id.toString()
              // )
              // ? SHARED_SVGS.CheckBoxZonoBlue:
              SHARED_SVGS.UncheckedBox
            }
            style={{ marginRight: '20px', marginLeft: '5px' }}
            onClick={() => {}}
          />
        ),
        isHyperLink: false,
      },
      price: getString(getFormattedAmount(item.ptr)),
      newPrice: (
        <InputField
          key={index}
          initialVal={item.ptr.toString()}
          activeRowInput={activeRowInput}
          itemIndex={index}
          keyboardHandler={keyboardHandler}
          onChange={(newVal) => {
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
            onClick={() => {}}
          />
        </div>
      ),
    }));
  };

  useEffect(() => {
    customerProductsAPI({
      workspaceId: currentChannel.sellerWorkspaceId || workspaceId,
      params: {},
      body: {},
    });
  }, []);

  useEffect(() => {
    if (customerProductsAPIResponse.isSuccess) {
      const data = [];
      console.log(customerProductsAPIResponse.data);

      for (
        let i = 0;
        i < customerProductsAPIResponse.data.products.length;
        i++
      ) {
        const { name, productVariantId, PTR } =
          customerProductsAPIResponse.data.products[i].productVariants[0];
        data.push({
          productTitle: name,
          productVariantId,
          ptr: Number((PTR ?? 0) / 100),
        });
      }
      setProductData(data);
    }
  }, [customerProductsAPIResponse]);

  return (
    <>
      <div style={{ padding: '0px 16px' }}>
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
        />
      </div>
      <div style={{ overflow: 'hidden' }}>
        <AllInclusiveTable
          columns={columns}
          data={getData() || []}
          currentActiveIndex={activeRowInput}
          wrapperClassName={'fixActionColumn'}
        />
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
