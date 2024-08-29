import React, { useContext } from 'react';
import { AllInclusiveTable, ThemeContext } from '@zonofi/shared';
import {
  LineData,
  getConfigByTableKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ChatActionCreateInvoiceInput } from './chat-action-create-invoice-input';
import { getFormattedAmount } from '@zonofi/common';

interface InvoiceLine extends LineData {
  editedQty?: number;
  editedAmt?: number;
}

export const ChatActionCreateInvoiceEdit: React.FC<{
  lines: InvoiceLine[];
  updateView: () => any;
  onChangeInvoiceQty: (orderId: number, newQty: number) => any;
}> = ({ lines, updateView, onChangeInvoiceQty }) => {
  const theme = useContext(ThemeContext).theme;
  // const [focusedInput, setFocusedInput] = useState<number>();

  const columnConfig = useAppSelector(
    getConfigByTableKey('chatActionCreateInvoice')
  );

  const onChange = (newVal: string, orderId: number) => {
    onChangeInvoiceQty(orderId, Number(newVal));
  };

  // const moveToNext = (currentIndex: number) => {
  //   const newIndex = currentIndex + 1;
  //   if (newIndex !== lines?.length) {
  //     setFocusedInput(newIndex);
  //   }
  // };
  // const moveToPrevious = (currentIndex: number) => {
  //   const newIndex = currentIndex - 1;
  //   if (newIndex !== -1) {
  //     setFocusedInput(newIndex);
  //   }
  // };

  // const keyHandler = (
  //   event: KeyboardEvent<HTMLInputElement>,
  //   index: number
  // ) => {
  //   if (event.shiftKey && event.key === 'Tab') {
  //     event.preventDefault();
  //     moveToPrevious(index);
  //   } else if (event.key === 'Tab') {
  //     moveToNext(index);
  //   }
  // };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    null
  );

  const getRowCellDataMap = (data: InvoiceLine[]) => {
    return data.map((line, index) => {
      let discount = false;
      const discountedPrice = Number(line?.discountedUnitPrice);
      if (Number(line?.unitPrice) !== discountedPrice) {
        discount = true;
      }
      return {
        skuCode: line?.productVariant?.sku,
        title: {
          text: line?.productVariant?.translations[0]?.name,
          promotionId: Number(line?.promotionIds?.[0]) || 0,
          textOverflowLimit: 40,
        },
        pts: discount ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
            }}
          >
            <span>{getFormattedAmount(discountedPrice || 0)}</span>
            <span style={{ textDecorationLine: 'line-through', opacity: 0.7 }}>
              {getFormattedAmount(Number(line?.unitPrice) || 0)}
            </span>
          </div>
        ) : (
          <span>{getFormattedAmount(Number(line?.unitPrice) || 0)}</span>
        ),
        orderedQty: line?.quantity,
        invoicedQty: (
          <ChatActionCreateInvoiceInput
            key={index}
            initialVal={line?.editedQty?.toString()}
            maxVal={line?.quantity?.toString()}
            focused={false}
            // focused={focusedInput === index}
            onChange={(newVal) => {
              onChange(newVal, line?.id);
            }}
          />
        ),
        invoicedAmt:
          (line?.editedAmt && getFormattedAmount(Number(line?.editedAmt))) ||
          '0',
      };
    });
  };

  return (
    <>
      <div className="review-back">
        <COMMS_SVGS.RightArrow className="arrow" onClick={() => updateView()} />
        <span
          style={theme.fontConfig.semiBold}
          className="comms-font-size-medium"
          onClick={() => updateView()}
        >
          Back
        </span>
      </div>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(lines ?? [])}
      />
    </>
  );
};
