import React from 'react';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { getCurrencySign } from '@zonofi/common/functions/format-amount';
import { i18nService } from '@zonofi/i18n';
import './upload-invoice-form.scss';

const commonSx = {
  '& label:not(.MuiInputLabel-shrink)': {
    lineHeight: '16px',
  },
  '& label.MuiInputLabel-root': {
    fontSize: '14px',
    fontFamily: 'Segoe-UI-VF',
    color: '#8C8C8C',
    fontWeight: 500,
    zIndex: 0,
  },
  '& .MuiOutlinedInput-root': {
    height: '50px',
    alignItems: 'center',
    borderRadius: '8px',
    '& fieldset': {
      borderWidth: 1.25,
      borderColor: '#8C8C8C',
    },
    '&.Mui-focused fieldset': {
      borderWidth: 1.25,
      borderColor: '#8C8C8C',
    },
  },
  '& .MuiOutlinedInput-input': {
    height: '100%',
    fontSize: '16px',
    fontFamily: 'Segoe-UI-VF',
    color: '#000000',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    '&::placeholder': {
      color: '#BFBFBF',
      opacity: 1,
      fontSize: '14px',
    },
    '&.Mui-disabled': {
      opacity: 0.6,
    },
  },
};

const mutilineSx = {
  '& .MuiOutlinedInput-root': {
    height: '125px',
    alignItems: 'flex-start',
    borderRadius: '8px',
    '& fieldset': {
      borderWidth: 1.25,
      borderColor: '#8C8C8C',
    },
    '&.Mui-focused fieldset': {
      borderWidth: 1.25,
      borderColor: '#8C8C8C',
    },
  },
  '& .MuiOutlinedInput-input': {
    height: '100%',
    fontSize: '16px',
    fontFamily: 'Segoe-UI-VF',
    color: '#000000',
    fontWeight: 500,
    '&::placeholder': {
      color: '#BFBFBF',
      opacity: 1,
      fontSize: '15px',
    },
  },
};

export const invoiceDetails = [
  {
    key: 'orderNumbers',
    label: 'Order Numbers',
    type: 'dropdown',
    required: false,
    placeHolder: 'Select Order Numbers',
  },
  {
    key: 'invoiceNumber',
    label: 'Invoice Number',
    required: true,
    placeHolder: 'Enter Invoice Number',
  },
  {
    key: 'invoiceAmount',
    label: 'Invoice Amount',
    required: true,
    prefix: getCurrencySign(),
    placeHolder: 'Enter Amount',
  },
  {
    key: 'invoiceDate',
    label: 'Invoice Date',
    type: 'date',
    required: true,
    placeHolder: 'DD/MM/YYYY',
  },
  {
    key: 'dueDate',
    label: 'Due Date',
    type: 'date',
    required: true,
    placeHolder: 'DD/MM/YYYY',
  },
  {
    key: 'note',
    label: 'Note',
    required: false,
    placeHolder: 'Enter Message...',
    mutiline: true,
  },
];

interface UploadInvoiceFormProps {
  formData: Record<string, any>;
  handleChange: (key: string, value: any) => void;
  orderDropdownOptions: { label: string; value: string }[];
}

export const UploadInvoiceForm: React.FC<UploadInvoiceFormProps> = ({
  formData,
  handleChange,
  orderDropdownOptions,
}) => {
  return (
    <>
      {invoiceDetails.map((field, index) => {
        const label = `${field.label}${field.required ? '*' : ''}`;

        if (field.type === 'dropdown') {
          return (
            <TextField
              key={`${field.key}-${index}`}
              select
              label={label}
              value={(formData[field.key] ?? []) as string[]}
              onChange={(e) => handleChange(field.key, e.target.value)}
              fullWidth
              margin="normal"
              variant="outlined"
              sx={commonSx}
              InputLabelProps={{ shrink: true }}
              disabled={orderDropdownOptions?.length === 0}
              SelectProps={{
                multiple: true,
                displayEmpty: true,
                renderValue: (selected) => {
                  const values = selected as string[];
                  if (!values.length) {
                    return (
                      <span
                        style={{
                          color: '#BFBFBF',
                          fontSize: '14px',
                          fontFamily: 'Segoe-UI-VF',
                          fontWeight: 500,
                        }}
                      >
                        {field.placeHolder}
                      </span>
                    );
                  }

                  return orderDropdownOptions
                    .filter((opt) => values.includes(opt.value))
                    .map((opt) => opt.label)
                    .join(', ');
                },
              }}
            >
              {orderDropdownOptions.map((opt) => (
                <MenuItem
                  key={opt.value}
                  value={opt.value}
                  sx={{
                    fontSize: '14px',
                    fontFamily: 'Segoe-UI-VF',
                    '&.Mui-selected': {
                      backgroundColor: '#132C45',
                      color: '#FFFFFF',
                    },
                    '&.Mui-selected:hover': {
                      backgroundColor: '#132C45',
                    },
                  }}
                >
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
          );
        }

        if (field.type === 'date') {
          return (
            <LocalizationProvider
              key={`${field.key}-${index}`}
              dateAdapter={AdapterDayjs}
            >
              <DatePicker
                label={label}
                value={
                  formData[field.key]
                    ? dayjs(formData[field.key] as string, 'DD/MM/YYYY')
                    : null
                }
                onChange={(date) =>
                  handleChange(field.key, date ? date.format('DD/MM/YYYY') : '')
                }
                slotProps={{
                  textField: {
                    fullWidth: true,
                    margin: 'normal',
                    variant: 'outlined',
                    sx: commonSx,
                    InputLabelProps: { shrink: true },
                    inputProps: {
                      placeholder: field.placeHolder,
                    },
                  },
                }}
              />
            </LocalizationProvider>
          );
        }

        return (
          <TextField
            key={`${field.key}-${index}`}
            label={label}
            value={formData[field.key] ?? ''}
            onChange={(e) => handleChange(field.key, e.target.value)}
            fullWidth
            margin="normal"
            variant="outlined"
            sx={{
              ...commonSx,
              ...(field.mutiline && mutilineSx),
            }}
            placeholder={field.placeHolder}
            multiline={field.mutiline}
            rows={field.mutiline ? 4 : undefined}
            InputLabelProps={{ shrink: true }}
            InputProps={{
              startAdornment: field.label?.includes('Amount') ? (
                <div className="invoice-amount-view">
                  <span className="invoice-amount-view-text font-regular">
                    {i18nService.getCurrencySymbol()}
                  </span>
                  <span className="invoice-amount-view-divider-view" />
                </div>
              ) : null,
            }}
          />
        );
      })}
    </>
  );
};
