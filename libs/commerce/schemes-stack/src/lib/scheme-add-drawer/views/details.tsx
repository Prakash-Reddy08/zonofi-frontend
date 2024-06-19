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
  Product,
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';

interface SchemeDetails {
  name: string;
  code: string;
  type: string;
  product: Product | null;
}

interface SchemeAddDrawerDetailsProps {
  schemeDetails: SchemeDetails;
  onChange: (val: string | Product | null, key: string) => any;
}

export const SchemeAddDrawerDetails: React.FC<SchemeAddDrawerDetailsProps> = ({
  schemeDetails,
  onChange,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchProductsList, fetchProductsListResponse] =
    useGetProductsListMutation();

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

  const schemeTypeOptions = [
    { value: 'discount', label: 'Discount' },
    { value: 'free product', label: 'Free Product' },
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
