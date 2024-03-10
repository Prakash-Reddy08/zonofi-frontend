import React, { useContext, useState } from 'react';
import {
  AllInclusiveTable,
  ThemeContext,
  getFormattedAmount,
} from '@zonofi/shared';
import {
  LineData,
  getConfigByTableKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { useReactTableCell } from '@zonofi/seller-utilities';

export const ChatActionCreateInvoiceEdit: React.FC<{
  lines: LineData[];
  updateView: () => any;
  onChangeInvoiceQty: (orderId: number, newQty: number) => any;
}> = ({ lines, updateView, onChangeInvoiceQty }) => {
  const theme = useContext(ThemeContext).theme;

  const columnConfig = useAppSelector(
    getConfigByTableKey('chatActionCreateInvoice')
  );

  const onChange = (newVal: string, orderId: number) => {
    onChangeInvoiceQty(orderId, Number(newVal));
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    null
  );

  const getRowCellDataMap = (data: LineData[]) => {
    return data.map((line, index) => {
      return {
        skuCode: line?.productVariant?.sku,
        title: {
          text: line?.productVariant?.translations[0]?.name,
          promotionId: Number(line?.promotionIds?.[0]) || 0,
          textOverflowLimit: 40,
        },
        pts: getFormattedAmount(Number(line?.unitPrice)),
        orderedQty: line?.quantity,
        invoicedQty: (
          <InputField
            initialVal={line?.invoiceLineSummary?.totalQty}
            onChange={(newVal) => {
              onChange(newVal, line?.id);
            }}
            maxVal={line?.quantity}
            key={index}
          />
        ),
        invoicedAmt: getFormattedAmount(
          Number(line?.invoiceLineSummary?.totalAmount)
        ),
      };
    });
  };

  return (
    <div
      style={{
        flex: 1,
      }}
    >
      <div className="review" onClick={() => updateView()}>
        <COMMS_SVGS.RightArrow className="arrow" />
        <span
          style={theme.fontConfig.semiBold}
          className="comms-font-size-medium"
        >
          Back
        </span>
      </div>
      <div>
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(lines ?? [])}
        />
      </div>
    </div>
  );
};

const InputField = ({ initialVal, onChange, maxVal }) => {
  const [val, setVal] = useState(initialVal);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <input
        style={{
          padding: 10,
          width: 60,
          borderRadius: 6,
          borderStyle: 'solid',
          borderWidth: 1,
          borderColor: '#4481B480',
          textAlign: 'center',
        }}
        onChange={(e) => setVal(e?.target.value)}
        onBlur={() => {
          if (Number(val) <= maxVal) {
            onChange(val);
          } else {
            setVal(maxVal);
          }
        }}
        value={val}
      />
    </div>
  );
};
