import React, { useState, useEffect } from 'react';
import { Dialog } from '@mui/material';
import { ZoInputText } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import './edit-invoice-footer-modal.scss';
interface InvoiceFooterData {
  freight_charges?: number | null;
  discount_amount?: number | null;
  gst_amount?: number | null;
  total_quantity?: number | null;
}

interface EditInvoiceFooterModalProps {
  open: boolean;
  onClose: () => void;
  initialData: InvoiceFooterData;
  editingField: {
    fieldName: string;
    currentValue: any;
  } | null;
  onSave: (data: Partial<InvoiceFooterData>) => Promise<void>;
  isLoading: boolean;
}

export const EditInvoiceFooterModal: React.FC<EditInvoiceFooterModalProps> = ({
  open,
  onClose,
  initialData,
  editingField,
  onSave,
  isLoading,
}) => {
  const [formData, setFormData] = useState<InvoiceFooterData>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      // Convert gst_amount from paise to rupees for display
      const displayData = {
        ...initialData,
        gst_amount:
          initialData.gst_amount !== null &&
          initialData.gst_amount !== undefined
            ? initialData.gst_amount / 100
            : null,
        discount_amount:
          initialData.discount_amount !== null &&
          initialData.discount_amount !== undefined
            ? initialData.discount_amount / 100
            : null,
        freight_charges:
          initialData.freight_charges !== null &&
          initialData.freight_charges !== undefined
            ? initialData.freight_charges / 100
            : null,
      };
      setFormData(displayData);
      setErrors({});
    }
  }, [open, initialData]);

  const handleInputChange = (field: keyof InvoiceFooterData, value: string) => {
    const numValue = value === '' ? null : parseFloat(value);
    setFormData((prev) => ({
      ...prev,
      [field]: numValue,
    }));

    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validate numeric fields
    const numericFields: (keyof InvoiceFooterData)[] = [
      'freight_charges',
      'discount_amount',
      'gst_amount',
      'total_quantity',
    ];

    numericFields.forEach((field) => {
      const value = formData[field];
      if (value !== null && value !== undefined && isNaN(value)) {
        newErrors[field] = 'Please enter a valid number';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      // Error handling will be done by the parent component
    }
  };

  const handleCancel = () => {
    setFormData(initialData);
    setErrors({});
    onClose();
  };

  const getFieldConfig = (fieldName: string) => {
    const configs: Record<
      string,
      { label: string; type: 'currency' | 'number'; placeholder: string }
    > = {
      freight_charges: {
        label: 'Edit Freight & Forwarding Charges',
        type: 'currency',
        placeholder: '₹1,000',
      },
      discount_amount: {
        label: 'Edit Discount Amount',
        type: 'currency',
        placeholder: '₹20',
      },
      gst_amount: {
        label: 'Edit GST Amount',
        type: 'currency',
        placeholder: '₹20',
      },
      total_quantity: {
        label: 'Edit Total Qty',
        type: 'number',
        placeholder: '300',
      },
    };
    return configs[fieldName] || configs.freight_charges;
  };

  const renderInputField = (
    field: keyof InvoiceFooterData,
    type: 'currency' | 'number' = 'number'
  ) => {
    const value = formData[field];
    const displayValue =
      value === null || value === undefined ? '' : value.toString();

    return (
      <div className="modal-field">
        <ZoInputText
          name={field}
          value={displayValue}
          onBlur={(val: string) => handleInputChange(field, val)}
          placeholder={getFieldConfig(field).placeholder}
          inputFieldProps={{
            type: 'number',
            step: type === 'currency' ? '0.01' : '1',
          }}
          startAdornment={
            type === 'currency' ? (
              <span className="currency-symbol">₹</span>
            ) : undefined
          }
          containerStyles={{ width: '100%' }}
          error={!!errors[field]}
          helperText={errors[field]}
        />
      </div>
    );
  };

  if (!editingField) {
    return null;
  }

  const fieldConfig = getFieldConfig(editingField.fieldName);

  return (
    <Dialog
      open={open}
      onClose={handleCancel}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '8px',
          padding: '0',
          maxWidth: '330px',
        },
      }}
    >
      <div className="edit-invoice-footer-modal">
        <div className="modal-header">
          <h2 className="modal-title">{fieldConfig.label}</h2>
          <button
            className="close-button"
            onClick={handleCancel}
            disabled={isLoading}
          >
            <img src={SHARED_SVGS.CloseWhiteIcon} alt="Close" />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            {renderInputField(
              editingField.fieldName as keyof InvoiceFooterData,
              fieldConfig.type
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button
            onClick={handleCancel}
            className="cancel-button"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="save-button"
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </Dialog>
  );
};
