import React from 'react';
import './dispatch-info-details.scss';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import TextField from '@mui/material/TextField';
import { SVGS } from '../../../../assets';
import { InputWrapper } from '../input-wrapper';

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
      color: '#D9D9D9',
      opacity: 1,
      fontSize: '16px',
    },
    '&.Mui-disabled': {
      opacity: 0.6,
    },
  },
};

const dispatch_Vehicle_Details = [
  {
    key: 'docketNumber',
    label: 'AWB / LR/ Docket Number*',
    placeholder: 'AWB / LR / Docket Number',
    type: 'text',
  },
  {
    key: 'dispatchDate',
    label: 'Select the Dispatch Date*',
    placeholder: 'Select Date',
    type: 'date',
  },
];

const dispatch_package_Details = [
  {
    key: 'destination',
    label: '',
    placeholder: 'Total Box',
    icon: SVGS.Assets,
  },
  {
    key: 'vehicleNumber',
    label: '',
    placeholder: 'Total Weight',
    icon: SVGS.Weight,
  },
];

interface DispatchInfoDetailsProps {
  formData: Record<string, string | string[]>;
  onChange: (key: string, value: string) => void;
}

export const DispatchInfoDetails: React.FC<DispatchInfoDetailsProps> = ({
  formData,
  onChange,
}) => {
  return (
    <div className="dispatch-details">
      {dispatch_Vehicle_Details.map((field, index) => {
        switch (field.type) {
          case 'date':
            const value = formData[field.key]
              ? dayjs(formData[field.key] as string, 'DD/MM/YYYY')
              : null;
            return (
              <LocalizationProvider
                dateAdapter={AdapterDayjs}
                key={`${field.key}-${index}`}
              >
                <DatePicker
                  label={field.label}
                  value={value ? dayjs(value, 'DD/MM/YYYY') : null}
                  onChange={(newValue) =>
                    onChange(field.key, newValue?.format('DD/MM/YYYY') ?? '')
                  }
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      margin: 'normal',
                      variant: 'outlined',
                      sx: commonSx,
                      InputLabelProps: { shrink: true },
                      inputProps: {
                        placeholder: field.placeholder,
                      },
                    },
                  }}
                />
              </LocalizationProvider>
            );
          default:
            return (
              <TextField
                key={`${field.key}-${index}`}
                label={field.label}
                value={(formData[field.key] as string) ?? ''}
                onChange={(e) => onChange(field.key, e.target.value)}
                fullWidth
                margin="normal"
                variant="outlined"
                sx={commonSx}
                InputLabelProps={{ shrink: true }}
                placeholder={field.placeholder}
              />
            );
        }
      })}

      <div className="dispatch-details--secondary-view">
        <span className="dispatch-details--title font-medium">
          {
            'Please enter the number of boxes you are sending or the total weight of the package'
          }
        </span>

        <div className="dispatch-details--bottom-view">
          {dispatch_package_Details?.map((field, index) => (
            <InputWrapper
              icon={field.icon}
              placeholder={field.placeholder}
              value={(formData[field.key] as string) ?? ''}
              onChange={(value) => onChange(field.key, value)}
            />
          ))}
          {/* */}
        </div>
      </div>
    </div>
  );
};
