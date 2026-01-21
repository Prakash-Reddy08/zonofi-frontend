import React, { useState, useEffect } from 'react';
import { ChevronLeft, Check } from 'lucide-react';
import {
  SelectChangeEvent,
  Tab,
  Tabs,
  Switch,
  FormControlLabel,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  useAppSelector,
  getPrincipalWorkspaceDetails,
  useLazyGetAllLocationsQuery,
  Location,
  useLazyGetAllStatesQuery,
} from '@zonofi/seller-rtk-store';
import './OtherDetails.scss';
import {
  AttributeOptionValue,
  CompleteCustomerFormData,
  CustomerAttribute,
  selectedDivisionList,
} from '../../types';
import { SHARED_SVGS, Tooltip } from '@zonofi/shared';
import { ZoInputText } from '@zonofi/zo-components';
import { ZoSelect, ZoButton } from '@zonofi/zo-components';
import CfaDivision from './CfaDivision';
import { PriceListDropdown } from '@zonofi/shared';
import { CustomFieldsTab } from './custom-fields-tab';
import { CustomerDetailsTooltip } from '../../../cutomer-details-tooltip/customer-details-tooltip';
import { CustomerContact } from '@zonofi/seller-design-system';

// Create a custom dropdown icon component
const CustomDropdownIcon = () => (
  // <ChevronDown size={24} style={{ color: '#000000', marginRight: '6px' }} />
  <img
    src={SHARED_SVGS.SelectArrowDown}
    width={16}
    height={16}
    style={{ marginRight: '8px', position: 'absolute', right: 0 }}
    alt=""
  />
);

const IOSSwitch = styled(Switch)(({ theme }) => ({
  width: 42,
  height: 26,
  padding: 0,
  display: 'flex',
  '&:active': {
    '& .MuiSwitch-thumb': {
      width: 22,
    },
    '& .MuiSwitch-switchBase.Mui-checked': {
      transform: 'translateX(20px)',
    },
  },
  '& .MuiSwitch-switchBase': {
    padding: 2,
    '&.Mui-checked': {
      transform: 'translateX(16px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: '#2ABB7F', // Checked color
      },
    },
  },
  '& .MuiSwitch-thumb': {
    boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
    width: 22,
    height: 22,
    borderRadius: 11,
    transition: theme.transitions.create(['width'], {
      duration: 200,
    }),
  },
  '& .MuiSwitch-track': {
    borderRadius: 13,
    opacity: 1,
    backgroundColor: theme.palette.mode === 'dark' ? '#39393D' : '#E9E9EA',
    boxSizing: 'border-box',
  },
}));

interface DivisionProps {
  code: string;
  name: string;
}
type SelectedDivisions = {
  [key: number]: DivisionProps[]; // Key is a number, value is an array of Division objects
};
interface OtherDetailsProps {
  formData: CompleteCustomerFormData;
  setFormData: (data: CompleteCustomerFormData) => void;
  onClose: () => void;
  isEdit: boolean;
  listDivisionAPIResponse: any;
  onBack: () => void;
  onContinue: () => void;
  isLoading: boolean;
  selectedDivisions: SelectedDivisions;
  setSelectedDivisions: (value: any) => void;
  isSwitchOn: boolean;
  setIsSwitchOn: (value: boolean) => void;
  customFields: CustomerAttribute[];
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[] | string[]
  ) => void;
  openCustomFieldsDrawer: () => void;
  submitForm: () => void;
}

interface DivisionOption {
  name: string;
  code: string;
  data: Array<{
    name: string;
    code: string;
  }>;
}

interface Option {
  id: string;
  cfaCode: string;
}

