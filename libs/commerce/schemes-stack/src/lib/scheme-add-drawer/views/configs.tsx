import React, { useContext, useEffect, useMemo, useState } from 'react';
import { SchemeDetails, Slab } from '../model';
import {
  ColumnConfig,
  CustomerData,
  Location,
  Product,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  Autocomplete,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
} from '@mui/material';
import Icon from 'react-native-easy-icon';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  cfaColumnConfig,
  customerColumnConfig,
  getCfaData,
  getCustomerData,
} from './configs-tables';

interface SchemeAddDrawerConfigsProps {
  schemeDetails: SchemeDetails;
  onChange: (
    val: string | Product | Location[] | Slab[] | CustomerData[] | null,
    key: string
  ) => any;
  onBack: () => any;
}
export const SchemeAddDrawerConfigs: React.FC<SchemeAddDrawerConfigsProps> = ({
  schemeDetails,
  onBack,
  onChange,
}) => {
  const { theme } = useContext(ThemeContext);

  const workspaceId = useAppSelector(getWorkspaceId);

  const [selectedConfig, setSelectedConfig] = useState<string>();

  const [cfaSelection, showCfaSelection] = useState(false);
  const [customerSelection, showCustomerSelection] = useState(false);
  const [regionSelection, showRegionSelection] = useState(false);

  const [searchVal, setSearchVal] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);

  const [fetchCfas, fetchCfasResponse] = useLazyGetAllLocationsQuery();
  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();

  const columnConfig: Record<any, ColumnConfig> = useMemo(() => {
    if (selectedConfig === 'cfa') return cfaColumnConfig;
    if (selectedConfig === 'customer') return customerColumnConfig;
    return {};
  }, [selectedConfig]);

  const columns = useReactTableCell(columnConfig);

  const onOpenCustomerDropdown = () => {
    setIsInputFocused(true);
    onSearchCustomers('');
  };

  const onSearchCustomers = (val: string) => {
    setSearchVal(val);
    fetchCustomers({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
      searchKey: val,
    });
  };

  const onOpenCfasDropdown = () => {
    setIsInputFocused(true);
    onSearchCfas('');
  };

  const onSearchCfas = (val: string) => {
    setSearchVal(val);
    fetchCfas({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 10,
      searchKey: val,
    });
  };

  const hideDropdown = useMemo(() => {
    if (isInputFocused) return false;
    return searchVal?.length === 0;
  }, [searchVal, isInputFocused]);

  useEffect(() => {
    onChange([], 'customers');
    onChange([], 'cfas');
    onChange([], 'stateCodes');
  }, [selectedConfig]);

  useEffect(() => {
    if (schemeDetails?.id) {
      if (schemeDetails?.cfas?.length !== 0) {
        setSelectedConfig('cfa');
        showCfaSelection(true);
      }
      if (schemeDetails?.customers?.length !== 0) {
        setSelectedConfig('customer');
        showCustomerSelection(true);
      }
      if (schemeDetails?.stateCodes?.length !== 0) {
        setSelectedConfig('region');
        showRegionSelection(true);
      }
    }
  }, [schemeDetails]);

  console.log('selectedConfig: ', selectedConfig);

  return (
    <div className="scheme-add-drawer-details">
      <div
        className="scheme-drawer-section-back-section"
        style={{ ...theme.fontConfig.semiBold, cursor: 'pointer' }}
        onClick={onBack}
      >
        <CustomSvg
          svg={SVGS.DownArrowComponent}
          colors={{
            fill: '#000',
            stroke: '#000',
          }}
          height={16}
          width={16}
          className="scheme-drawer-back-img"
        />
        Back
      </div>
      <div className="scheme-drawer-section">
        <div className="scheme-add-input-wrapper ">
          <span
            className="scheme-add-input-label"
            style={{ ...theme.fontConfig.semiBold }}
          >
            Apply scheme to:
          </span>
          <div className="scheme-add-inputs" style={{ marginLeft: 5 }}>
            <RadioGroup
              row
              name="scheme-config-radio"
              value={selectedConfig}
              defaultValue={selectedConfig}
              onChange={(e) => setSelectedConfig(e?.target?.value)}
            >
              <FormControlLabel
                value="customer"
                control={
                  <Radio
                    style={{ zIndex: -1 }}
                    checked={selectedConfig === 'customer'}
                  />
                }
                label="Customers"
              />
              <FormControlLabel
                value="cfa"
                control={
                  <Radio
                    style={{ zIndex: -1 }}
                    checked={selectedConfig === 'cfa'}
                  />
                }
                label="CFAs"
              />
              <FormControlLabel
                value="region"
                control={
                  <Radio
                    style={{ zIndex: -1 }}
                    checked={selectedConfig === 'region'}
                  />
                }
                label="Regions"
              />
            </RadioGroup>
          </div>
        </div>
        <div className="scheme-divider" />
        {selectedConfig === 'cfa' && (
          <div className="scheme-add-input-wrapper ">
            <span
              className="scheme-add-input-label"
              style={{ ...theme.fontConfig.semiBold }}
            >
              Apply scheme to all CFAs or only to specific CFAs?
            </span>
            <div className="scheme-add-inputs" style={{ marginLeft: 5 }}>
              <RadioGroup
                row
                name="scheme-cfa-radio"
                value={cfaSelection ? 'specific' : 'all'}
                onChange={(e) => {
                  if (e?.target?.value === 'specific') {
                    showCfaSelection(true);
                  } else {
                    showCfaSelection(false);
                  }
                }}
              >
                <FormControlLabel
                  value="all"
                  control={<Radio style={{ zIndex: -1 }} />}
                  label="Apply to All CFAs"
                />
                <FormControlLabel
                  value="specific"
                  // disabled
                  control={<Radio style={{ zIndex: -1 }} />}
                  label="Apply to specific CFA"
                />
              </RadioGroup>
            </div>
            {cfaSelection && (
              <>
                <div className="scheme-divider" />
                <div className="scheme-add-input-wrapper fade-in-bottom">
                  <span
                    className="scheme-add-input-label"
                    style={{ ...theme.fontConfig.semiBold }}
                  >
                    Find and select the CFAs
                  </span>
                  <div className="scheme-drawer-search">
                    <img src={SVGS.Search} />
                    <input
                      type="text"
                      value={searchVal}
                      placeholder="Search with CFA name or mobile number"
                      onChange={(e) => onSearchCfas(e?.target?.value)}
                      onFocus={onOpenCfasDropdown}
                    />
                    {!hideDropdown && (
                      <img
                        src={SHARED_SVGS.CrossIcon}
                        onClick={() => {
                          setSearchVal('');
                          setIsInputFocused(false);
                        }}
                      />
                    )}
                    <div
                      className={`scheme-drawer-search-dropdown ${
                        hideDropdown && ' hide-dropdown'
                      }`}
                      style={theme.fontConfig.regular}
                    >
                      {fetchCfasResponse?.isLoading ? (
                        <div className="scheme-drawer-search-dropdown-loading">
                          <span>Loading...</span>
                        </div>
                      ) : fetchCfasResponse?.data?.cfas?.length === 0 ? (
                        <div className="scheme-drawer-search-dropdown-empty">
                          <span>No result found</span>
                        </div>
                      ) : (
                        fetchCfasResponse?.data?.cfas?.map((option) => {
                          return (
                            <div
                              className="scheme-drawer-search-card"
                              onClick={() => {
                                onChange(
                                  [...schemeDetails?.cfas, option],
                                  'cfas'
                                );
                                setSearchVal('');
                                setIsInputFocused(false);
                              }}
                            >
                              <div>
                                <div className="scheme-drawer-search-card-heading">
                                  <span className="scheme-drawer-search-card-sku">
                                    Code: {option?.fulfillmentLocationCode}
                                  </span>
                                  <span className="scheme-drawer-search-card-status"></span>
                                </div>
                                <span className="scheme-drawer-search-card-name">
                                  {option?.supplierName}
                                </span>
                              </div>
                              <span
                                className="scheme-drawer-search-card-select"
                                style={{
                                  ...theme.fontConfig.semiBold,
                                }}
                              >
                                Select
                                <Icon
                                  type="font-awesome5"
                                  name="arrow-circle-right"
                                  size={12}
                                  style={{
                                    marginLeft: 6,
                                  }}
                                  color={'#32A7E8'}
                                />
                              </span>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
        {selectedConfig === 'customer' && (
          <div className="scheme-add-input-wrapper ">
            <span
              className="scheme-add-input-label"
              style={{ ...theme.fontConfig.semiBold }}
            >
              Apply scheme to all Customer or only to specific Customers?
            </span>
            <div className="scheme-add-inputs" style={{ marginLeft: 5 }}>
              <RadioGroup
                row
                name="scheme-customer-radio"
                value={customerSelection ? 'specific' : 'all'}
                onChange={(e) => {
                  if (e?.target?.value === 'specific') {
                    showCustomerSelection(true);
                  } else {
                    showCustomerSelection(false);
                  }
                }}
              >
                <FormControlLabel
                  value="all"
                  control={<Radio style={{ zIndex: -1 }} />}
                  label="Apply to All Customers"
                />
                <FormControlLabel
                  value="specific"
                  control={<Radio style={{ zIndex: -1 }} />}
                  label="Apply to specific Customer"
                />
              </RadioGroup>
            </div>
            {customerSelection && (
              <Autocomplete
                id={'customers'}
                disablePortal
                multiple
                options={
                  fetchCustomersResponse?.isFetching
                    ? []
                    : fetchCustomersResponse?.data?.customers || []
                }
                value={schemeDetails?.customers}
                aria-required
                clearOnEscape={false}
                clearIcon={null}
                onOpen={() => onOpenCustomerDropdown()}
                onChange={(e, newVal, reason, details) => {
                  onChange(newVal, 'customers');
                }}
                style={{
                  flex: 1,
                  marginLeft: 5,
                  marginRight: 5,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
                getOptionLabel={(option: CustomerData) => option?.name || ''}
                getOptionDisabled={(options) =>
                  schemeDetails?.cfas?.length > 2 ? true : false
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Customers"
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
                    onChange={(e) => onSearchCustomers(e?.target?.value)}
                    required={true}
                  />
                )}
                loading={fetchCustomersResponse?.isFetching}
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
                          {option?.name || '-'}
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
                          <span>{`Company: ${option?.companyName}`}</span>
                          <div className="scheme-drawer-dot" />
                          <span>{`City: ${option?.cityName}`}</span>
                          <div className="scheme-drawer-dot" />
                          <span>{`Mobile: ${
                            option?.mobile
                              ? `+91 ` +
                                option?.mobile?.slice(3, option?.mobile?.length)
                              : ''
                          }`}</span>
                        </div>
                      </div>
                    </li>
                  );
                }}
              />
            )}
          </div>
        )}
        {selectedConfig === 'region' && (
          <div className="scheme-add-input-wrapper ">
            <span
              className="scheme-add-input-label"
              style={{ ...theme.fontConfig.semiBold }}
            >
              Apply scheme to all Regions or only to specific Regions?
            </span>
            <div className="scheme-add-inputs" style={{ marginLeft: 5 }}>
              <RadioGroup row name="scheme-region-radio" value={'All'}>
                <FormControlLabel
                  value="All"
                  control={<Radio style={{ zIndex: -1 }} />}
                  label="Apply to All Regions"
                />
                <FormControlLabel
                  value="disabled"
                  disabled
                  control={<Radio style={{ zIndex: -1 }} />}
                  label="Apply to specific Region"
                />
              </RadioGroup>
            </div>
          </div>
        )}

        {schemeDetails?.cfas?.length !== 0 && (
          <div
            className="scheme-drawer-block"
            style={!hideDropdown ? { zIndex: -1 } : {}}
          >
            <AllInclusiveTable
              columns={columns}
              data={getCfaData(schemeDetails?.cfas, onChange)}
            />
          </div>
        )}

        {schemeDetails?.customers?.length !== 0 && (
          <div
            className="scheme-drawer-block"
            style={!hideDropdown ? { zIndex: -1 } : {}}
          >
            <AllInclusiveTable
              columns={columns}
              data={getCustomerData(schemeDetails?.customers, onChange)}
            />
          </div>
        )}
      </div>
    </div>
  );
};
