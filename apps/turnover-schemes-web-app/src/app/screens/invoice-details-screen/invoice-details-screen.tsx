import React, { useContext, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ThemeContext,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  AllInclusiveTable,
  LightTooltip,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ZoButton } from '@zonofi/zo-components';
import { InputText } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import './invoice-details-screen.scss';

// Helper to format currency with Rupee symbol and decimals
const formatCurrency = (amount: number): { main: string; decimal: string } => {
  const formatted = amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const [main, decimal] = formatted.split('.');
  return { main, decimal: `.${decimal}` };
};

interface InvoiceItem {
  id: string;
  skuCode: string;
  productName: string;
  hsn: string;
  appliedScheme: string;
  price: number;
  qty: number;
  discount: number;
  totalAmount: number;
  parsingStatus: 'Existing Product' | 'Failed' | 'New Product';
}

interface InvoiceDetails {
  invoiceNumber: string;
  status: string;
  submittedBy: string;
  submittedOn: string;
  distributor: {
    firmName: string;
    address: string;
    phoneNumber: string;
    emailId: string;
    gstNumber: string;
    invoiceNumber: string;
    invoiceDate: string;
  };
  buyer: {
    firmName: string;
    address: string;
    phoneNumber: string;
    emailId: string;
    gstNumber: string;
    orderedDate: string;
  };
  summary: {
    totalInvoiceAmount: number;
    ourProductsAmount: number;
    contributionAmount: number;
  };
  items: InvoiceItem[];
}

