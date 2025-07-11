import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import React, { FC } from 'react';
import { ThreadFilterAccordian } from './accordian';
import { theme } from '@zonofi/common';
import { ThreadsFitlers } from '@zonofi/seller-rtk-store';

// Define the type for props
type Props = {
  statusesObj: any;
  localAppliedFilters: ThreadsFitlers;
  text: string;
  onClickCheckboxTransaction: (item: string, key: string, text: string) => void;
};
const keyToTitleMap: Record<string, string> = {
  campaign: 'Campaign',
  dispatch: 'Dispatch',
  invoice: 'Invoices',
  order: 'Order Status',
  payment: 'Payments',
  priceList: 'Price List',
};
export const DropDownFilter: FC<Props> = ({
  statusesObj,
  localAppliedFilters,
  text,
  onClickCheckboxTransaction,
}) => {
  const result: JSX.Element[] = [];

  Object.keys(statusesObj).forEach((key) => {
    const items = Object.keys(statusesObj[key]);

    if (items?.length > 0) {
      const body = items.map((item) => {
        const isSelected = localAppliedFilters?.[text]?.[key]?.find(
          (i) => i === item
        );

        return (
          <div
            key={item} // Provide a unique key for each item
            className="thread-filter-item"
            onClick={() => onClickCheckboxTransaction(item, key, text)}
          >
            <img
              alt="checkbox"
              className="thread-filter-item-checkbox"
              src={
                isSelected
                  ? COMMS_SVGS.CheckboxCheckedZonoBlueSVG
                  : COMMS_SVGS.CheckboxUncheckedSVG
              }
            />
            <span
              style={{
                ...theme.fontConfig.regular,
                display: 'flex',
                flexDirection: 'row',
              }}
              className="comms-font-size-regular"
            >
              {item} ({statusesObj[key][item]})
            </span>
          </div>
        );
      });

      result.push(
        <ThreadFilterAccordian
          key={key}
          title={keyToTitleMap[key] || key}
          body={body}
        />
      );
    }
  });

  return <div>{result}</div>;
};
