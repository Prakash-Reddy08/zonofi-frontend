import {
  AllInclusiveTable,
  SHARED_SVGS,
  TexWithTruncate,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import React, { useEffect, useRef, useState } from 'react';
import _ from 'lodash';
import {
  getConfigByTableKey,
  useAppSelector,
  InvoiceLine,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { getFormattedAmount } from '@zonofi/common';

interface InvoiceDetailsProps {
  filteredData: InvoiceLine[];
  setFilteredData: (val: InvoiceLine[]) => void;
  searchActive: boolean;
  setSearchActive: (val: boolean) => void;
  searchKey: string;
  setSearchKey: (val: string) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  data: InvoiceLine[];
}

export const InvoiceDetails: React.FC<InvoiceDetailsProps> = ({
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
  const [showTable, setShowTable] = useState<boolean>(true);

  const columnConfigInvoice = useAppSelector(
    getConfigByTableKey('chatActionViewInvoice')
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

  const getRowCellDataMap = (invoiceLineData: InvoiceLine[]) => {
    return invoiceLineData.map((item: InvoiceLine) => {
      return {
        productTitle: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            <TexWithTruncate
              title={(item?.productTitle || item?.name) ?? '-'}
              fontSize={14}
              truncateValue={20}
            />
            <div
              className="comms-font-size-regular"
              style={{
                ...theme.fontConfig.regular,
                fontSize: 12,
                color: theme.text.secondary,
              }}
            >
              Sku Code:{' '}
              {!_.isEmpty(item?.skuCode) ? item?.skuCode : item?.sku || '-'}
            </div>
          </div>
        ),
        price: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {getFormattedAmount(item?.listPrice, true) ?? '-'}
          </div>
        ),

        totalAmount: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {getFormattedAmount(item?.lineTotal, true) ?? '-'}
          </div>
        ),
        invoicedQuantity: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {item?.invoicedQuantity ?? '-'}
          </div>
        ),
        discount: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {getFormattedAmount(item?.lineDiscount, true) ?? '-'}
          </div>
        ),
        taxAmount: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {getFormattedAmount(item?.taxApplied, true) ?? '-'}
          </div>
        ),
        batchAndExpiryDate: (
          <div
            style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}
          >
            <div
              className="comms-font-size-regular"
              style={{
                ...theme.fontConfig.regular,
              }}
            >
              {item?.batchCode}
            </div>
            <div
              className="comms-font-size-regular"
              style={{
                ...theme.fontConfig.regular,
              }}
            >
              {!_.isNull(item?.expiryDate) && !_.isUndefined(item?.expiryDate)
                ? formatDate(item?.expiryDate)
                : '-'}
            </div>
          </div>
        ),
        invoicedAmount: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {getFormattedAmount(item?.lineTotalWithTax, true) ?? '-'}
          </div>
        ),
      };
    });
  };

  useEffect(() => {
    if (searchKey.length > 0) {
      const queryLower = searchKey.toLowerCase().replace(/\s+/g, '');
      const matches = data.filter(
        (item) =>
          item.sku?.toLowerCase().replace(/\s+/g, '').includes(queryLower) ||
          item.productTitle
            ?.toLowerCase()
            .replace(/\s+/g, '')
            .includes(queryLower)
      );

      setFilteredData(matches);
      setShowTable(matches.length !== 0);
    } else {
      setFilteredData(data);
    }
  }, [searchKey, data]);

  const tabs = ['invoicedItems'];

  return data?.length === 0 ? (
    <section className="main-section" style={{ justifyContent: 'center' }}>
      <span
        className="comms-font-size-medium"
        style={{
          ...theme.fontConfig.regular,
          padding: 16,
          alignSelf: 'center',
        }}
      >
        Items are not available in this Invoice.
      </span>
    </section>
  ) : (
    <section className="main-section">
      <div className="order-header">
        <span
          className={`tab comms-font-size-regular`}
          style={{
            ...theme.fontConfig.semiBold,
            borderColor: 'transparent',
          }}
        >
          Invoiced Items
        </span>

        <div className="search-container">
          <div className="search_bar">
            <img src={SHARED_SVGS.searchIcon} className="icon" />
            <input
              onChange={(e) => {
                onSearchHandler(e.target.value);
              }}
              placeholder={'Search SKU Code, Product title'}
              style={theme.fontConfig.regular}
              value={searchKey}
              ref={searchInputRef}
            />
            {(searchKey?.length !== 0 || searchActive) && (
              <img
                src={SHARED_SVGS.CrossIcon}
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
      {!showTable ? (
        <div
          style={{
            fontFamily: 'Segoe-UI-VF',
            marginTop: 20,
            textAlign: 'center',
          }}
        >
          No Invoice Items Found
        </div>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(filteredData ?? []) ?? []}
          minHeight={'72vh'}
          maxHeight={'72vh'}
          wrapperClassName="fixActionColumn"
        />
      )}
    </section>
  );
};
