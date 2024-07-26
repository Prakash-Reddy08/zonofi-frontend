import {
  AllInclusiveTable,
  SHARED_SVGS,
  TexWithTruncate,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import React, { useEffect, useRef, useState } from 'react';
import _ from 'lodash';
import { COMMS_SVGS } from '@zonofi/communication-components';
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
        skuCode: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {!_.isEmpty(item?.skuCode) ? item?.skuCode : item?.sku ?? '-'}
          </div>
        ),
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
          </div>
        ),
        orderedQuantity: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {item?.orderedQuantity ?? '-'}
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
        taxAmount: (
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            {item?.taxApplied ?? '-'}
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
            {getFormattedAmount(item?.lineTotalWithTax) ?? '-'}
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
        wrapperClassName="fixActionColumn"
      />
    ),
  };

  useEffect(() => {
    if (searchKey.length > 0) {
      const matches = filteredData.filter(
        (item) =>
          item?.skuCode
            ?.toLowerCase()
            .replace(' ', '')
            .includes(searchKey.toLowerCase().replace(' ', '')) ||
          item?.name
            ?.toLowerCase()
            .replace(' ', '')
            .includes(searchKey.toLowerCase().replace(' ', ''))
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
              placeholder={'Search SKU Code, Product title'}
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
