import { Tooltip } from '@mui/material';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  ColumnConfig,
  SHARED_SVGS,
  Theme,
  ThemeContext,
  debounce,
  getFormattedAmount,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { KeyboardEvent, useEffect, useRef, useState } from 'react';

export interface OrderDataLine {
  orderId: number;
  orderLineId: number;
  poFileLineId: string;
  skuCode: string;
  title: string;
  moq: number;
  quantity: number;
  price: number;
  total: number;
  newQty: number;
  productVariantId: number;
  deleted: boolean;
}

interface ViewOrderTableProps {
  columnConfig: Record<string, ColumnConfig>;
  data: OrderDataLine[];
  setData: (val: OrderDataLine[]) => void;
  isEdit: boolean;
  setIsEdit: (val: boolean) => void;
  onSaveChanges: () => void;
  allowEdit: boolean;
  activeRowInput: number;
  keyboardHandler: (
    actionType: string,
    itemIndex: number,
    e?: KeyboardEvent<HTMLInputElement>
  ) => any;
}

export const ViewOrderTable: React.FC<ViewOrderTableProps> = ({
  columnConfig,
  data,
  setData,
  isEdit,
  setIsEdit,
  onSaveChanges,
  allowEdit,
  activeRowInput,
  keyboardHandler,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [searchKey, setSearchKey] = useState<string>('');
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [filteredData, setFilteredData] = useState<OrderDataLine[]>([]);

  const onSearchHandler = debounce(
    (value: string) => {
      if (!isEdit && value !== '') {
        setSearchKey(value);
        const newData = data?.filter((item) => {
          return (
            item?.title
              ?.toLowerCase()
              ?.replace('  ', ' ')
              ?.includes(value?.toLowerCase()) ||
            item?.skuCode?.toLowerCase()?.includes(value?.toLowerCase())
          );
        });
        setFilteredData(newData);
      } else {
        setSearchKey(value);
        setFilteredData(data);
      }
    },
    isEdit ? 500 : 0
  );

  const deleteItem = (lineId: number) => {
    setData(
      data?.map((line, index) => {
        if (index === lineId) {
          return {
            ...line,
            deleted: true,
            newQty: 0,
          };
        } else {
          return { ...line };
        }
      })
    );
  };

  const updateQuantity = (lineId: number, updatedQuantity: number) => {
    if (!_.isNaN(updatedQuantity)) {
      setData(
        data?.map((line, index) => {
          if (index === lineId) {
            return {
              ...line,
              newQty:
                Math.ceil(Number(updatedQuantity) / (line.moq || 1)) * line.moq,
            };
          } else {
            return line;
          }
        })
      );
    }
  };

  const getRowCellDataMap = (data: OrderDataLine[]) => {
    return data
      ?.filter(
        (line) =>
          isEdit ||
          line?.title?.toLowerCase()?.includes(searchKey?.toLowerCase())
      )
      ?.map((item, index) => ({
        ...item,
        skuCode: (
          <div
            style={{
              fontSize: 16,
              ...theme.fontConfig.regular,
              color: theme.table.underline,
              textDecoration: item?.skuCode !== '-' && 'underline',
            }}
          >
            {item?.skuCode}
          </div>
        ),
        title: (
          <div
            style={{
              fontSize: 16,
              ...theme.fontConfig.regular,
              color: theme.text.primary,
            }}
          >
            {item?.title}
          </div>
        ),
        quantity:
          isEdit && item?.orderId ? (
            <InputField
              theme={theme}
              initialVal={item?.newQty}
              onChange={updateQuantity}
              key={index}
              itemIndex={index}
              activeRowInput={activeRowInput}
              keyboardHandler={keyboardHandler}
            />
          ) : (
            item?.quantity
          ),
        price: getFormattedAmount(item?.price || 0),
        total: getFormattedAmount(
          (isEdit ? item?.price * item?.quantity : item?.total) || 0
        ),
        action: (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <COMMS_SVGS.DeleteIcon
              color="#EA0500"
              onClick={() => deleteItem(index)}
            />
          </div>
        ),
        deleted: item.deleted,
      }))
      ?.filter((x) => !isEdit || (isEdit && !x.deleted));
  };

  const viewActions = () => (
    <div className="action-section">
      <Tooltip title={'Edit Order'}>
        <div className="button" onClick={() => setIsEdit(true)}>
          <COMMS_SVGS.EditIcon />
        </div>
      </Tooltip>
      {/* <Tooltip title ={'View Parsed Image'}>
        
      <Icon
        name="image"
        type="feather"
        color={theme.text.tertiary}
        size={24}
        onPress={() => {}}
      />
      </Tooltip>
      <Tooltip title={'View Order Details in Orders'}>
      <Icon
        name="external-link"
        type="feather"
        color={theme.text.tertiary}
        size={24}
        onPress={() => {}}
      />
      </Tooltip> */}
    </div>
  );

  const editActions = () => (
    <div className="action-section">
      <button
        style={{
          ...theme.fontConfig.regular,
          border: `1px solid ${theme.secondary}`,
          backgroundColor: theme.primary,
          color: theme.secondary,
        }}
        onClick={() => {
          setIsEdit(false);
        }}
      >
        Cancel
      </button>
      <button
        style={{
          ...theme.fontConfig.regular,
          color: '#F2F2F2',
          background: theme.secondary,
          border: 'none',
        }}
        onClick={() => onSaveChanges()}
      >
        Save Changes{' '}
      </button>
    </div>
  );

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  useEffect(() => {
    if (data?.length !== 0) {
      setFilteredData(data);
    }
  }, [data]);

  useEffect(() => {
    const sorted = sortData(data || [], { by: sortBy, dir: sortDirection });
    setData(sorted);
  }, [data, sortBy, sortDirection]);

  return (
    <>
      <section>
        {!isEdit ? (
          // <div className="search_bar">
          //   <COMMS_SVGS.Search className="icon" />
          //   <input
          //     onChange={onSearchHandler}
          //     placeholder={'Search SKU, Product Name'}
          //     style={theme.fontConfig.regular}
          //     value={searchKey}
          //   />
          //   {searchKey?.length !== 0 && (
          //     <COMMS_SVGS.CloseCross
          //       className="close-icon"
          //       onClick={() => setSearchKey('')}
          //     />
          //   )}
          // </div>
          <SearchInputField onSearchHandler={onSearchHandler} theme={theme} />
        ) : (
          <div />
        )}
        {allowEdit && (isEdit ? editActions() : viewActions())}
      </section>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(filteredData || [])}
        tableContainerStyles={{
          borderInline: '1px solid #DFE0E0',
          borderBottom: '1px solid #DFE0E0',
          borderRadius: 8,
          backgroundColor: '#ffffff',
          marginInline: 16,
          marginBottom: 16,
          width: 'auto',
          height: '100%',
        }}
      />
    </>
  );
};

