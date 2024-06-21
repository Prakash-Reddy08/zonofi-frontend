import React, { useContext } from 'react';
import {
  Autocomplete,
  FormControl,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
} from '@mui/material';
import {
  Location,
  Product,
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

interface Slab {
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
  cfas: Location[];
  startDate: string;
  endDate: string;
  slabs: Slab[];
}

interface SchemeAddDrawerDetailsProps {
  schemeDetails: SchemeDetails;
  onChange: (val: string | Product | null | Location[], key: string) => any;
}

export const SchemeAddDrawerDetails: React.FC<SchemeAddDrawerDetailsProps> = ({
  schemeDetails,
  onChange,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchProductsList, fetchProductsListResponse] =
    useGetProductsListMutation();
  const [fetchCfas, fetchCfasResponse] = useLazyGetAllLocationsQuery();

  const onOpenProductsDropdown = () => {
    fetchProductsList({
      workspaceId: workspaceId,
      params: {
        pageNo: 1,
        pageSize: 10,
      },
      body: {
        searchKey: '',
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCategoryCodesList: true,
      },
    });
  };

  const onSearch = (val: string) => {
    fetchProductsList({
      workspaceId: workspaceId,
      params: {
        pageNo: 1,
        pageSize: 10,
      },
      body: {
        searchKey: val,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCategoryCodesList: true,
      },
    });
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

  const schemeTypeOptions = [
    { value: 'discount', label: 'Discount' },
    { value: 'freeProduct', label: 'Free Product' },
  ];

  return (
    <div className="scheme-add-drawer-details scheme-drawer-section">
      <p
        className="scheme-drawer-section-title"
        style={{ ...theme.fontConfig.bold }}
      >
        Scheme Details
      </p>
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
          label={'Scheme Name'}
          name={'name'}
          id={'name'}
          required={true}
          onChange={(e) => onChange(e?.target?.value, 'name')}
          value={schemeDetails?.name}
          style={{
            flex: 1,
            marginLeft: 5,
            marginRight: 5,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          error={false}
          // helperText={
          //   errorInput === drawerInput?.name
          //     ? errorType === ErrorTypes.REQUIRED
          //       ? 'Required field'
          //       : 'Invalid'
          //     : null
          // }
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
          label={'Scheme Code'}
          name={'code'}
          id={'code'}
          required={true}
          onChange={(e) => onChange(e?.target?.value, 'code')}
          value={schemeDetails?.code}
          style={{
            flex: 1,
            marginLeft: 5,
            marginRight: 5,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          error={false}
          // helperText={
          //   errorInput === drawerInput?.name
          //     ? errorType === ErrorTypes.REQUIRED
          //       ? 'Required field'
          //       : 'Invalid'
          //     : null
          // }
        />
        <FormControl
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
            {/* {refreshIcon && refreshIcon[drawerInput?.name]?.enable ? (
          <MenuItem
            key={'new'}
            value={'new'}
            onClick={() => refreshIcon[drawerInput?.name]?.onClick()}
            sx={{ fontSize: 13, margin: 0 }}
          >
            + Add New {drawerInput?.label}
          </MenuItem>
        ) : null} */}
          </Select>
          {/* {errorInput === drawerInput?.name ? (
          <FormHelperText>Required field</FormHelperText>
        ) : null} */}
        </FormControl>
      </div>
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
          value={schemeDetails?.cfas}
          aria-required
          clearOnEscape={false}
          clearIcon={null}
          onOpen={() => onOpenCfasDropdown()}
          onChange={(e, newVal, reason, details) => {
            console.log(e, newVal, reason, details);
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
        />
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
              console.log(e);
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
              console.log(e);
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
        </LocalizationProvider>
      </div>
      <div className="scheme-drawer-block">
        <Autocomplete
          id={'product'}
          disablePortal
          options={
            fetchProductsListResponse?.isLoading
              ? []
              : fetchProductsListResponse?.data?.products || []
          }
          value={schemeDetails?.product}
          aria-required
          clearOnEscape={false}
          clearIcon={null}
          onOpen={() => onOpenProductsDropdown()}
          onChange={(e, newVal, reason, details) => {
            console.log(e, newVal, reason, details);
            onChange(newVal, 'product');
          }}
          style={{
            flex: 1,
            marginLeft: 5,
            marginRight: 5,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          getOptionLabel={(option: Product) =>
            option?.productVariants?.[0]?.name
          }
          renderInput={(params) => (
            <TextField
              {...params}
              label="Product"
              placeholder="Find Product by SKU, Product Title"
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
              onChange={(e) => onSearch(e?.target?.value)}
              required={true}
            />
          )}
          loading={fetchProductsListResponse?.isLoading}
          renderOption={(props, option: Product) => {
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
                    {option?.productVariants?.[0]?.name}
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
                    <span>{`SKU: ${option?.productVariants?.[0]?.sku}`}</span>
                    <div className="scheme-drawer-dot" />
                    <span>{`PTS: ${getFormattedAmount(
                      Number(option?.productVariants?.[0]?.price)
                    )}`}</span>
                  </div>
                </div>
              </li>
            );
          }}
        />
      </div>
    </div>
  );
};