export const OtherDetails: React.FC<OtherDetailsProps> = ({
  formData,
  setFormData,
  onClose,
  isEdit,
  listDivisionAPIResponse,
  onBack,
  onContinue,
  isLoading,
  selectedDivisions,
  setSelectedDivisions,
  isSwitchOn,
  setIsSwitchOn,
  customFields,
  updateCustomFieldValue,
  openCustomFieldsDrawer,
  submitForm,
}) => {
  // RTK Queries

  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();

  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();
  const [stateOptions, setStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);
  const [isSwitchEnabled, setIsSwitchEnabled] = useState<boolean>(true);
  const [assignCfaScreenList, setAssignCfaScreenList] =
    useState<SelectedDivisions>({});

  const [shippingStateOptions, setShippingStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);

  const handleSwitchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsSwitchOn(event.target.checked);
    console.log('Switch toggled:', event.target.checked);
  };

  useEffect(() => {
    getStatesAPI();
  }, []);
  useEffect(() => {
    if (getStatesAPIResponse?.isSuccess) {
      const list: {
        value: string;
        label: string;
      }[] = [];
      getStatesAPIResponse?.data?.forEach((state) => {
        if (state?.name && state?.stateCode) {
          list.push({
            label: state?.name,
            value: state?.stateCode,
          });
        }
      });
      setStateOptions(list);
      setShippingStateOptions(list);
    }
  }, [getStatesAPIResponse]);

  // State
  const [headDivisionOptions, setHeadDivisionOptions] = useState<
    DivisionOption[]
  >([]);
  const [cfaSearchTerm, setCfaSearchTerm] = useState('');
  const [cfaOptions, setCfaOptions] = useState<Option[]>([]);
  const [cfaDivisionData, setCfaDivisionData] = useState<Location[]>([]);

  const [isFocused, setIsFocused] = useState(false);

  // Tabs state for controlling active tab
  const [selectedTab, setSelectedTab] = useState(0);
  const [cfaInput, setCfaInput] = useState('');

  useEffect(() => {
    if (cfaSearchAPIResponse?.isSuccess) {
      const cfaRes: any = cfaSearchAPIResponse.data?.cfas;
      setCfaDivisionData(cfaRes);
    }
  }, [cfaSearchAPIResponse]);

  // Handle Tab Change
  const handleTabChange = (
    event: any,
    newValue: React.SetStateAction<number>
  ) => {
    setSelectedTab(newValue);
  };

  // Selectors
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  useEffect(() => {
    setIsSwitchEnabled(true);
  }, [selectedTab]);

  // Load data on component mount instead of dropdown open

  // Remove the onOpenHeadDivisionDropdown handler since we're loading data on mount

  const extractHeadDivisionData = (data: any) => {
    const result: { name: string; code: string; data: any }[] = [];

    data.forEach((item: any) => {
      const existing = result.find(
        (entry) => entry.code === item.headDivision?.code
      );

      if (existing) {
        existing.data.push({ name: item?.name, code: item?.code });
      } else {
        result.push({
          name: item.headDivision?.name,
          code: item.headDivision?.code,
          data: [{ name: item?.name, code: item?.code }],
        });
      }
    });

    return result;
  };

  // Effects
  useEffect(() => {
    if (listDivisionAPIResponse?.isSuccess) {
      const extractData = extractHeadDivisionData(
        listDivisionAPIResponse.data.divisions
      );
      setHeadDivisionOptions(extractData);
    }
  }, [listDivisionAPIResponse]);

  const handleInputChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Simplify division change handler
  const handleDivisionChange = (event: SelectChangeEvent<unknown>) => {
    const value = event.target.value as string;
    handleInputChange('division', value);
  };

  // Add CFA handlers
  const onOpenCFADropdown = () => {
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: cfaSearchTerm,
    });
  };

  const updateLocalCfaDivisionToSelectedDivision = () => {
    const filtered = Object.fromEntries(
      Object.entries(assignCfaScreenList).filter(
        ([, divisions]) => divisions.length > 0
      )
    );

    setSelectedDivisions((prev) => {
      return {
        ...prev,
        ...filtered,
      };
    });
    setAssignCfaScreenList([]);
    setIsSwitchEnabled(!isSwitchEnabled);
  };

  React.useEffect(() => {
    onOpenCFADropdown();
  }, []);

  useEffect(() => {
    if (formData.allCfa && !Array.isArray(formData?.allCfa)) {
      setSelectedDivisions(formData?.allCfa);
    }
  }, []);

  // Add debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (selectedPrincipal?.sellerId) {
        cfaSearchAPI({
          workspaceId: selectedPrincipal.sellerId,
          searchKey: cfaSearchTerm,
        });
      }
    }, 300); // 300ms delay

    return () => clearTimeout(timer);
  }, [cfaSearchTerm, selectedPrincipal?.sellerId]);

  return (
    <div className="other-details-container tour-customer-edit-drawer tour-customer-add-drawer">
      <div
        className="customer-form-header fixed"
        style={{
          paddingBottom: isSwitchEnabled ? '0px' : '16px',
        }}
      >
        <div className="header-left">
          <button
            className="back-button"
            onClick={() => {
              if (isSwitchEnabled) {
                onBack();
              } else {
                setIsSwitchEnabled(true);
              }
            }}
          >
            <ChevronLeft size={24} />
          </button>
          <div className="header-content">
            <h2>
              {isSwitchEnabled
                ? 'Other details (Optional)'
                : "Assign CFA's/Divisions"}
            </h2>
            <div className="breadcrumb">
              <button
                className="back-button-addNewProduct"
                onClick={() => {
                  if (isSwitchEnabled) {
                    onBack();
                  } else {
                    setIsSwitchEnabled(true);
                  }
                }}
              >
                {isSwitchEnabled
                  ? isEdit
                    ? 'Edit customer'
                    : 'Add new customer'
                  : 'Other Details'}
              </button>
              {!isSwitchEnabled && ' / Add new customer '}/ Customer list
            </div>
          </div>
        </div>
        <Tooltip title="Close" arrow>
          <button className="close-button" onClick={onClose}>
            <img src={SHARED_SVGS.CloseIconNew} />
          </button>
        </Tooltip>
      </div>
      {isSwitchEnabled && (
        <Tabs
          value={selectedTab}
          onChange={handleTabChange}
          aria-label="Form Tabs"
          sx={{
            px: 2,
            borderBottom: '1px solid #d9d9d9',
            '& .MuiTab-root': {
              flex: 1,
              maxWidth: 'inherit',
              minWidth: 'inherit',
              fontFamily: "'Segoe-UI-VF', sans-serif",
              fontSize: 14,
              color: '#454545',
              fontWeight: 400,
              textTransform: 'none',
            },
            '& .Mui-selected': {
              color: '#32a7e8 !important',
              fontFamily: "'Segoe-UI-VF-semiBold', sans-serif",
              fontWeight: 600,
            },
            '& .MuiTabs-indicator': {
              height: 3,
              backgroundColor: '#32a7e8',
            },
          }}
        >
          <Tab label="Details" />
          <Tab label="CFA's/Divisions" />
          <Tab label="Contacts" />
          <Tab label="Custom Fields" />
        </Tabs>
      )}
      {selectedTab === 0 && (
        <div className="form-content scrollable">
          <section className="price-list">
            <div className="title-with-tooltip">
              <h3>Price List</h3>
              <CustomerDetailsTooltip tooltipKey="priceList" />
            </div>
            <p className="section-description">
              Add specific price list to this customer
            </p>
            <PriceListDropdown
              screen="CUSTOMERS"
              onChange={(e) => {
                setFormData({
                  ...formData,
                  priceList: {
                    code: e?.id,
                    name: e?.title,
                    criteria: e?.subtitle,
                  },
                });
              }}
              value={{
                id: formData?.priceList?.code || '',
                title: formData?.priceList?.name || '',
              }}
              priceListDisable={formData?.priceListDisable ?? false}
            />
          </section>
          <section className="address">
            <h3>Address</h3>
            <p className="section-description">
              Enter the customer's location details.
            </p>

            <div
              className="form-field"
              style={{
                marginBottom: 16,
              }}
            >
              <ZoInputText
                title="Address"
                required={false}
                placeholder="Address"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  name: 'address1',
                  value: formData.address1,
                  onChange: (e: { target: { value: string } }) =>
                    handleInputChange('address1', e.target.value),
                }}
                name={''}
              />
            </div>
            <div className="form-row">
              <div className="form-field">
                <ZoInputText
                  title="Pin Code"
                  required={false}
                  placeholder="Pin Code"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'pin',
                    value: formData.pin,
                    onChange: (e: { target: { value: string } }) =>
                      handleInputChange('pin', e.target.value),
                  }}
                  name={''}
                />
              </div>
              <div className="form-field">
                <ZoInputText
                  title="City"
                  required={false}
                  placeholder="City"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'city',
                    value: formData.city,
                    onChange: (e: { target: { value: string } }) =>
                      handleInputChange('city', e.target.value),
                  }}
                  name={''}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <ZoSelect
                  title="State"
                  value={formData?.state || ''}
                  options={stateOptions.map((state) => ({
                    value: state.label,
                    label: state.label,
                  }))}
                  placeholder="Select"
                  onSelectValue={(selctedValue) => {
                    const each = stateOptions.filter(
                      (each) => each?.label === selctedValue
                    );
                    handleInputChange('stateCode', each[0]?.value);
                  }}
                  required={false} // Set `true` if the field is required
                  // endAdornment={<CustomDropdownIcon />}
                  customMenuStyles={{ maxHeight: '280px' }}
                />
              </div>
              <div className="form-field">
                <ZoSelect
                  title="Country"
                  value="IN" // Default value set to India
                  options={[{ value: 'IN', label: 'India' }]}
                  placeholder="Select"
                  onSelectValue={(value) => handleInputChange('country', value)}
                  required={false} // Set `true` if the field is required
                  disabled={true}
                  endAdornment={<></>}
                />
              </div>
            </div>
            <div style={{ padding: '16px', paddingTop: 0, paddingBottom: 0 }}>
              <FormControlLabel
                control={
                  <IOSSwitch
                    checked={isSwitchOn}
                    onChange={handleSwitchChange}
                  />
                }
                label="Shipping address is same as physical address"
              />
            </div>
            {!isSwitchOn && (
              <div className="shipping_address_sec">
                <h3 style={{ marginTop: 16, marginBottom: 16 }}>
                  Shipping Address
                </h3>
                <div
                  className="form-field"
                  style={{
                    marginBottom: 20,
                  }}
                >
                  <ZoInputText
                    title="Address"
                    required={false}
                    placeholder="Address"
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    inputFieldProps={{
                      name: 'shippingAddress1',
                      value: formData.shippingAddress1,
                      onChange: (e: { target: { value: string } }) =>
                        handleInputChange('shippingAddress1', e.target.value),
                    }}
                    name={''}
                  />
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <ZoInputText
                      title="Pin Code"
                      required={false}
                      placeholder="Pin Code"
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      inputFieldProps={{
                        name: 'shippingPin',
                        value: formData.shippingPin,
                        onChange: (e: { target: { value: string } }) =>
                          handleInputChange('shippingPin', e.target.value),
                      }}
                      name={''}
                    />
                  </div>
                  <div className="form-field">
                    <ZoInputText
                      title="City"
                      required={false}
                      placeholder="City"
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      inputFieldProps={{
                        name: 'shippingCity',
                        value: formData.shippingCity,
                        onChange: (e: { target: { value: string } }) =>
                          handleInputChange('shippingCity', e.target.value),
                      }}
                      name={''}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <ZoSelect
                      title="State"
                      value={formData.shippingState || ''}
                      options={stateOptions.map((state) => ({
                        value: state.label,
                        label: state.label,
                      }))}
                      placeholder="Select"
                      onSelectValue={(selctedValue) => {
                        const each = stateOptions.filter(
                          (each) => each?.label === selctedValue
                        );
                        handleInputChange('shppingCode', each[0]?.value);
                      }}
                      required={false} // Set `true` if the field is required
                      endAdornment={<CustomDropdownIcon />} // Optional: if you want a custom dropdown icon
                    />
                  </div>
                  <div className="form-field">
                    <ZoSelect
                      title="Country"
                      value="IN" // Default value set to India
                      options={[{ value: 'IN', label: 'India' }]}
                      placeholder="Select"
                      onSelectValue={(value) =>
                        handleInputChange('country', value)
                      }
                      required={false} // Set `true` if the field is required
                      disabled={true}
                      endAdornment={<></>}
                    />
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className="credit-settings">
            <h3>Credit Settings</h3>
            <p className="section-description">
              Define the credit limit and payment timeline.
            </p>

            <div className="form-row" style={{ marginBottom: 0 }}>
              <div className="form-field">
                <ZoInputText
                  title="Credit Limit"
                  value={formData.creditLimit || ''}
                  placeholder="Credit Limit"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    type: 'number',
                    onChange: (event) =>
                      handleInputChange('creditLimit', event.target.value),
                  }}
                  required={false}
                  name={''}
                />
              </div>

              <div className="form-field">
                <ZoInputText
                  title="Credit Days"
                  required={false}
                  placeholder="Credit Days"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'creditLimitPeriod',
                    value: formData.creditLimitPeriod,
                    onChange: (e: { target: { value: string } }) =>
                      handleInputChange('creditLimitPeriod', e.target.value),
                  }}
                  name={''}
                  extraTitle={
                    <CustomerDetailsTooltip tooltipKey="creditDays" />
                  }
                />
              </div>
            </div>
          </section>
          <section className="credit-settings">
            <h3 style={{ paddingBottom: '16px', marginBottom: 0 }}>
              Language Setting
            </h3>
            <div
              style={{
                flexDirection: 'column',
                width: '50%',
                maxWidth: 400,
                marginBottom: 0,
              }}
            >
              <ZoSelect
                title="Language"
                value={formData?.language}
                onSelectValue={(selected) => {
                  handleInputChange('language', selected);
                }}
                placeholder="Select Language"
                options={['English', 'Hindi']?.map((i) => {
                  return {
                    value: i,
                    label: i,
                  };
                })} // Assuming stateOptions is an array of options
                singleSelect={true} // Enabling single select mode
                showAvatar={false}
              />
            </div>
          </section>

          <section className="license-details" style={{ marginTop: 16 }}>
            <h3>License Details</h3>
            <p className="section-description">
              Fill in the required license information.
            </p>

            <div className="form-row" style={{ marginBottom: 0 }}>
              <div className="form-field">
                <ZoInputText
                  title="GST Number"
                  required={false}
                  placeholder="GST Number"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'gst',
                    value: formData.gst,
                    // onChange: (e: { target: { value: string } }) =>
                    //   handleInputChange('gst', e.target.value),
                    onChange: (e: { target: { value: string } }) => {
                      const rawValue = e.target.value.toUpperCase();
                      const filteredValue = rawValue.replace(/[^A-Z0-9]/gi, '');
                      handleInputChange('gst', filteredValue);
                    },
                    maxLength: 15,
                    style: {
                      textTransform: 'uppercase',
                    },
                  }}
                  endAdornment={
                    <span style={{ fontSize: '12px', color: '#8C8C8C' }}>
                      {formData.gst?.length || 0}/15
                    </span>
                  }
                  name={''}
                />
              </div>

              <div className="form-field">
                <ZoInputText
                  title="CST Number"
                  required={false}
                  placeholder="CST Number"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  inputFieldProps={{
                    name: 'cst',
                    value: formData.cst,
                    onChange: (e: { target: { value: string } }) =>
                      handleInputChange('cst', e.target.value),
                  }}
                  name={''}
                />
              </div>
            </div>
          </section>
        </div>
      )}
      {selectedTab === 1 && (
        <div className="cfa_division">
          <section style={{ background: 'none' }}>
            {Object.values(selectedDivisions)?.length > 0 ||
            !isSwitchEnabled ? (
              <CfaDivision
                formData={formData}
                setFormData={setFormData}
                setSelectedDivisions={setSelectedDivisions}
                selectedDivisions={selectedDivisions}
                isSwitchEnabled={isSwitchEnabled}
                setIsSwitchEnabled={setIsSwitchEnabled}
                isEdit={isEdit}
                assignCfaScreenList={assignCfaScreenList}
                setAssignCfaScreenList={setAssignCfaScreenList}
              />
            ) : (
              <div className="cfa-division-empty-screen">
                <img
                  src={SHARED_SVGS?.HomeLocation}
                  alt=""
                  width={80}
                  height={80}
                />
                <span className="cfa-division-empty-screen-title primary-font-semibold">
                  Assign CFAs to Customer
                </span>
                <span className="cfa-division-empty-screen-description primary-font-regular">
                  By adding CFA and Divison, when ever the customer place an{' '}
                  <br />
                  order the CFA will receive an order to fullfill
                </span>
                <ZoButton
                  label="Assign CFAs"
                  onClick={() => {
                    setIsSwitchEnabled(false);
                  }}
                  startIcon={
                    <img
                      src={SHARED_SVGS?.AddCircle}
                      alt=""
                      width={20}
                      height={20}
                    />
                  }
                  style={{
                    backgroundColor: 'transparent',
                    borderRadius: 4,
                    border: '1px solid #32A7E8',
                    color: '#32A7E8',
                  }}
                />
              </div>
            )}
          </section>
        </div>
      )}
      {selectedTab === 2 && <CustomerContact />}
      {selectedTab === 3 && (
        <CustomFieldsTab
          customFields={customFields}
          updateCustomFieldValue={updateCustomFieldValue}
          openCustomFieldsDrawer={openCustomFieldsDrawer}
        />
      )}

      <div style={{ height: '70px' }} />
      {/* Add form actions footer */}
      <div
        className="form-actions"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '1rem',
          paddingLeft: '24px',
          paddingRight: '24px',
          borderTop: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: isSwitchEnabled ? 'space-around' : 'center',
          zIndex: 100,
          margin: 0,
          width: '100%',
          boxSizing: 'border-box',
          backgroundColor: '#132c45',
          alignItems: 'center',
        }}
      >
        <div style={{ width: '48%' }}>
          {isSwitchEnabled && (
            <ZoButton
              className="font-semiBold"
              style={{ width: '100%' }}
              label="Cancel"
              variant="secondaryDanger"
              size="medium"
              shape="squared"
              startIcon={<SHARED_SVGS.CloseRedIcon width={16} height={16} />}
              // endIcon={<ArrowForwardIcon />}
              onClick={onClose}
            />
          )}
        </div>
        <ZoButton
          className="font-semiBold"
          style={{ width: !isSwitchEnabled ? '90%' : '48%' }}
          // label="Add Customer"
          label={
            !isSwitchEnabled
              ? 'Assign CFAs'
              : isLoading
                ? 'Adding...'
                : isEdit
                  ? 'Update Customer'
                  : 'Add Customer'
          }
          variant="primary"
          size="medium"
          shape="squared"
          startIcon={<Check size={20} />}
          isLoading={isLoading}
          // disabled={isLoading || isLoadingCustomer}
          onClick={() => {
            if (isSwitchEnabled) {
              submitForm();
            } else {
              updateLocalCfaDivisionToSelectedDivision();
            }
          }}
        />
      </div>
    </div>
  );
};
