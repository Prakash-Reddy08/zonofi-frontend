import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { Product } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { TextField } from '@mui/material';

interface Slab {
  cfas: any[];
  startDate: string;
  endDate: string;
  minOrderQty: string;
  maxOrderQty: string;
  freeQty: string;
  discount: string;
}

interface SchemeDetails {
  name: string;
  code: string;
  type: 'freeProduct' | 'discount' | '';
  product: Product | null;
  slabs: Slab[];
}

interface SchemeAddDrawerSlabsProps {
  schemeDetails: SchemeDetails;
  onChange: (val: string | Product | Slab[] | null, key: string) => any;
}

export const SchemeAddDrawerSlabs: React.FC<SchemeAddDrawerSlabsProps> = ({
  onChange,
  schemeDetails,
}) => {
  const { theme } = useContext(ThemeContext);

  const onAddSlab = () => {
    const temp = [...schemeDetails?.slabs];
    temp?.push({
      cfas: [],
      startDate: '',
      endDate: '',
      minOrderQty: '',
      maxOrderQty: '',
      freeQty: '',
      discount: '',
    });
    onChange(temp, 'slabs');
  };

  const onRemoveSlab = (index: number) => {
    let temp = [...schemeDetails?.slabs];
    temp = temp?.filter((item, i) => index !== i);
    onChange(temp, 'slabs');
  };

  const onUpdate = (val: any, name: string, index: number) => {};

  return (
    <div className="scheme-add-drawer-details">
      {schemeDetails?.slabs?.map((slab, index) => {
        return (
          <div className="scheme-drawer-section scheme-drawer-section-slab">
            {index === 0 && (
              <p
                className="scheme-drawer-section-title"
                style={{ ...theme.fontConfig.bold }}
              >
                Slabs
              </p>
            )}
            <div className="scheme-drawer-block">
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label={'Start Date'}
                  value={
                    slab?.startDate
                      ? dayjs(slab?.startDate, 'DD/MM/YYYY')
                      : null
                  }
                  format="DD/MM/YYYY"
                  onChange={(e: any) => {
                    console.log(e);
                  }}
                  sx={{
                    marginLeft: '5px',
                    marginRight: '5px',
                    fontSize: '13px',
                    flex: 1,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    '& .MuiFormLabel-root': {
                      fontSize: 13,
                    },
                    '& .MuiOutlinedInput-root': {
                      fontSize: 13,
                      borderRadius: '10px', // Set your desired border radius here
                    },
                  }}
                  slotProps={{
                    textField: {
                      required: false,
                    },
                  }}
                />
              </LocalizationProvider>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label={'End Date'}
                  value={
                    slab?.endDate ? dayjs(slab?.endDate, 'DD/MM/YYYY') : null
                  }
                  format="DD/MM/YYYY"
                  onChange={(e: any) => {
                    console.log(e);
                  }}
                  sx={{
                    marginLeft: '5px',
                    marginRight: '5px',
                    fontSize: '13px',
                    flex: 1,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    '& .MuiFormLabel-root': {
                      fontSize: 13,
                    },
                    '& .MuiOutlinedInput-root': {
                      fontSize: 13,
                      borderRadius: '10px', // Set your desired border radius here
                    },
                  }}
                  slotProps={{
                    textField: {
                      required: false,
                    },
                  }}
                />
              </LocalizationProvider>
            </div>
            <div className="scheme-drawer-block">
              <TextField
                variant="outlined"
                inputProps={{
                  style: { fontSize: 13 },
                  maxLength: 50,
                }}
                InputLabelProps={{ style: { fontSize: 13 } }}
                InputProps={{
                  sx: { borderRadius: '10px' },
                }}
                label={'Min Order Qty'}
                name={'minOrderQty'}
                id={'minOrderQty'}
                required={true}
                onChange={(e) =>
                  onUpdate(e?.target?.value, 'minOrderQty', index)
                }
                value={slab?.minOrderQty}
                style={{
                  flex: 1,
                  marginLeft: 5,
                  marginRight: 5,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
                error={false}
              />
              <TextField
                variant="outlined"
                inputProps={{
                  style: { fontSize: 13 },
                  maxLength: 50,
                }}
                InputLabelProps={{ style: { fontSize: 13 } }}
                InputProps={{
                  sx: { borderRadius: '10px' },
                }}
                label={'Max Order Qty'}
                name={'maxOrderQty'}
                id={'maxOrderQty'}
                required={true}
                onChange={(e) =>
                  onUpdate(e?.target?.value, 'maxOrderQty', index)
                }
                value={slab?.maxOrderQty}
                style={{
                  flex: 1,
                  marginLeft: 5,
                  marginRight: 5,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
                error={false}
              />
              {schemeDetails?.type === 'freeProduct' ? (
                <TextField
                  variant="outlined"
                  inputProps={{
                    style: { fontSize: 13 },
                    maxLength: 50,
                  }}
                  InputLabelProps={{ style: { fontSize: 13 } }}
                  InputProps={{
                    sx: { borderRadius: '10px' },
                  }}
                  label={'Free Quantity'}
                  name={'freeQty'}
                  id={'freeQty'}
                  required={true}
                  onChange={(e) => onUpdate(e?.target?.value, 'freeQty', index)}
                  value={slab?.freeQty}
                  style={{
                    flex: 1,
                    marginLeft: 5,
                    marginRight: 5,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                  error={false}
                />
              ) : (
                <TextField
                  variant="outlined"
                  inputProps={{
                    style: { fontSize: 13 },
                    maxLength: 50,
                  }}
                  InputLabelProps={{ style: { fontSize: 13 } }}
                  InputProps={{
                    sx: { borderRadius: '10px' },
                  }}
                  label={'Discount(%)'}
                  name={'discount'}
                  id={'discount'}
                  required={true}
                  onChange={(e) =>
                    onUpdate(e?.target?.value, 'discount', index)
                  }
                  value={slab?.discount}
                  style={{
                    flex: 1,
                    marginLeft: 5,
                    marginRight: 5,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                  error={false}
                />
              )}
              {index !== 0 && (
                <span
                  className="scheme-drawer-remove-slab-btn"
                  style={{
                    ...theme.fontConfig.semiBold,
                  }}
                  onClick={() => onRemoveSlab(index)}
                >
                  - Remove
                </span>
              )}
            </div>
          </div>
        );
      })}
      <div className="scheme-drawer-section">
        <span
          className="scheme-drawer-add-slab-btn"
          style={{
            ...theme.fontConfig.semiBold,
          }}
          onClick={onAddSlab}
        >
          + Add Slab
        </span>
      </div>
    </div>
  );
};
