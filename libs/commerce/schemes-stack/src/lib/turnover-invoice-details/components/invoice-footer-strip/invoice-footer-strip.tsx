import React from 'react';
import './invoice-footer-strip.scss';
import { EditableFooterField } from '../editable-footer-field/editable-footer-field';
import { getFormattedAmount } from '@zonofi/common';

export interface InvoiceFooterData {
  freight_charges?: number | null;
  discount_amount?: number | null;
  gst_amount?: number | null;
  total_quantity?: number | null;
}

interface InvoiceFooterStripProps {
  data: InvoiceFooterData;
  isEditable: boolean;
  onFieldClick: (fieldName: string, currentValue: any) => void;
}

export const InvoiceFooterStrip: React.FC<InvoiceFooterStripProps> = ({
  data,
  isEditable,
  onFieldClick,
}) => {
  const formatCurrency = (value?: number | null): string => {
    if (value === null || value === undefined) return '-';
    return `₹${getFormattedAmount(value)}`;
  };

  const formatQuantity = (value?: number | null): string => {
    if (value === null || value === undefined) return '-';
    return value.toString();
  };

  return (
    <div className="invoice-footer-strip">
      <div className="footer-fields">
        <div className="footer-field">
          <span className="field-label">
            Freight & Forwarding Charges: {formatCurrency(data.freight_charges)}
          </span>
          {isEditable && (
            <EditableFooterField
              value=""
              isEditable={isEditable}
              onClick={() =>
                onFieldClick('freight_charges', data.freight_charges)
              }
            />
          )}
        </div>
        <div className="footer-field">
          <span className="field-label">
            Discount Amount: {formatCurrency(data.discount_amount)}
          </span>
          {isEditable && (
            <EditableFooterField
              value=""
              isEditable={isEditable}
              onClick={() =>
                onFieldClick('discount_amount', data.discount_amount)
              }
            />
          )}
        </div>
        <div className="footer-field">
          <span className="field-label">
            GST Amount: {formatCurrency(data.gst_amount)}
          </span>
          {isEditable && (
            <EditableFooterField
              value=""
              isEditable={isEditable}
              onClick={() => onFieldClick('gst_amount', data.gst_amount)}
            />
          )}
        </div>
        <div className="footer-field">
          <span className="field-label">
            Total Qty: {formatQuantity(data.total_quantity)}
          </span>
          {isEditable && (
            <EditableFooterField
              value=""
              isEditable={isEditable}
              onClick={() =>
                onFieldClick('total_quantity', data.total_quantity)
              }
            />
          )}
        </div>
      </div>
    </div>
  );
};