// Hardcoded data
const mockInvoiceData: InvoiceDetails = {
  invoiceNumber: 'SSI - INV001',
  status: 'Pending (Not Processed)',
  submittedBy: 'ABC Suppliers',
  submittedOn: '19/08/25',
  distributor: {
    firmName: 'Structure Tone',
    address: '152-19, Station Road, Gomti Nagar, Mysuru, Karnataka - 570001',
    phoneNumber: '+91 9876543210',
    emailId: '-',
    gstNumber: '27ABCDE1234F2Z5',
    invoiceNumber: 'INV001',
    invoiceDate: '12/08/2025',
  },
  buyer: {
    firmName: 'SV Enterprises',
    address: '169E, Temple Street, Powai, Chennai, Tamil Nadu - 600001',
    phoneNumber: '+91 8876543211',
    emailId: '-',
    gstNumber: '27ABCDE1234F2Z5',
    orderedDate: '12/08/2025',
  },
  summary: {
    totalInvoiceAmount: 34934.0,
    ourProductsAmount: 20000.0,
    contributionAmount: 19000.0,
  },
  items: [
    {
      id: '1',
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
      id: '2',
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
      id: '3',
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
      id: '4',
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
      id: '5',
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
      id: '6',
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
      id: '7',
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
      id: '8',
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
      id: '9',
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
      id: '10',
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
  ],
};

const columnConfig: any = {
  sNo: {
    name: 'S.No',
  },
  itemName: {
    name: 'Item Name',
  },
  hsn: {
    name: 'HSN',
  },
  qty: {
    name: 'Qty',
  },
  rate: {
    name: 'Rate',
  },
  amount: {
    name: 'Amount',
  },
  discount: {
    name: 'Discount',
  },
  tax: {
    name: 'Tax',
  },
  total: {
    name: 'Total',
  },
  status: {
    name: 'Status',
  },
  actions: {
    name: 'Actions',
  },
};

export const InvoiceDetailsScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [invoiceData] = useState<InvoiceDetails>(mockInvoiceData);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const columns = useReactTableCell(columnConfig);

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Existing Product':
        return 'invoice-details-status-badge invoice-details-status-badge--success';
      case 'Failed':
        return 'invoice-details-status-badge invoice-details-status-badge--error';
      case 'New Product':
        return 'invoice-details-status-badge invoice-details-status-badge--warning';
      default:
        return 'invoice-details-status-badge';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'Existing Product':
        return 'Existing Product';
      case 'Failed':
        return 'Failed';
      case 'New Product':
        return 'New Product';
      default:
        return status;
    }
  };

  const tableData = useMemo(() => {
    return invoiceData.items.map((item, index) => {
      return {
        sNo: (
          <InputText
            name={`sno-${item.id}`}
            value={String(index + 1)}
            onBlur={() => {}}
            containerStyles={{ width: '92px' }}
            inputFieldProps={{
              style: {
                height: '28px',
                padding: '8px',
                fontSize: '14px',
              },
            }}
          />
        ),
        itemName: (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div
              style={{
                fontSize: '14px',
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {item.productName}
            </div>
            <button
              style={{
                background: 'none',
                border: 'none',
                color: '#32A7E8',
                fontSize: '12px',
                cursor: 'pointer',
                padding: 0,
                textAlign: 'left',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              Replace Product
            </button>
          </div>
        ),
        hsn: (
          <InputText
            name={`hsn-${item.id}`}
            value={item.hsn}
            onBlur={() => {}}
            containerStyles={{ width: '108px' }}
            inputFieldProps={{
              style: {
                height: '28px',
                padding: '8px',
                fontSize: '14px',
              },
            }}
          />
        ),
        qty: (
          <InputText
            name={`qty-${item.id}`}
            value={String(item.qty)}
            onBlur={() => {}}
            containerStyles={{ width: '108px' }}
            inputFieldProps={{
              style: {
                height: '28px',
                padding: '8px',
                fontSize: '14px',
              },
            }}
          />
        ),
        rate: (
          <InputText
            name={`rate-${item.id}`}
            value={String(item.price)}
            onBlur={() => {}}
            containerStyles={{ width: '108px' }}
            inputFieldProps={{
              style: {
                height: '28px',
                padding: '8px',
                fontSize: '14px',
              },
            }}
          />
        ),
        amount: (
          <InputText
            name={`amount-${item.id}`}
            value={String(item.totalAmount)}
            onBlur={() => {}}
            containerStyles={{ width: '108px' }}
            inputFieldProps={{
              style: {
                height: '28px',
                padding: '8px',
                fontSize: '14px',
              },
            }}
          />
        ),
        discount: (
          <InputText
            name={`discount-${item.id}`}
            value={String(item.discount)}
            onBlur={() => {}}
            containerStyles={{ width: '70px' }}
            inputFieldProps={{
              style: {
                height: '28px',
                padding: '8px',
                fontSize: '14px',
              },
            }}
          />
        ),
        tax: (
          <InputText
            name={`tax-${item.id}`}
            value="0"
            onBlur={() => {}}
            containerStyles={{ width: '108px' }}
            inputFieldProps={{
              style: {
                height: '28px',
                padding: '8px',
                fontSize: '14px',
              },
            }}
          />
        ),
        total: (
          <InputText
            name={`total-${item.id}`}
            value={String(item.totalAmount)}
            onBlur={() => {}}
            containerStyles={{ width: '137px' }}
            inputFieldProps={{
              style: {
                height: '28px',
                padding: '8px',
                fontSize: '14px',
              },
            }}
          />
        ),
        status: (
          <span className={getStatusBadgeClass(item.parsingStatus)}>
            <GetString
              text={getStatusText(item.parsingStatus)}
              fontSize="12px"
            />
          </span>
        ),
        actions: <div style={{ width: '231px' }}></div>,
      };
    });
  }, [invoiceData.items, theme]);

  const handleBack = () => {
    navigate(-1);
  };

  const handleFirmClick = (firmName: string, type: 'distributor' | 'buyer') => {
    // TODO: Navigate to firm details page
    console.log(`Navigate to ${type} details:`, firmName);
  };

  const handleReject = () => {
    // TODO: Implement reject logic
    console.log('Reject invoice');
  };

  const handleApprove = () => {
    // TODO: Implement approve logic
    console.log('Approve invoice');
  };

  return (
    <div className="invoice-details-screen">
      {/* Header */}
      <div className="invoice-details-header">
        <div className="invoice-details-header-left">
          <button
            onClick={handleBack}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              marginRight: '8px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <img
              src={SHARED_SVGS.ArrowLeft}
              alt="back"
              width={20}
              height={20}
            />
          </button>
          <div className="invoice-details-title-section">
            <span
              style={{
                fontSize: '16px',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                color: theme.text.primary,
                marginRight: '8px',
              }}
            >
              {invoiceData.invoiceNumber}
            </span>
            <span
              className="invoice-details-status-badge invoice-details-status-badge--pending"
              style={{
                backgroundColor: '#FFF4E5',
                color: '#F59E0B',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '12px',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {invoiceData.status}
            </span>
          </div>
        </div>
        <div className="invoice-details-header-right">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              marginRight: '16px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                color: '#8C8C8C',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              Submitted by:
            </span>
            <span
              style={{
                fontSize: '14px',
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {invoiceData.submittedBy}; {invoiceData.submittedOn}
            </span>
          </div>
          <LightTooltip
            placement="bottom"
            title={
              <div className="invoice-view-tooltip">
                <ul className="invoice-view-tooltip__list">
                  <li>Opens in a new tab with a click</li>
                  <li>
                    Navigate between invoice light view to see pages side by
                    side
                  </li>
                </ul>
              </div>
            }
          >
            <span>
              <ZoButton
                label="View Invoice"
                variant="primary"
                onClick={() => {}}
                startIcon={<SHARED_SVGS.External_Link width={16} height={16} />}
              />
            </span>
          </LightTooltip>
        </div>
      </div>

      {/* Main Content */}
      <div className="invoice-details-content">
        {/* Details Cards */}
        <div className="invoice-details-cards">
          {/* Distributor/CFA Details */}
          <div className="invoice-details-card">
            <div className="invoice-details-card-header">
              <span
                style={{
                  fontSize: '12px',
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: theme.text.primary,
                  textTransform: 'uppercase',
                }}
              >
                DISTRIBUTOR / CFA DETAILS
              </span>
              <button
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#32A7E8',
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
              >
                <img
                  src={SHARED_SVGS.RefreshIconNew}
                  alt="remap"
                  width={16}
                  height={16}
                />
                Remap
              </button>
            </div>
            <div className="invoice-details-card-body">
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">Firm Name:</span>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <button
                    className="invoice-details-field-value invoice-details-firm-link"
                    onClick={() =>
                      handleFirmClick(
                        invoiceData.distributor.firmName,
                        'distributor'
                      )
                    }
                  >
                    {invoiceData.distributor.firmName}
                  </button>
                  <span
                    style={{
                      backgroundColor: '#D6E8FF',
                      color: '#0067FF',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    Existing
                  </span>
                </div>
              </div>
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">Address:</span>
                <span className="invoice-details-field-value">
                  {invoiceData.distributor.address}
                </span>
              </div>
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">
                  Phone Number:
                </span>
                <span className="invoice-details-field-value">
                  {invoiceData.distributor.phoneNumber}
                </span>
              </div>
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">Email ID:</span>
                <span className="invoice-details-field-value">
                  {invoiceData.distributor.emailId}
                </span>
              </div>
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">GST Number:</span>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <span className="invoice-details-field-value">
                    {invoiceData.distributor.gstNumber}
                  </span>
                  <img
                    src={SHARED_SVGS.SuccessTick}
                    alt="verified"
                    width={16}
                    height={16}
                  />
                </div>
              </div>
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">
                  Invoice Number:
                </span>
                <span className="invoice-details-field-value">
                  {invoiceData.distributor.invoiceNumber}
                </span>
              </div>
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">
                  Invoice Date:
                </span>
                <span className="invoice-details-field-value">
                  {invoiceData.distributor.invoiceDate}
                </span>
              </div>
            </div>
          </div>

          {/* Buyer Details */}
          <div className="invoice-details-card">
            <div className="invoice-details-card-header">
              <span
                style={{
                  fontSize: '12px',
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: theme.text.primary,
                  textTransform: 'uppercase',
                }}
              >
                BUYER DETAILS
              </span>
              <button
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#32A7E8',
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
              >
                <img
                  src={SHARED_SVGS.RefreshIconNew}
                  alt="remap"
                  width={16}
                  height={16}
                />
                Remap
              </button>
            </div>
            <div className="invoice-details-card-body">
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">Firm Name:</span>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <button
                    className="invoice-details-field-value invoice-details-firm-link"
                    onClick={() =>
                      handleFirmClick(invoiceData.buyer.firmName, 'buyer')
                    }
                  >
                    {invoiceData.buyer.firmName}
                  </button>
                  <span
                    style={{
                      backgroundColor: '#D6E8FF',
                      color: '#0067FF',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    Existing
                  </span>
                </div>
              </div>
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">Address:</span>
                <span className="invoice-details-field-value">
                  {invoiceData.buyer.address}
                </span>
              </div>
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">
                  Phone Number:
                </span>
                <span className="invoice-details-field-value">
                  {invoiceData.buyer.phoneNumber}
                </span>
              </div>
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">Email ID:</span>
                <span className="invoice-details-field-value">
                  {invoiceData.buyer.emailId}
                </span>
              </div>
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">GST Number:</span>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <span className="invoice-details-field-value">
                    {invoiceData.buyer.gstNumber}
                  </span>
                  <img
                    src={SHARED_SVGS.SuccessTick}
                    alt="verified"
                    width={16}
                    height={16}
                  />
                </div>
              </div>
              <div className="invoice-details-field">
                <span className="invoice-details-field-label">
                  Ordered Date:
                </span>
                <span className="invoice-details-field-value">
                  {invoiceData.buyer.orderedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="invoice-details-card invoice-details-card--summary">
            <div className="invoice-details-card-header">
              <span className="invoice-details-section-title">SUMMARY</span>
            </div>
            <div className="invoice-details-card-body invoice-details-summary-body">
              <div className="invoice-details-summary-row">
                <div className="invoice-details-summary-item">
                  <span className="invoice-details-summary-label">
                    Total Invoice Amount
                  </span>
                  <span className="invoice-details-summary-value invoice-details-summary-value--amount">
                    <span className="invoice-details-rupee-symbol">₹</span>
                    <span className="invoice-details-amount-main">
                      {
                        formatCurrency(invoiceData.summary.totalInvoiceAmount)
                          .main
                      }
                    </span>
                    <span className="invoice-details-amount-decimal">
                      {
                        formatCurrency(invoiceData.summary.totalInvoiceAmount)
                          .decimal
                      }
                    </span>
                  </span>
                </div>
                <div className="invoice-details-summary-item">
                  <span className="invoice-details-summary-label">
                    Our Products Amount
                  </span>
                  <span className="invoice-details-summary-value invoice-details-summary-value--amount">
                    <span className="invoice-details-rupee-symbol">₹</span>
                    <span className="invoice-details-amount-main">
                      {
                        formatCurrency(invoiceData.summary.ourProductsAmount)
                          .main
                      }
                    </span>
                    <span className="invoice-details-amount-decimal">
                      {
                        formatCurrency(invoiceData.summary.ourProductsAmount)
                          .decimal
                      }
                    </span>
                  </span>
                </div>
              </div>
              <div className="invoice-details-contribution-box">
                <span className="invoice-details-summary-label">
                  Contribution Amount
                </span>
                <div className="invoice-details-contribution-amount">
                  <span className="invoice-details-contribution-rupee">₹</span>
                  <span className="invoice-details-contribution-main">
                    {
                      formatCurrency(invoiceData.summary.contributionAmount)
                        .main
                    }
                  </span>
                  <span className="invoice-details-contribution-decimal">
                    {
                      formatCurrency(invoiceData.summary.contributionAmount)
                        .decimal
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Invoice Items Table */}
        <div className="invoice-details-table-section">
          <div className="invoice-details-table-section-header">
            <span className="invoice-details-section-title">
              INVOICE DETAILS
            </span>
          </div>
          <div className="invoice-details-table-header">
            <span
              style={{
                fontSize: '16px',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                color: theme.text.primary,
              }}
            >
              Invoice Items ({invoiceData.items.length})
            </span>
            <div className="invoice-details-table-controls">
              <div
                style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
              >
                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={SHARED_SVGS.KebabMenuIcon}
                    alt="more"
                    width={20}
                    height={20}
                  />
                </button>
                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SHARED_SVGS.FilterIcon width={20} height={20} />
                </button>
                <div
                  style={{
                    width: '1px',
                    height: '20px',
                    backgroundColor: '#EEEFF2',
                    margin: '0 8px',
                  }}
                />
                <div
                  style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
                >
                  <button
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '8px',
                    }}
                  >
                    <img
                      src={SHARED_SVGS.ArrowLeft}
                      alt="prev"
                      width={16}
                      height={16}
                    />
                  </button>
                  <button
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '8px',
                    }}
                  >
                    <img
                      src={SHARED_SVGS.ArrowRight}
                      alt="next"
                      width={16}
                      height={16}
                    />
                  </button>
                  <span
                    style={{
                      fontSize: '14px',
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      color: theme.text.primary,
                    }}
                  >
                    {pageNo * pageSize - pageSize + 1} -{' '}
                    {Math.min(pageNo * pageSize, invoiceData.items.length)} of{' '}
                    {invoiceData.items.length}
                  </span>
                  <span
                    style={{
                      fontSize: '14px',
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      color: theme.text.primary,
                    }}
                  >
                    {pageSize} / Page
                  </span>
                  <img
                    src={SHARED_SVGS.ArrowDown}
                    alt="dropdown"
                    width={16}
                    height={16}
                    style={{ cursor: 'pointer' }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="invoice-details-table-wrapper">
            <AllInclusiveTable
              columns={columns}
              data={tableData}
              wrapperClassName="invoice-details-table"
            />
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="invoice-details-footer">
        <ZoButton
          label="Reject"
          variant="primaryDanger"
          onClick={handleReject}
          startIcon={<img src={SHARED_SVGS.CloseWhiteIcon} alt="reject" />}
        />
        <ZoButton
          label="Approve"
          variant="primary"
          onClick={handleApprove}
          startIcon={<img src={SHARED_SVGS.CheckWhiteIcon} alt="approve" />}
        />
      </div>
    </div>
  );
};
