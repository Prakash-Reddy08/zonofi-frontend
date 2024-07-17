import React, { useContext } from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './views.scss';
import { TexitWithBgColor } from '@zonofi/commerce-price-list-stack';
import { InvoiceConfig } from '../configs/invoices';

const getIcon = () => {
  return (
    <img alt="icon" src={SHARED_SVGS.Warning} width={'12px'} height={'12px'} />
  );
};

export const Invoices: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columns = useReactTableCell(
    InvoiceConfig,
    () => {},
    '',
    () => {},
    ''
  );
  const dummyData = [
    {
      sNo: 1,
      invoiceNumber: 'INV1001',
      invoiceDate: '2024-01-01',
      coNumber: 'CO1234',
      customerName: 'John Doe',
      dueDate: '2024-01-15',
      invoiceAmt: 500.0,
      amountPaid: 250.0,
      paymentID: 'PAY001',
      mappingStatus: 'Exists',
      mappingMsg: '',
    },
    {
      sNo: 2,
      invoiceNumber: 'INV1002',
      invoiceDate: '2024-02-01',
      coNumber: 'CO1235',
      customerName: 'Jane Smith',
      dueDate: '2024-02-15',
      invoiceAmt: 750.0,
      amountPaid: 750.0,
      paymentID: 'PAY002',
      mappingStatus: 'PARTIALLY MAPPED',
      mappingMsg: 'Mapping found based on Firm Name',
    },
    {
      sNo: 3,
      invoiceNumber: 'INV1003',
      invoiceDate: '2024-03-01',
      coNumber: 'CO1236',
      customerName: 'Alice Johnson',
      dueDate: '2024-03-15',
      invoiceAmt: 300.0,
      amountPaid: 0.0,
      paymentID: 'PAY003',
      mappingStatus: 'UNPROCESSED',
      mappingMsg: '',
    },
    {
      sNo: 4,
      invoiceNumber: 'INV1004',
      invoiceDate: '2024-04-01',
      coNumber: 'CO1237',
      customerName: 'Bob Brown',
      dueDate: '2024-04-15',
      invoiceAmt: 450.0,
      amountPaid: 450.0,
      paymentID: 'PAY004',
      mappingStatus: 'MAPPING FOUND',
      mappingMsg: 'Mapped based on phone number',
    },
    {
      sNo: 5,
      invoiceNumber: 'INV1005',
      invoiceDate: '2024-05-01',
      coNumber: 'CO1238',
      customerName: 'Charlie Davis',
      dueDate: '2024-05-15',
      invoiceAmt: 600.0,
      amountPaid: 300.0,
      paymentID: 'PAY005',
      mappingStatus: 'PROCESSED',
      mappingMsg: '',
    },
    {
      sNo: 6,
      invoiceNumber: 'INV1005',
      invoiceDate: '2024-05-01',
      coNumber: 'CO1238',
      customerName: 'Charlie Davis',
      dueDate: '2024-05-15',
      invoiceAmt: 600.0,
      amountPaid: 300.0,
      paymentID: 'PAY005',
      mappingStatus: 'MAPPING ERROR',
      mappingMsg: 'Mapping not found, please find customer',
    },
  ];

  const getColor = (status: string) => {
    if (status === 'PROCESSED' || status === 'MAPPING FOUND') {
      return {
        bgColor: '#DEF8ED',
        fontColor: '#2ABB7F',
      };
    } else if (status === 'UNPROCESSED' || status === 'MAPPING ERROR') {
      return {
        bgColor: '#FDE0D9',
        fontColor: '#DD360C',
      };
    } else if (status === 'PARTIALLY MAPPED') {
      return {
        bgColor: '#FFF3DC',
        fontColor: '#B27800',
      };
    }

    return { bgColor: '#DBE9FF', fontColor: '#0067FF' };
  };

  const getColumnData = () => {
    return dummyData.map((item) => {
      return {
        sNo: item.sNo,
        invoiceNumber: item.invoiceNumber,
        invoiceDate: item.invoiceDate,
        coNumber: item.coNumber,
        customerName: item.customerName,
        dueDate: item.dueDate,
        invoiceAmt: item.invoiceAmt,
        amountPaid: item.amountPaid,
        paymentID: item.paymentID,
        mappingStatus: (
          <div className="invoice-mapping">
            <TexitWithBgColor
              icon={getIcon()}
              text={item.mappingStatus.toUpperCase()}
              bgColor={getColor(item.mappingStatus.toLocaleUpperCase()).bgColor}
              fontColor={
                getColor(item.mappingStatus.toLocaleUpperCase()).fontColor
              }
            />
            <span
              style={{
                ...theme.fontConfig.regular,
                fontStyle: 'italic',
                fontSize: '12px',
                color: '#414854',
              }}
            >
              {item.mappingMsg}
            </span>
          </div>
        ),
      };
    });
  };

  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          heading={{ text: 'Invoices', fontSize: 16 }}
          subHeading={{
            text: 'Below are the invoices from the file.',
            fontSize: 16,
          }}
          left={['heading']}
          right={['search', 'columns', 'filter', 'other']}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.cfa,
              ListInputItemOptions.customers,
              ListInputItemOptions.criteria,
              ListInputItemOptions.priceListStatus,
            ],
          }}
          columnsFilter={{
            columns: [],
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: null,
            searchData: [],
            placeholderText: 'Search by Name, Code',
          }}
        />
      </div>
      <div style={{ zIndex: 1, position: 'relative' }}>
        <AppliedSmartFilterView />
      </div>
      <div className="invoice-table">
        <AllInclusiveTable
          headerPaddingLeft={32}
          rowPaddingLeft={32}
          columns={columns}
          data={getColumnData() || []}
          wrapperClassName={'fixActionColumn'}
        />
      </div>
    </>
  );
};

export default Invoices;