const InputField = ({
  initialVal,
  onChange,
  theme,
  itemIndex,
  activeRowInput,
  keyboardHandler,
}: {
  initialVal: number;
  onChange: (index: number, val: number) => void;
  theme: Theme;
  itemIndex: number;
  activeRowInput: number;
  keyboardHandler: (
    actionType: string,
    itemIndex: number,
    e?: KeyboardEvent<HTMLInputElement>
  ) => any;
}) => {
  const [val, setVal] = useState(initialVal?.toString());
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
          borderColor: `${theme.secondary}80`,
          borderStyle: 'solid',
          width: 110,
        }}
      >
        <input
          style={{
            border: 'none',
            textAlign: 'right',
            width: '100%',
            background: 'inherit',
            padding: 8,
          }}
          ref={ref}
          onChange={(e) => setVal(e?.target.value)}
          onKeyDown={(e) => {
            keyboardHandler('', itemIndex, e);
          }}
          onBlur={() => {
            const qty = Number(val);
            onChange(itemIndex, !_.isNaN(qty) ? qty : initialVal);
          }}
          value={val}
          key={itemIndex}
        />
      </div>
    </div>
  );
};

const sortData = (
  data: OrderDataLine[],
  sort: { by: string; dir: string }
): OrderDataLine[] => {
  const { by, dir } = sort;

  if (dir === 'ASC') return data?.sort((a, b) => a?.[by] - b?.[by]);
  if (dir === 'DESC') return data?.sort((a, b) => b?.[by] - a?.[by]);
  return data;
};

const SearchInputField = ({
  onSearchHandler,
  theme,
}: {
  onSearchHandler: (value: string) => void;
  theme: Theme;
}) => {
  const [val, setVal] = useState<string>('');

  return (
    <div className="search_bar">
      <COMMS_SVGS.Search className="icon" />
      <input
        onChange={(e) => {
          setVal(e.target.value);
          onSearchHandler(e.target.value);
        }}
        placeholder={'Search SKU, Product Name'}
        style={theme.fontConfig.regular}
        value={val}
      />
      {val?.length !== 0 && (
        <COMMS_SVGS.CloseCross
          className="close-icon"
          onClick={() => {
            setVal('');
            onSearchHandler('');
          }}
        />
      )}
    </div>
  );
};
