import {
  getConfigByTableKey,
  InvoiceStatusEnum,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { InvoiceItem } from './interface';

const mockInvoiceData: InvoiceItem[] = [
  {
    rowId: '1',
    skuCode: 'SKU0012812',
    productName: 'Fiber Cement Roofs',
    hsn: '49731030',
    appliedScheme: 'SUMMER 20',
    price: 20,
    qty: 20,
    discount: 20,
    totalAmount: 240,
    parsingStatus: 'Existing Product',
  },
  {
    rowId: '2',
    skuCode: 'SKU0012812',
    productName: 'Aerocon Wall Panels',
    hsn: '79051592',
    appliedScheme: '-',
    price: 20,
    qty: 10,
    discount: 1,
    totalAmount: 2000,
    parsingStatus: 'Failed',
  },
  {
    rowId: '3',
    skuCode: 'SKU0012812',
    productName: 'BirlaNu Tough Tile Grout',
    hsn: '75010138',
    appliedScheme: 'DIWALI 70',
    price: 200,
    qty: 10,
    discount: 20,
    totalAmount: 2000,
    parsingStatus: 'Existing Product',
  },
  {
    rowId: '4',
    skuCode: 'SKU0012812',
    productName: 'Water Tank 7000L',
    hsn: '50145537',
    appliedScheme: 'CHRISTMAS 90',
    price: 200,
    qty: 20,
    discount: 20,
    totalAmount: 4000,
    parsingStatus: 'Existing Product',
  },
  {
    rowId: '5',
    skuCode: 'SKU0012812',
    productName: 'BirlaNu Tough Tile Adhesives',
    hsn: '60099262',
    appliedScheme: 'PONGAL 25',
    price: 200,
    qty: 10,
    discount: 20,
    totalAmount: 2000,
    parsingStatus: 'Existing Product',
  },
  {
    rowId: '6',
    skuCode: 'SKU0012812',
    productName: 'uPVC 1inch Pipe',
    hsn: '81368432',
    appliedScheme: 'PONGAL 25',
    price: 200,
    qty: 40,
    discount: 20,
    totalAmount: 8000,
    parsingStatus: 'Existing Product',
  },
  {
    rowId: '7',
    skuCode: 'SKU0012812',
    productName: 'BirlaNu TrueColor Putty',
    hsn: '75010138',
    appliedScheme: 'PONGAL 25',
    price: 200,
    qty: 10,
    discount: 20,
    totalAmount: 2000,
    parsingStatus: 'Existing Product',
  },
  {
    rowId: '8',
    skuCode: 'SKU0012812',
    productName: 'BirlaNu TrueColor Putty',
    hsn: '75010138',
    appliedScheme: 'PONGAL 25',
    price: 200,
    qty: 10,
    discount: 20,
    totalAmount: 2000,
    parsingStatus: 'Existing Product',
  },
  {
    rowId: '9',
    skuCode: 'SKU0012812',
    productName: 'BirlaNu TrueColor Putty',
    hsn: '75010138',
    appliedScheme: 'PONGAL 25',
    price: 200,
    qty: 10,
    discount: 20,
    totalAmount: 2000,
    parsingStatus: 'Existing Product',
  },
  {
    rowId: '10',
    skuCode: 'SKU0012812',
    productName: 'BirlaNu TrueColor Putty',
    hsn: '75010138',
    appliedScheme: 'PONGAL 25',
    price: 200,
    qty: 10,
    discount: 20,
    totalAmount: 2000,
    parsingStatus: 'Existing Product',
  },
];

export const useTurnoverInvoiceDetails = () => {
  const invoiceObjs = [
    {
      name: 'SSJ - INV001',
      status: InvoiceStatusEnum.PAYMENT_PENDING,
      submittedBy: 'ABC Suppliers',
      submittedDate: '19/08/25',
    },
    {
      name: 'SSJ - INV001',
      status: InvoiceStatusEnum.CANCELLED,
      submittedBy: 'ABC Suppliers',
      submittedDate: '19/08/25',
      rejectedBy: 'XYZ Traders',
      rejectedDate: '19/08/25',
    },
    {
      name: 'SSJ - INV001',
      status: InvoiceStatusEnum.PAID,
      submittedBy: 'ABC Suppliers',
      submittedDate: '19/08/25',
      approvedBy: 'XYZ Traders',
      approvedDate: '19/08/25',
    },
  ];

  const distributorDetails = {
    name: 'Structure Tone',
    address: '152-19, Station Road, Gomti Nagar, Mysuru, Karnataka - 570001',
    phone: '+91 9876543210',
    emailId: 'dummymail@check.io',
    gstNumber: '27ABCDE1234F2Z5',
    invoiceNumber: 'INV001',
    invoiceDate: '19/08/25',
  };

  const buyerDetails = {
    name: 'SV Enterprises',
    address: '169E, Temple Street, Powai, Chennai, Tamil Nadu - 600001',
    phone: '+91 8876543211',
    emailId: 'dummysellermail@check.io',
    gstNumber: '27ABCDE1234F2Z5',
    invoiceDate: '19/08/25',
  };

  const summary = {
    totalAmount: '34934',
    productsAmount: '20000',
    contributedAmount: '19000',
  };

  const [popupAnchor, setPopupAnchor] = useState<null | HTMLElement>(null);

  const [invoicedItems, setInvoicedItems] =
    useState<InvoiceItem[]>(mockInvoiceData);
  const [localItems, setLocalItems] = useState<
    Record<string, Partial<InvoiceItem>>
  >({});

  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [pagination, setPagination] = useState<{
    startRecord: number;
    endRecord: number;
    totalRecords: number;
    lastPage: number;
  }>({ startRecord: 1, endRecord: 10, totalRecords: 100, lastPage: 5 });

  const rejectPopupOpen = Boolean(popupAnchor);

  const openRejectPopup = (event: React.MouseEvent<HTMLElement>) => {
    setPopupAnchor(event.currentTarget);
  };

  const closeRejectPopup = () => {
    setPopupAnchor(null);
  };

  const columnConfig = useAppSelector(
    getConfigByTableKey('turnoverInvoiceDetailsConfig')
  );

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const currentInvoicedItems = useMemo(() => {
    return invoicedItems?.map((item) => ({
      ...item,
      ...localItems[item?.rowId],
    }));
  }, [invoicedItems, localItems]);

  const updateItem = useCallback(
    (id: string, field: keyof InvoiceItem, value: any) => {
      setLocalItems((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          [field]: value,
        },
      }));
    },
    []
  );

  return {
    buyerDetails,
    closeRejectPopup,
    columns,
    currentInvoicedItems,
    distributorDetails,
    invoicedItems,
    invoiceObj: invoiceObjs[0],
    openRejectPopup,
    pageNo,
    pageSize,
    pagination,
    popupAnchor,
    rejectPopupOpen,
    setPageNo,
    setPageSize,
    setPagination,
    summary,
    updateItem,
  };
};
