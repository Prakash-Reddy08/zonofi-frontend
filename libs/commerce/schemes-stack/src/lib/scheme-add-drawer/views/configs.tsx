import React from 'react';
import { SchemeDetails, Slab } from '../model';
import { Product } from '@zonofi/seller-rtk-store';

interface SchemeAddDrawerConfigsProps {
  schemeDetails: SchemeDetails;
  onChange: (val: string | Product | Slab[] | null, key: string) => any;
  onBack: () => any;
}
export const SchemeAddDrawerConfigs: React.FC<
  SchemeAddDrawerConfigsProps
> = () => {
  return (
    <div>
      <div></div>
      {/* <Autocomplete
          id={'cfas'}
          disablePortal
          multiple
          options={
            fetchCfasResponse?.isFetching
              ? []
              : fetchCfasResponse?.data?.cfas || []
          }
          value={schemeDetails?.cfas}
          aria-required
          clearOnEscape={false}
          clearIcon={null}
          onOpen={() => onOpenCfasDropdown()}
          onChange={(e, newVal, reason, details) => {
            onChange(newVal, 'cfas');
          }}
          style={{
            flex: 1,
            marginLeft: 5,
            marginRight: 5,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          getOptionLabel={(option: Location) => option?.supplierName}
          getOptionDisabled={(options) =>
            schemeDetails?.cfas?.length > 2 ? true : false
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
        /> */}

      {/* <FormControl
        style={{
          flex: 1,
          marginLeft: 5,
          marginRight: 5,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
        required={true}
        // error={errorInput === drawerInput?.name || false}
      >
        <InputLabel id="select-label" style={{ fontSize: 13 }}>
          Scheme Type
        </InputLabel>
        <Select
          labelId="select-label"
          name={'type'}
          id={'type'}
          required={true}
          value={schemeDetails?.type}
          onChange={(e) => onChange(e?.target?.value, 'type')}
          input={
            <OutlinedInput
              label={'Scheme Type'}
              sx={{ fontSize: 13 }}
              placeholder={'Scheme Type'}
            />
          }
          MenuProps={{
            PaperProps: {
              style: {
                fontSize: 13,
              },
            },
          }}
          style={{
            borderRadius: '10px',
          }}
        >
          {schemeTypeOptions?.map((option) => (
            <MenuItem key={option?.value} value={option?.value}>
              <ListItemText
                disableTypography
                primary={option?.label}
                sx={{ fontSize: 13, margin: 0 }}
              />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          label={'Start Date'}
          value={
            schemeDetails?.startDate
              ? dayjs(schemeDetails?.startDate, 'DD/MM/YYYY')
              : null
          }
          format="DD/MM/YYYY"
          onChange={(e: any) => {
            onChange(e, 'startDate');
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
            schemeDetails?.endDate
              ? dayjs(schemeDetails?.endDate, 'DD/MM/YYYY')
              : null
          }
          format="DD/MM/YYYY"
          onChange={(e: any) => {
            onChange(e, 'endDate');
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
      </LocalizationProvider> */}
    </div>
  );
};
