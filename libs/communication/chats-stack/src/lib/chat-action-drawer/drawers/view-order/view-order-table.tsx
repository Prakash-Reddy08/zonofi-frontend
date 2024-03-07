import { COMMS_SVGS } from '@zonofi/communication-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  ColumnConfig,
  SHARED_SVGS,
  Theme,
  ThemeContext,
  getFormattedAmount,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useState } from 'react';
import Icon from 'react-native-easy-icon';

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
}

interface ViewOrderTableProps {
  columnConfig: Record<string, ColumnConfig>;
  setSortBy: (val: string) => void;
  sortDirection: string;
  setSortDirection: (val: string) => void;
  data: OrderDataLine[];
  setData: (val: OrderDataLine[]) => void;
  isEdit: boolean;
  setIsEdit: (val: boolean) => void;
}

export const ViewOrderTable: React.FC<ViewOrderTableProps> = ({
  columnConfig,
  setSortBy,
  setSortDirection,
  sortDirection,
  data,
  setData,
  isEdit,
  setIsEdit,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [searchKey, setSearchKey] = useState<string>('');

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const updateQuantity = (lineId: number, updatedQuantity: number) => {
    if (!_.isNaN(updatedQuantity)) {
      setData(
        data?.map((line, index) => {
          if (index === lineId) {
            return {
              ...line,
              quantity: Math.ceil(Number(updatedQuantity) / (line.moq || 1)),
            };
          } else {
            return line;
          }
        })
      );
    }
  };

  const getRowCellDataMap = (data: OrderDataLine[]) => {
    return data?.map((item, index) => ({
      ...item,
      quantity: isEdit ? (
        <InputField
          theme={theme}
          initialVal={item?.quantity}
          onChange={(newVal) => {
            updateQuantity(index, newVal);
          }}
          key={index}
        />
      ) : (
        item?.quantity
      ),
      price: getFormattedAmount(item?.price || 0),
      total: getFormattedAmount(item?.total || 0),
    }));
  };

  const viewActions = () => (
    <div className="action-section">
      {/* <Tooltip title={'Edit Order'}> */}
      <Icon
        name="edit-2"
        type="feather"
        color={theme.text.tertiary}
        size={24}
        onPress={() => {
          setIsEdit(true);
        }}
      />
      {/* </Tooltip> */}
      {/* <Tooltip title ={'View Parsed Image'}> */}
      <Icon
        name="image"
        type="feather"
        color={theme.text.tertiary}
        size={24}
        onPress={() => {}}
      />
      {/* </Tooltip> */}
      {/* <Tooltip title={'View Order Details in Orders'}> */}
      <Icon
        name="external-link"
        type="feather"
        color={theme.text.tertiary}
        size={24}
        onPress={() => {}}
      />
      {/* </Tooltip> */}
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
        onClick={() => {
          setIsEdit(false);
        }}
      >
        Save Changes{' '}
      </button>
    </div>
  );

  return (
    <>
      {/* <section>
        <div className="search_bar">
          <COMMS_SVGS.Search className="icon" />
          <input
            value={searchKey}
            onChange={(e) => setSearchKey(e?.target?.value)}
            placeholder={'Search SKU, Product Name'}
            style={theme.fontConfig.regular}
          />
        </div>
        {isEdit ? editActions() : viewActions()}
      </section> */}
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(data || [])}
      />
    </>
  );
};

const InputField = ({
  initialVal,
  onChange,
  theme,
}: {
  initialVal: number;
  onChange: (val: number) => void;
  theme: Theme;
}) => {
  const [val, setVal] = useState(initialVal?.toString());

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
        <div
          style={{
            display: 'flex',
            padding: 8,
          }}
        >
          <input
            style={{
              border: 'none',
              textAlign: 'right',
              width: '100%',
            }}
            onChange={(e) => setVal(e?.target.value)}
            onBlur={() => {
              const qty = Number(val);
              onChange(!_.isNaN(qty) ? qty : initialVal);
            }}
            value={val}
          />
        </div>
      </div>
    </div>
  );
};
