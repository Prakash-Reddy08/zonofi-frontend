import { createRef } from 'react';
import { BaseLayout } from '../../layout';
import {
  AddCustomerModalGroup,
  AddCustomerModalGroupRef,
  CommonButton,
  CountryListModal,
  FilterButton,
  NetworkStatus,
  SVGS,
  Switcher,
  TouchableOpacity,
  useAddCustomer,
} from '@zonofi/seller-hub';
import './add-customer-screen.scss';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { digitCounts } from '@zonofi/i18n';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { FilterRoute } from '@zonofi/zono-money-store';

const commonSx = {
  '& label:not(.MuiInputLabel-shrink)': {
    lineHeight: '16px',
  },

  '& label.MuiInputLabel-root': {
    fontSize: '14px',
    fontFamily: 'Segoe-UI-VF',
    color: '#8C8C8C',
    fontWeight: 500,
    zIndex: 0,
  },

  '& .MuiOutlinedInput-root': {
    height: '50px',
    alignItems: 'center',
    borderRadius: '8px',
    '& fieldset': {
      borderWidth: 1.25,
      borderColor: '#8C8C8C',
    },
    '&.Mui-focused fieldset': {
      borderWidth: 1.25,
      borderColor: '#8C8C8C',
    },
  },

  '& .MuiOutlinedInput-input': {
    height: '100%',
    fontSize: '16px',
    fontFamily: 'Segoe-UI-VF',
    color: '#000000',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',

    '&::placeholder': {
      color: '#BFBFBF',
      opacity: 1,
      fontSize: '16px',
    },
    '&.Mui-disabled': {
      opacity: 0.6,
    },
  },
};

export const AddCustomerScreen: React.FC = () => {
  const addCustomerModalGroupRef = createRef<AddCustomerModalGroupRef>();

  const {
    formData,
    handleChange,
    isSameAddress,
    setIsSameAddress,
    statesList,
    selectedCountry,
    showCountryListModal,
    setShowCountryListModal,
    onCountrySelect,
    onLocationSelect,
    onAddCustomerPress,
    isFormValid,
    customerSuccessDetails,
    loading,
    addressDetails,
    customerDetails,
    customerName,
  } = useAddCustomer(addCustomerModalGroupRef);

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Add New Customer',
          subtitle: `Create Customer • ${customerName}`,
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
            {
              icon: <SearchIcon color="#ffffff" />,
              onPress: () => {},
            },
            {
              icon: <FilterButton route={FilterRoute.Customer} />,
              onPress: () => {},
            },
          ],
        }}
        screenProps={{
          disableScroll: false,
          childrenClassName: 'container-bottom-padding',
        }}
      >
        <div className="add-customer-container">
          <div>
            <span className="add-customer-container__heading font-semibold">
              {'CUSTOMER DETAILS'}
            </span>

            <div className="add-customer-details-container">
              {customerDetails?.map((field, index) => (
                <TextField
                  key={`${field.key}-${index}`}
                  label={`${field.label}${field.required ? '*' : ''}`}
                  value={formData[field.key] ?? ''}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  fullWidth
                  margin="normal"
                  variant="outlined"
                  sx={commonSx}
                  placeholder={field.placeholder}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  inputProps={{
                    inputMode: field.keyboard ? 'numeric' : undefined,
                    maxLength:
                      field.key === 'mobileNumber'
                        ? digitCounts[selectedCountry.code] || 10
                        : undefined,
                  }}
                  InputProps={{
                    startAdornment:
                      field.key === 'mobileNumber' ? (
                        <TouchableOpacity
                          className="country-selector"
                          onPress={() => setShowCountryListModal(true)}
                        >
                          <span className="country-selector__text font-regular">
                            {`${selectedCountry?.dial_code} (${selectedCountry?.code})`}
                          </span>
                          <img
                            src={SVGS.ArrowDownBlack}
                            className="country-selector__image"
                          />
                          <span className="country-selector__divider" />
                        </TouchableOpacity>
                      ) : null,
                  }}
                />
              ))}
            </div>
          </div>

          <div>
            <span className="add-customer-container__heading font-semibold">
              {'ADDRESS DETAILS'}
            </span>

            <div className="add-customer-details-container">
              {addressDetails?.map((field, index) => {
                if (field.type === 'dropdown') {
                  return (
                    <TextField
                      key={`${field.key}-${index}`}
                      select
                      label={field.label}
                      value={formData[field.key] ?? ''}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      fullWidth
                      margin="normal"
                      variant="outlined"
                      sx={commonSx}
                      placeholder={field.placeholder}
                      InputLabelProps={{
                        shrink: true,
                      }}
                    >
                      {statesList.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  );
                } else {
                  return (
                    <TextField
                      key={`${field.key}-${index}`}
                      label={`${field.label}${field.required ? '*' : ''}`}
                      value={formData[field.key] ?? ''}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      fullWidth
                      margin="normal"
                      variant="outlined"
                      sx={commonSx}
                      placeholder={field.placeholder}
                      InputLabelProps={{
                        shrink: true,
                      }}
                      disabled={field?.isDisable}
                    />
                  );
                }
              })}

              <div className="add-customer-details-container__bottom-view">
                <Switcher
                  checked={isSameAddress}
                  onChange={() => setIsSameAddress((prev) => !prev)}
                  switcherStyles={{
                    switchSize: { width: 36, height: 20 },
                    thumbSize: { width: 14, height: 14 },
                    checkedTransform: 'translateX(16px)',
                  }}
                />
                <span
                  className="add-customer-details-container__bottom-text font-regular"
                  onClick={() => setIsSameAddress((prev) => !prev)}
                >
                  {'Shipping address same as physical address'}
                </span>
              </div>

              <TouchableOpacity
                className="add-customer-details-container__location-view"
                onPress={() =>
                  addCustomerModalGroupRef?.current?.openLocationModal()
                }
              >
                <img src={SVGS.CurrentLocation} />
                <span className="add-customer-details-container__location-text font-semibold">
                  {'Use my current Location'}
                </span>
              </TouchableOpacity>
            </div>
          </div>
        </div>
      </BaseLayout>

      <div className="add-customer-button-view">
        <CommonButton
          text="Add Customer"
          onPress={onAddCustomerPress}
          spinnerColor={'white'}
          disabled={!isFormValid}
          loading={loading}
          spinnerSize={20}
        />
      </div>
      <AddCustomerModalGroup
        ref={addCustomerModalGroupRef}
        customerData={customerSuccessDetails}
        onLocationSelect={onLocationSelect}
      />
      <CountryListModal
        open={showCountryListModal}
        onClose={() => setShowCountryListModal(false)}
        onCountrySelect={onCountrySelect}
        currentCountry={selectedCountry}
      />
    </>
  );
};
