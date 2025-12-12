import { useEffect, useState, useMemo } from 'react';
import {
  dispatch,
  FormattedLocation,
  getHasDefaultCfas,
  getHasDefaultDivision,
  getWorkspace,
  State,
  updateHasDefaultCfas,
  updateHasDefaultDivisions,
  useAppSelector,
  useCreateNewCustomerMutation,
  useLazyGetAllStatesQuery,
  useLazyGetCfaListQuery,
  useLazyGetDivisionsQuery,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../../layout';
import {
  CommonButton,
  CountryListModal,
  CustomerLocationModal,
  NetworkStatus,
  SVGS,
  Switcher,
  TouchableOpacity,
} from '@zonofi/seller-hub';
import './add-customer-screen.scss';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { camelCase, startCase } from 'lodash';
import { CountryObject, i18nService } from '@zonofi/i18n';
import { appendCountryCode } from '@zonofi/common/functions/format-phone';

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

const customerDetails = [
  {
    key: 'firmName',
    label: 'Firm Name',
    placeholder: 'Enter Firm Name',
    required: true,
  },
  {
    key: 'customerName',
    label: 'Customer Name',
    placeholder: 'Enter Customer Name',
    required: true,
  },
  {
    key: 'mobileNumber',
    label: 'Mobile Number',
    placeholder: 'Enter Mobile Number',
    required: true,
    keyboard: 'number',
    maxLength: 10,
  },
  {
    key: 'customerCode',
    label: 'Customer Code',
    placeholder: 'Enter Customer Code',
    required: true,
  },
  {
    key: 'emailId',
    label: 'Email ID',
    placeholder: 'Enter Email ID',
    required: false,
  },
];

const addressDetails = [
  {
    key: 'address',
    label: 'Address',
    placeholder: 'Enter Address',
    required: true,
  },
  {
    key: 'pincode',
    label: 'Pincode',
    placeholder: 'Enter Pincode',
    required: false,
  },
  {
    key: 'city',
    label: 'City',
    placeholder: 'Enter City',
    required: false,
  },
  {
    key: 'state',
    label: 'State',
    placeholder: 'Select State',
    required: false,
    type: 'dropdown',
  },
  {
    key: 'country',
    label: 'Country',
    placeholder: '',
    required: false,
    isDisable: true,
  },
];

export const AddCustomerScreen: React.FC = () => {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [enabled, setEnabled] = useState(true);
  const [statesList, setStatesList] = useState<
    { label: string; value: string }[]
  >([]);
  const [showMap, setShowMap] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryObject>({
    name: 'India',
    flag: '🇮🇳',
    code: 'IN',
    dial_code: '+91',
    currency_code: 'INR',
    time_zones: ['Asia/Kolkata'],
  });
  const [showCountryListModal, setShowCountryListModal] = useState(false);

  const workspace = useAppSelector(getWorkspace);

  const [getStates] = useLazyGetAllStatesQuery();
  const [createCustomersAPI, createCustomersAPIResponse] =
    useCreateNewCustomerMutation();
  const [fetchCFAsList] = useLazyGetCfaListQuery();
  const [fetchDivisionsAPI] = useLazyGetDivisionsQuery();
  const hasDefaultCfas = useAppSelector(getHasDefaultCfas);
  const hasDefaultDivision = useAppSelector(getHasDefaultDivision);

  useEffect(() => {
    if (workspace?.id) {
      const fetchCfas = fetchCFAsList({ workspaceId: workspace.id }).unwrap();
      const fetchDivisions = fetchDivisionsAPI({
        workspaceId: workspace.id,
      }).unwrap();

      Promise.all([fetchCfas, fetchDivisions]).then(
        ([cfasData, divisionsData]) => {
          const isDefaultCfa = cfasData.cfas.some((item) => item.isDefault);
          const isDefaultDivision = divisionsData.divisions.some(
            (item) => item.isDefault
          );
          dispatch(updateHasDefaultCfas(isDefaultCfa));
          dispatch(updateHasDefaultDivisions(isDefaultDivision));
        }
      );
    }
  }, []);

  useEffect(() => {
    (async () => {
      const response = await getStates();
      const stateData = response?.data?.map((state: State) => ({
        label: startCase(camelCase(state.name)),
        value: startCase(camelCase(state.name)),
      }));
      setStatesList(stateData);
    })();
  }, []);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      country: 'IN',
    }));
  }, []);

  const requiredFields = useMemo(() => {
    return [
      ...customerDetails.filter((f) => f.required).map((f) => f.label),
      ...addressDetails.filter((f) => f.required).map((f) => f.label),
    ];
  }, []);

  const handleChange = (label: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [label]: value,
    }));
  };

  const onLocationSelect = (location: FormattedLocation) => {
    setFormData((prev) => {
      const updated = { ...prev };
      addressDetails.forEach((field) => {
        const key = field.key;
        const lower = key.toLowerCase();
        if (location[lower] !== undefined) {
          updated[key] = location[lower];
        }
      });

      return updated;
    });
  };

  const isFormValid = requiredFields.every((field) => {
    const value = formData[field];
    return (
      value !== undefined && value !== null && value.toString().trim() !== ''
    );
  });

  const onAddCustomerPress = () => {
    if (hasDefaultCfas && hasDefaultDivision) {
      const fullAddress = [
        formData?.address,
        formData?.city,
        formData?.pincode,
        formData?.state,
      ]
        .filter(Boolean)
        .join(', ');

      const newCustomer = {
        senderWorkspaceId: workspace.id,
        phone: appendCountryCode(formData?.mobileNumber),
        customerDetails: {
          name: formData?.customerName,
          companyName: formData?.firmName,
          telephone: appendCountryCode(formData?.mobileNumber),
          customerCode: formData?.customerCode,
          importSource: 'manual',
          ...(formData?.emailId ? { email: formData?.email } : {}),
          ...(fullAddress
            ? { physicalAddress: { address1: fullAddress } }
            : {}),
        },
      };

      // createCustomersAPI(newCustomer);
    }
  };

  useEffect(() => {
    if (
      createCustomersAPIResponse.isSuccess &&
      createCustomersAPIResponse.data
    ) {
    }
  }, [createCustomersAPIResponse]);

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Add New Customer',
          subtitle: `Create Customer • ${workspace?.user?.firstName || '-'}`,
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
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
                  checked={enabled}
                  onChange={() => setEnabled((prev) => !prev)}
                  switcherStyles={{
                    switchSize: { width: 36, height: 20 },
                    thumbSize: { width: 14, height: 14 },
                    checkedTransform: 'translateX(16px)',
                  }}
                />
                <span
                  className="add-customer-details-container__bottom-text font-regular"
                  onClick={() => setEnabled((prev) => !prev)}
                >
                  {'Shipping address same as physical address'}
                </span>
              </div>

              <TouchableOpacity
                className="add-customer-details-container__location-view"
                onPress={() => setShowMap(true)}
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
          loading={createCustomersAPIResponse?.isLoading}
        />
      </div>
      <CustomerLocationModal
        open={showMap}
        onClose={() => setShowMap(false)}
        onLocationSelect={onLocationSelect}
      />
      <CountryListModal
        open={showCountryListModal}
        onClose={() => setShowCountryListModal(false)}
        onCountrySelect={(item) => {
          setSelectedCountry?.(item);
          i18nService.setCurrentCountryCode(item.code);
          setShowCountryListModal(false);
        }}
        currentCountry={selectedCountry}
      />
    </>
  );
};
