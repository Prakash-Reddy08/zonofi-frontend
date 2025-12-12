import {
  FormattedLocation,
  getWorkspace,
  State,
  useAppSelector,
  useLazyGetAllStatesQuery,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../../layout';
import {
  CommonButton,
  CustomerLocationModal,
  NetworkStatus,
  SVGS,
  Switcher,
  TouchableOpacity,
} from '@zonofi/seller-hub';
import './add-customer-screen.scss';
import TextField from '@mui/material/TextField';
import { useEffect, useState } from 'react';
import MenuItem from '@mui/material/MenuItem';
import { camelCase, startCase } from 'lodash';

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
    key: 0,
    label: 'Firm Name',
    placeholder: 'Enter Firm Name',
    required: true,
  },
  {
    key: 1,
    label: 'Customer Name',
    placeholder: 'Enter Customer Name',
    required: true,
  },
  {
    key: 2,
    label: 'Mobile Number',
    placeholder: 'Enter Mobile Number',
    required: true,
    keyboard: 'number',
  },
  {
    key: 3,
    label: 'Customer Code',
    placeholder: 'Enter Customer Code',
    required: true,
  },
  {
    key: 4,
    label: 'Email ID',
    placeholder: 'Enter Email ID',
    required: false,
  },
];

const addressDetails = [
  {
    key: 0,
    label: 'Address',
    placeholder: 'Enter Address',
    required: true,
  },
  {
    key: 1,
    label: 'Pincode',
    placeholder: 'Enter Pincode',
    required: false,
  },
  {
    key: 2,
    label: 'City',
    placeholder: 'Enter City',
    required: false,
  },
  {
    key: 3,
    label: 'State',
    placeholder: 'Select State',
    required: false,
    type: 'dropdown',
  },
  {
    key: 4,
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
  const workspace = useAppSelector(getWorkspace);
  const [getStates] = useLazyGetAllStatesQuery();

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
      Country: 'IN',
    }));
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
        const key = field.label;
        const lower = key.toLowerCase();
        if (location[lower] !== undefined) {
          updated[key] = location[lower];
        }
      });

      return updated;
    });
  };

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
                  value={formData[field.label] ?? ''}
                  onChange={(e) => handleChange(field.label, e.target.value)}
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
                      value={formData[field.label] ?? ''}
                      onChange={(e) =>
                        handleChange(field.label, e.target.value)
                      }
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
                      value={formData[field.label] ?? ''}
                      onChange={(e) =>
                        handleChange(field.label, e.target.value)
                      }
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
          onPress={() => {}}
          spinnerColor={'white'}
        />
      </div>
      <CustomerLocationModal
        open={showMap}
        onClose={() => setShowMap(false)}
        onLocationSelect={onLocationSelect}
      />
    </>
  );
};
