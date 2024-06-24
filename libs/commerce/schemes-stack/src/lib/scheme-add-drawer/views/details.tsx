import React, { useContext, useMemo, useState } from 'react';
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
import { SchemeDetails } from '../model';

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

  const [viewBlock, setViewBlock] = useState<'name' | 'code' | 'type'>('name');

  const [fetchProductsList, fetchProductsListResponse] =
    useGetProductsListMutation();
  const [fetchCfas, fetchCfasResponse] = useLazyGetAllLocationsQuery();

  const showCode = useMemo(() => {
    return viewBlock === 'code' || viewBlock === 'type';
  }, [viewBlock]);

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
      <div className="scheme-add-input-wrapper fade-in-bottom">
        <span
          className="scheme-add-input-label"
          style={{ ...theme.fontConfig.semiBold }}
        >
          Enter the Scheme Name
        </span>
        <div>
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
          />
          {viewBlock === 'name' && (
            <button
              style={theme.fontConfig.semiBold}
              onClick={() => {
                setViewBlock('code');
              }}
              className="scheme-add-drawer-footer-btn"
            >
              Next
            </button>
          )}
        </div>
      </div>
      {showCode && (
        <div className="scheme-add-input-wrapper fade-in-bottom">
          <span
            className="scheme-add-input-label"
            style={{ ...theme.fontConfig.semiBold }}
          >
            Enter the Scheme Code
          </span>
          <div>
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
            />
            {viewBlock === 'code' && (
              <button
                style={theme.fontConfig.semiBold}
                onClick={() => {
                  setViewBlock('type');
                }}
                className="scheme-add-drawer-footer-btn"
              >
                Next
              </button>
            )}
          </div>
        </div>
      )}
      {viewBlock === 'type' && (
        <div className="scheme-add-input-wrapper fade-in-bottom">
          <span
            className="scheme-add-input-label"
            style={{ ...theme.fontConfig.semiBold }}
          >
            What type of scheme you want to create?
          </span>
          <div>
            {viewBlock === 'type' && (
              <button
                style={theme.fontConfig.semiBold}
                onClick={() => {
                  setViewBlock('type');
                }}
                className="scheme-add-drawer-footer-btn"
              >
                Next
              </button>
            )}
          </div>
        </div>
      )}
      {/*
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
      </div> */}
    </div>
  );
};
