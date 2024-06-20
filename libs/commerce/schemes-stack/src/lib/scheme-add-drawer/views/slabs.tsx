import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import {
  Location,
  Product,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Autocomplete, TextField } from '@mui/material';
import { PNGS } from '@zonofi/commerce-design-system';

interface Slab {
  cfas: Location[];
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
  onBack: () => any;
}

export const SchemeAddDrawerSlabs: React.FC<SchemeAddDrawerSlabsProps> = ({
  onChange,
  schemeDetails,
  onBack,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchCfas, fetchCfasResponse] = useLazyGetAllLocationsQuery();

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

  const onUpdate = (val: any, name: string, index: number) => {
    const temp = [
      ...schemeDetails?.slabs?.map((slab, i) => {
        if (index === i) {
          return {
            ...slab,
            [name]: val,
          };
        }
        return slab;
      }),
    ];
    onChange(temp, 'slabs');
  };

  const onOpenCfasDropdown = () => {
    fetchCfas({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
    });
  };

  const onSearchCfas = (val: string) => {
    fetchCfas({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
      searchKey: val,
    });
  };

  return (
    <div className="scheme-add-drawer-details">
      {schemeDetails?.slabs?.map((slab, index) => {
        return (
          <div className="scheme-drawer-section scheme-drawer-section-slab">
            <p
              className="scheme-drawer-section-title"
              style={{ ...theme.fontConfig.semiBold, cursor: 'pointer' }}
              onClick={onBack}
            >
              <img src={PNGS.LeftArrow} /> Back
            </p>
            {index === 0 && (
              <p
                className="scheme-drawer-section-title"
                style={{ ...theme.fontConfig.bold }}
              >
                Slabs
              </p>
            )}
            <div className="scheme-drawer-block">
              <Autocomplete
                id={'cfas'}
                disablePortal
                multiple
                options={
                  fetchCfasResponse?.isFetching
                    ? []
                    : fetchCfasResponse?.data?.cfas || []
                }
                value={slab?.cfas}
                aria-required
                clearOnEscape={false}
                clearIcon={null}
                onOpen={() => onOpenCfasDropdown()}
                onChange={(e, newVal, reason, details) => {
                  console.log(e, newVal, reason, details);
                  onUpdate(newVal, 'cfas', index);
                }}
                style={{
                  flex: 1,
                  marginLeft: 5,
                  marginRight: 5,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
                getOptionLabel={(option: Location) => option?.supplierName}
                getOptionDisabled={(options) =>
                  slab?.cfas?.length > 2 ? true : false
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="CFA's"
                    placeholder="Select"
                    inputProps={{
                      ...params.inputProps,
                      style: { fontSize: 13 },
                    }}
                    InputLabelProps={{
                      ...params.InputLabelProps,
                      style: {
                        fontSize: 13,
                      },
                    }}
                    InputProps={{
                      ...params.InputProps,
                      sx: { borderRadius: '10px' },
                    }}
                    onChange={(e) => onSearchCfas(e?.target?.value)}
                    required={true}
                  />
                )}
                loading={fetchCfasResponse?.isFetching}
                renderOption={(props, option) => {
                  return (
                    <li
                      {...props}
                      key={props?.id}
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'flex-start',
                        padding: 5,
                        paddingLeft: 15,
                        paddingRight: 15,
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span
                          className="comms-font-size-regular"
                          style={{ ...theme.fontConfig.semiBold }}
                        >
                          {option?.supplierName}
                        </span>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 4,
                            ...theme.fontConfig.regular,
                          }}
                          className="comms-font-size-small"
                        >
                          <span>{`Phone: ${option?.phone}`}</span>
                          <div className="scheme-drawer-dot" />
                          <span>{`State: ${option?.state}`}</span>
                          <div className="scheme-drawer-dot" />
                          <span>{`Code: ${option?.fulfillmentLocationCode}`}</span>
                        </div>
                      </div>
                    </li>
                  );
                }}
              />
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
                    onUpdate(e, 'startDate', index);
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
                    onUpdate(e, 'endDate', index);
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
              <div
                style={{
                  display: 'flex',
                  flex: 1,
                  marginLeft: 5,
                  marginRight: 5,
                }}
              >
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
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                  error={false}
                />
              </div>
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
              <div className="scheme-drawer-remove-slab">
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
          </div>
        );
      })}
      <div className="scheme-drawer-section">
        <div>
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
    </div>
  );
};
