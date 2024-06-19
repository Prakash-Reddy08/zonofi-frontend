import React, { useContext, useMemo, useState } from 'react';
import {
  Autocomplete,
  Drawer,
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
  isOpenDrawerProps,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { LoadingSpinner, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './scheme-add-drawer.scss';
import { getFormattedAmount } from '@zonofi/common';

interface SchemeAddDrawerProps {
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: any) => any;
}

export const SchemeAddDrawer: React.FC<SchemeAddDrawerProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const { theme } = useContext(ThemeContext);
  const [isHovered, setIsHovered] = useState(false);
  const [schemeDetails, setSchemeDetails] = useState({
    name: '',
    code: '',
    type: '',
    product: [],
  });
  const [fetchProductsList, fetchProductsListResponse] =
    useGetProductsListMutation();

  const schemeTypeOptions = [
    { value: 'discount', label: 'Discount' },
    { value: 'free product', label: 'Free Product' },
  ];

  const onCloseDrawer = () => {
    setIsOpenDrawer(false);
  };

  const onChange = (val: string, key: string) => {
    setSchemeDetails({
      ...schemeDetails,
      [key]: val,
    });
  };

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

  // const productsListOptions = useMemo(() => {
  //   return fetchProductsListResponse?.data?.products?.map((item) => {
  //     return {
  //       value: item?.productVariants?.[0]?.productVariantId,
  //       label: item?.productVariants?.[0]?.name,
  //     };
  //   });
  // }, [fetchProductsListResponse]);

  const renderProgress = () => {
    return (
      <div
        className="scheme-progress"
        style={{
          fontSize: 16,
          ...theme.fontConfig.semiBold,
        }}
      >
        <div
          className={`scheme-progress-step-circle scheme-progress-active-circle`}
        >
          1
        </div>
        <span
          className={`scheme-progress-step-text scheme-progress-active-text`}
        >
          Details
        </span>
        <div className="scheme-progress-step-divider" />
        <div className={`scheme-progress-step-circle `}>2</div>
        <span className={`scheme-progress-step-text `}>Slabs</span>
      </div>
    );
  };

  console.log('schemeDetails: ', schemeDetails);

  return (
    <div>
      <Drawer
        open={isOpenDrawer?.open}
        onClose={onCloseDrawer}
        anchor="right"
        PaperProps={{
          sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
        }}
      >
        <div
          className="scheme-add-drawer-header"
          style={{
            backgroundColor: theme.drawer.header,
          }}
        >
          <span
            style={{
              fontSize: 20,
              ...theme.fontConfig.semiBold,
            }}
          >
            Add Scheme
          </span>
          {renderProgress()}
          {isHovered ? (
            <img
              src={SHARED_SVGS.HoverActive}
              onMouseLeave={() => setIsHovered(false)}
              onClick={() => onCloseDrawer()}
              style={{ cursor: 'pointer' }}
              alt=""
            />
          ) : (
            <img
              src={SHARED_SVGS.Default}
              onMouseEnter={() => setIsHovered(true)}
              onClick={() => onCloseDrawer()}
              style={{ cursor: 'pointer' }}
              alt=""
            />
          )}
        </div>
        <div className="scheme-add-drawer-body">
          <div className="scheme-drawer-section">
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
                multiple
                id={'product'}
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
                  // onChange(newVal?.[0], 'product')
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
                // loadingText={<LoadingSpinner size={'small'} />}
                renderOption={(props, option: Product) => {
                  return (
                    <li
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
                      onClick={() =>
                        onChange(
                          option?.productVariants?.[0]?.productVariantId?.toString(),
                          'product'
                        )
                      }
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <div
                          style={{ display: 'flex', flexDirection: 'column' }}
                        >
                          <span
                            className="comms-font-size-regular"
                            style={{ ...theme.fontConfig.semiBold }}
                          >
                            {option?.productVariants?.[0]?.name}
                          </span>
                          <div
                            style={{
                              display: 'flex',
                              ...theme.fontConfig.regular,
                            }}
                            className="comms-font-size-small"
                          >
                            <span
                              style={{ marginRight: 5 }}
                            >{`SKU: ${option?.productVariants?.[0]?.sku}`}</span>
                            <span>{`PTS: ${getFormattedAmount(
                              Number(option?.productVariants?.[0]?.price)
                            )}`}</span>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                }}
              />
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
};
