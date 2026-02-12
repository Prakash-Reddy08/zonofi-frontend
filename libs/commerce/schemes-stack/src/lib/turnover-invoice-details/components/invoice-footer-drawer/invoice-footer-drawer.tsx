import React, { useState, useEffect } from 'react';
import Drawer from '@mui/material/Drawer';
import { CustomHeader } from '@zonofi/seller-design-system';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText } from '@zonofi/zo-components';
import './invoice-footer-drawer.scss';

export interface InvoiceFooterData {
  freight_charges?: number | null;
  discount_amount?: number | null;
  gst_amount?: number | null;
  total_quantity?: number | null;
}

interface InvoiceFooterDrawerProps {
  open: boolean;
  onClose: () => void;
  initialData: InvoiceFooterData;
  onSave: (data: Partial<InvoiceFooterData>) => Promise<void>;
  isLoading: boolean;
  invoiceName?: string;
  /** When false, drawer is read-only (e.g. duplicate invoice). Default true. */
  editable?: boolean;
}

const FIELD_CONFIG: Array<{
  key: keyof InvoiceFooterData;
  label: string;
  type: 'currency' | 'number';
  placeholder: string;
}> = [
  {
    key: 'freight_charges',
    label: 'Freight & Forwarding Charges',
    type: 'currency',
    placeholder: '₹1,000',
  },
  {
    key: 'discount_amount',
    label: 'Discount Amount',
    type: 'currency',
    placeholder: '₹20',
  },
  {
    key: 'gst_amount',
    label: 'GST Amount',
    type: 'currency',
    placeholder: '₹20',
  },
  {
    key: 'total_quantity',
    label: 'Total Qty',
    type: 'number',
    placeholder: '300',
  },
];

export const InvoiceFooterDrawer: React.FC<InvoiceFooterDrawerProps> = ({
  open,
  onClose,
  initialData,
  onSave,
  isLoading,
  invoiceName = '',
  editable = true,
}) => {
  const [formData, setFormData] = useState<InvoiceFooterData>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toDisplayData = (data: InvoiceFooterData): InvoiceFooterData => {
    return {
      ...data,
      freight_charges:
        data.freight_charges != null ? data.freight_charges / 100 : null,
      discount_amount:
        data.discount_amount != null ? data.discount_amount / 100 : null,
      gst_amount: data.gst_amount != null ? data.gst_amount / 100 : null,
      total_quantity: data.total_quantity ?? null,
    };
  };

  useEffect(() => {
    if (open) {
      setFormData(toDisplayData(initialData));
      setErrors({});
    }
  }, [open, initialData]);

  const handleInputChange = (field: keyof InvoiceFooterData, value: string) => {
    const numValue = value === '' ? null : parseFloat(value);
    setFormData((prev) => ({ ...prev, [field]: numValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    (FIELD_CONFIG as Array<{ key: keyof InvoiceFooterData }>).forEach(
      ({ key }) => {
        const value = formData[key];
        if (value !== null && value !== undefined && isNaN(value)) {
          newErrors[key] = 'Please enter a valid number';
        }
      }
    );
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleClose = async () => {
    if (editable && validateForm()) {
      try {
        await onSave(formData);
      } catch {
        // Parent handles toast
      }
    }
    onClose();
  };

  return (
    <Drawer
      open={open}
      onClose={isLoading ? () => {} : handleClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '36%',
          minWidth: 360,
          overflowX: 'hidden',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <div
        className={`invoice-footer-drawer${!editable ? ' invoice-footer-drawer--read-only' : ''}`}
      >
        <div className="invoice-footer-drawer-header">
          <div className="invoice-footer-drawer-header-left">
            <CustomHeader
              left={['other']}
              right={[]}
              extraJSXElements={[
                <div className="invoice-footer-drawer-header-text">
                  <span className="invoice-footer-drawer-header-text-heading primary-font-semibold">
                    More details
                  </span>
                  {invoiceName && (
                    <span className="invoice-footer-drawer-header-text-description primary-font-regular">
                      {invoiceName}
                    </span>
                  )}
                </div>,
              ]}
            />
          </div>
          <img
            src={SHARED_SVGS.CloseIconNew}
            alt=""
            className="close-drawer-icon"
            onClick={isLoading ? undefined : handleClose}
            role="button"
            tabIndex={isLoading ? -1 : 0}
            onKeyDown={(e) => !isLoading && e.key === 'Enter' && handleClose()}
            style={
              isLoading ? { opacity: 0.5, cursor: 'not-allowed' } : undefined
            }
          />
        </div>

        <div className="invoice-footer-drawer-body">
          <div className="invoice-footer-drawer-body-card">
            {FIELD_CONFIG.map(({ key, label, type, placeholder }) => {
              const value = formData[key];
              const displayValue =
                value === null || value === undefined ? '' : String(value);
              return (
                <div key={key} className="invoice-footer-drawer-field">
                  <label className="invoice-footer-drawer-field-label primary-font-regular">
                    {label}
                  </label>
                  <ZoInputText
                    name={key}
                    value={displayValue}
                    onBlur={(val: string) =>
                      editable ? handleInputChange(key, val) : undefined
                    }
                    placeholder={placeholder}
                    inputFieldProps={{
                      type: 'number',
                      step: type === 'currency' ? '0.01' : '1',
                      readOnly: !editable,
                      disabled: !editable,
                    }}
                    startAdornment={
                      type === 'currency' ? (
                        <span className="currency-symbol">₹</span>
                      ) : undefined
                    }
                    containerStyles={{ width: '100%' }}
                    error={!!errors[key]}
                    helperText={errors[key]}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Drawer>
  );
};
