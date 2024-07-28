import {
  AllInclusiveTable,
  SHARED_SVGS,
  TexWithTruncate,
  ThemeContext,
  getLedgerDocType,
  globalStyles,
} from '@zonofi/shared';
import React, { useEffect, useRef, useState } from 'react';
import _ from 'lodash';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  getConfigByTableKey,
  useAppSelector,
  PaymentInvoiceMap,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { currencyFormat } from '@zonofi/common';

interface PaymentDetailsProps {
  filteredData: PaymentInvoiceMap[];
  setFilteredData: (val: PaymentInvoiceMap[]) => void;
  searchActive: boolean;
  setSearchActive: (val: boolean) => void;
  searchKey: string;
  setSearchKey: (val: string) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  data: PaymentInvoiceMap[];
}

export const PaymentDetails: React.FC<PaymentDetailsProps> = ({
  filteredData,
  setFilteredData,
  searchActive,
  setSearchActive,
  searchKey,
  setSearchKey,
  setSortBy,
  sortDirection,
  setSortDirection,
  data,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const searchInputRef = useRef(null);
  const [selectedTab, setSelectedTab] = useState('invoicedItems');

  const columnConfigInvoice = useAppSelector(
    getConfigByTableKey('chatActionViewPayment')
  );

  const onSearchHandler = (value: string) => {
    setSearchKey(value);
    setSearchActive(true);
  };

  const formatDate = (inputDate: string | Date) => {
    const date = new Date(inputDate);
    return `${date.getDate().toString().padStart(2, '0')}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, '0')}/${date.getFullYear()}`;
  };

  const columnConfig = columnConfigInvoice;

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    () => {}
  );

  const getRowCellDataMap = (paymentLineData: PaymentInvoiceMap[]) => {
    return paymentLineData.map((item: PaymentInvoiceMap) => {
      return {
        invoiceDate: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {formatDate(item?.invoice?.invoiceDate)}
          </div>
        ),
        dueDate: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {formatDate(item?.invoice?.dueDate)}
          </div>
        ),
        invoiceNumber: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            <TexWithTruncate
              title={item?.invoice?.docNumber ?? '-'}
              fontSize={14}
              truncateValue={20}
            />
          </div>
        ),
        transactionType: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {getLedgerDocType(item?.invoice.docType)}
          </div>
        ),
        invoiceAmount: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {currencyFormat.format(item?.invoice?.invoiceAmount)}
          </div>
        ),
        amountCleared: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {currencyFormat.format(item?.amountCleared)}
          </div>
        ),
        totalSettled: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {currencyFormat.format(item?.invoice?.paidAmount)}
          </div>
        ),
        totalPending: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {currencyFormat.format(
              item?.invoice?.invoiceAmount - item?.invoice?.paidAmount
            )}
          </div>
        ),
      };
    });
  };

  const tabData: Record<string, JSX.Element> = {
    invoicedItems: (
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(filteredData ?? []) ?? []}
        minHeight={'72vh'}
        maxHeight={'72vh'}
      />
    ),
  };

  useEffect(() => {
    if (searchKey.length > 0) {
      const matches = filteredData.filter(
        (item) =>
          item?.invoice?.docNumber
            ?.toLowerCase()
            .replace(' ', '')
            .includes(searchKey.toLowerCase().replace(' ', ''))
        // item?.name
        //   ?.toLowerCase()
        //   .replace(' ', '')
        //   .includes(searchKey.toLowerCase().replace(' ', ''))
      );
      setFilteredData(matches);
    } else setFilteredData(data);
  }, [searchKey]);

  const tabs = ['invoicedItems'];

  return data?.length === 0 ? (
    <section className="main-section">
      <span
        className="comms-font-size-medium"
        style={{ ...theme.fontConfig.regular, padding: 16 }}
      >
        Items are not available in this Invoice.
      </span>
    </section>
  ) : (
    <section className="main-section">
      <div className="order-header">
        <div className="tab-navigator">
          {tabs.map((tab, index) => (
            <span
              key={index}
              className={`tab ${
                selectedTab === tab ? 'selected' : ''
              } comms-font-size-regular`}
              onClick={() => setSelectedTab(tab)}
              style={{
                ...theme.fontConfig.semiBold,
                ...(selectedTab === tab
                  ? {
                      color: theme.secondary,
                      borderColor: theme.secondary,
                    }
                  : { color: '#808285', borderColor: 'transparent' }),
              }}
            >
              {_.startCase(_.camelCase(tab))}
            </span>
          ))}
        </div>

        <div className="search-container">
          <div className="search_bar">
            <COMMS_SVGS.Search className="icon" />
            <input
              onChange={(e) => {
                onSearchHandler(e.target.value);
              }}
              placeholder={'Search By Invoice Number'}
              style={theme.fontConfig.regular}
              value={searchKey}
              ref={searchInputRef}
            />
            {(searchKey?.length !== 0 || searchActive) && (
              <COMMS_SVGS.CloseCross
                className="close-icon"
                onClick={() => {
                  onSearchHandler('');
                  setSearchActive(false);
                }}
              />
            )}
          </div>
        </div>
      </div>
      {tabData[selectedTab]}
    </section>
  );
};
