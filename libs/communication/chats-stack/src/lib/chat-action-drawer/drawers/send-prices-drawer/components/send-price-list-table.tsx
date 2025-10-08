import {
  ColumnConfig,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  colors,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import React, { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { getFormattedAmount } from '@zonofi/common';
import { COMMS_SVGS } from '../../../../assets';
import { PriceListItemForPayload } from '../../../../data-hooks';
import { ProductTitleWithImageCommon } from '@zonofi/commerce-common';
import { i18nService } from '@zonofi/i18n';

export interface SendPriceListTableProps {
  selectedOption: Array<string>;
  setSelectedOption: (val: string[]) => void;

  setAddedPriceListItems: (val: PriceListItemForPayload[]) => void;
  addedPriceListItems: PriceListItemForPayload[];
  searchPriceListAPI: any;
  searchPriceListAPIResponse: any;
}

export default function SendPriceListTable(props: SendPriceListTableProps) {
  const {
    searchPriceListAPI,
    searchPriceListAPIResponse,
    addedPriceListItems,
    setAddedPriceListItems,
  } = props;

  const [activeRowInput, setActiveRowInput] = useState<number>(0);

  const { theme } = React.useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);

  React.useEffect(() => {
    searchPriceListAPI({
      customerId: currentChannel?.customerId || '',
      sellerWorkspaceId: currentChannel?.sellerWorkspaceId || workspaceId,
    });
  }, []);

  const tableConfig: Record<any, ColumnConfig> = {
    sNo: {
      name: 'S. No',
      isVisible: true,
    },
    productTitle: {
      name: 'Product Title',
      field: 'component ',
    },
    newPrice: {
      name: 'Price',
      alignment: 'flex-end',
      field: 'component',
      isVisible: true,
    },
    action: {
      name: '',
      field: 'component',
      isVisible: true,
    },
  };

  const columns = useReactTableCell(tableConfig);
  console.log(addedPriceListItems.toString(), 'addedPriceListItems');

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
    } else if (event && event.shiftKey && event.code === 'Tab') {
      event.preventDefault();
      if (itemIndex === 0) {
        return;
      }
      const nextIndex = itemIndex - 1;
      setActiveRowInput(nextIndex);
    } else if (event && event.key === 'Tab') {
      event.preventDefault();
      // if (itemIndex === selectedOptions?.length - 1) {
      //   return;
      // }
      const nextIndex = itemIndex + 1;
      setActiveRowInput(nextIndex);
    }
  };

  const onDelete = (id: number) => {
    let data = [...addedPriceListItems];
    data = data.filter((item) => item.productVariantId !== id);
    setAddedPriceListItems(data);
  };

  const getData = () => {
    console.log(addedPriceListItems, 'i am the addedPriceListItems');

    return addedPriceListItems.map((item, i) => {
      console.log(item, 'i am the currentItem');

      return {
        sNo: getString((i + 1).toString(), '12px'),
        productVariantId: item.productVariantId,
        productTitle: (
          <ProductTitleWithImageCommon
            product={{
              name: item.name,
              sku: item.sku,
              categories: item.categories,
              redirectUrl: item.assets?.[0]?.redirectUrl,
            }}
            onClick={() => null}
          />
        ),
        price: getString(getFormattedAmount(item.pts)),
        newPrice: (
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
            }}
          >
            <div
              className="regular-12"
              style={{
                marginRight: 8,
                textDecoration: 'line-through',
                color: '#808080',
                visibility: item.isModified ? 'visible' : 'hidden',
              }}
            >
              {getFormattedAmount(item.pts)}
            </div>
            <InputField
              key={i}
              initialVal={
                addedPriceListItems
                  .find((x) => x.productVariantId === item.productVariantId)
                  ?.newPrice.toString() || ''
              }
              activeRowInput={activeRowInput}
              itemIndex={i}
              keyboardHandler={keyboardHandler}
              onChange={(newVal) => {
                const newData = addedPriceListItems.map((x) =>
                  x.productVariantId === item.productVariantId
                    ? {
                        ...x,
                        newPrice: Number(newVal),
                        isModified: newVal !== x.pts.toString(),
                      }
                    : x
                );
                setAddedPriceListItems(newData);
                keyboardHandler('blur', activeRowInput);
              }}
            />
          </div>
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
              onClick={() => onDelete(item.productVariantId)}
            />
          </div>
        ),
      };
    });
  };

  return (
    <div className="list-container">
      <div
        style={{
          height: '100%',
          overflow: 'auto',
          border: '1px solid #DFE0E0',
          borderRadius: '4px',
          display: 'flex',
        }}
      >
        {searchPriceListAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getData()}
            customStyles={{
              borderTop: 'none',
              borderBottom: '1px solid #DFE0E0',
            }}
            currentActiveIndex={activeRowInput}
            wrapperClassName={'fixActionColumn'}
          />
        )}
      </div>
    </div>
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
          {i18nService.getCurrencySymbol()}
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
