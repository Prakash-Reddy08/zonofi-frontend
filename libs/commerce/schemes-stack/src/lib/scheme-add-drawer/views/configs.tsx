import React, { useContext, useState } from 'react';
import { SchemeDetails, Slab } from '../model';
import {
  Location,
  Product,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { CustomSvg, ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  Autocomplete,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
} from '@mui/material';

interface SchemeAddDrawerConfigsProps {
  schemeDetails: SchemeDetails;
  onChange: (
    val: string | Product | Location[] | Slab[] | null,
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

  const [cfaSelection, showCfaSelection] = useState(false);
  const [customerSelection, showCustomerSelection] = useState(false);

  const [fetchCfas, fetchCfasResponse] = useLazyGetAllLocationsQuery();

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
            Apply scheme to all CFAs or only to specific CFAs?
          </span>
          <div className="scheme-add-inputs" style={{ marginLeft: 5 }}>
            <RadioGroup
              row
              name="scheme-cfa-radio"
              value={cfaSelection ? 'specific' : 'All'}
              onChange={(e) => {
                if (e?.target?.value === 'specific') {
                  showCfaSelection(true);
                } else {
                  showCfaSelection(false);
                }
              }}
            >
              <FormControlLabel
                value="All"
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
          )}
        </div>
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
              value={customerSelection ? 'specific' : 'All'}
              onChange={(e) => {
                if (e?.target?.value === 'specific') {
                  showCustomerSelection(true);
                } else {
                  showCustomerSelection(false);
                }
              }}
            >
              <FormControlLabel
                value="All"
                control={<Radio style={{ zIndex: -1 }} />}
                label="Apply to All Customers"
              />
              <FormControlLabel
                value="disabled"
                disabled
                control={<Radio style={{ zIndex: -1 }} />}
                label="Apply to specific Customer"
              />
            </RadioGroup>
          </div>
          {customerSelection && (
            <Autocomplete options={[]} renderInput={() => null} />
          )}
        </div>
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
        <div className="scheme-add-input-wrapper ">
          <span
            className="scheme-add-input-label"
            style={{ ...theme.fontConfig.semiBold }}
          >
            Apply scheme to all Pin codes or only to specific Pin codes?
          </span>
          <div className="scheme-add-inputs" style={{ marginLeft: 5 }}>
            <RadioGroup row name="scheme-pin-radio" value={'All'}>
              <FormControlLabel
                value="All"
                control={<Radio style={{ zIndex: -1 }} />}
                label="Apply to All Pin Codes"
              />
              <FormControlLabel
                value="disabled"
                disabled
                control={<Radio style={{ zIndex: -1 }} />}
                label="Apply to specific Pin Code"
              />
            </RadioGroup>
          </div>
        </div>
      </div>
    </div>
  );
};
