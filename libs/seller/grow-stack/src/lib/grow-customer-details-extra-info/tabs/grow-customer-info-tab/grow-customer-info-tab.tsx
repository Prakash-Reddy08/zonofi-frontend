import { Skeleton, Switch } from '@mui/material';
import { CustomerSearchResponse } from '@zonofi/seller-rtk-store';
import { ZoButton, ZoSwitch } from '@zonofi/zo-components';
import { isBoolean } from 'lodash';
import React, { useEffect, useState } from 'react';
import { useGrowCustomerInfoTab } from './use-grow-customer-info-tab';

export const GrowCustomerInfoTab: React.FC<{
  customerData: CustomerSearchResponse;
  updateCustomerDetails: (key: string, val: any) => void;
  isLoading: boolean;
  isLoadingSave: boolean;
  onSave: (val?: boolean) => void;
}> = ({
  customerData,
  updateCustomerDetails,
  isLoading,
  onSave,
  isLoadingSave,
}) => {
  const {
    onBlur,
    otherDetails1,
    otherDetails2,
    physicalAddress,
    shippingAddress,
    showShippingAddress,
    setShowShippingAddress,
    stateOptions,
    stateLookup,
  } = useGrowCustomerInfoTab({
    customerData,
    updateCustomerDetails,
  });

  console.log('customerData: ', customerData?.teamMembers);

  return (
    <div className="grow-customer-details-info-tab">
      <span
        className="primary-font-bold seller-font-size-regular grow-customer-details-grey-color"
        style={{ textTransform: 'uppercase' }}
      >
        Other Details
      </span>
      <div className="grow-customer-details-divider" />
      <div className="grow-customer-details-info-tab-container">
        <div className="grow-customer-details-info-column">
          {otherDetails1?.map((i) => {
            return (
              <div
                className="grow-customer-details-info-column-container"
                key={i?.name}
              >
                <span className="primary-font-semibold seller-font-size-regular grow-customer-details-span-black font-14-regular-tertiary grow-customer-details-info-column-span">
                  {i?.label}
                </span>
                <Input
                  inputVal={i?.value?.toString()}
                  name={i?.name}
                  type={i?.type}
                  disabled={i?.disabled}
                  onBlur={onBlur}
                  isLoading={isLoading}
                  maxLength={i?.name === 'phone2' ? 10 : undefined}
                />
              </div>
            );
          })}
        </div>
        <div className="grow-customer-details-info-column">
          {otherDetails2?.map((i) => {
            if (i?.name === 'isActive' && isBoolean(i?.value)) {
              return (
                <div
                  className="grow-customer-details-info-column-container"
                  key={i?.name}
                >
                  <span className="primary-font-semibold seller-font-size-regular  grow-customer-details-info-column-span font-14-regular-tertiary">
                    {i?.label}
                  </span>
                  <Switch
                    checked={i?.value}
                    onChange={() => onBlur('isActive', i?.value)}
                  />
                  {/* <ZoSwitch
                      checked={i?.value}
                      color="#32A7E8"
                      onClick={() => onBlur('isActive', !i?.value)}
                    /> */}
                </div>
              );
            }
            return (
              <div key={i?.name}>
                <span className="primary-font-semibold seller-font-size-regular grow-customer-details-span-black font-14-regular-tertiary grow-customer-details-info-column-span">
                  {i?.label}
                </span>
                <Input
                  inputVal={i?.value?.toString()}
                  name={i?.name}
                  disabled={false}
                  onBlur={onBlur}
                  isLoading={isLoading}
                  maxLength={i?.name === 'phone2' ? 10 : undefined}
                />
              </div>
            );
          })}
        </div>
      </div>
      <span
        className="primary-font-bold seller-font-size-regular grow-customer-details-grey-color"
        style={{ textTransform: 'uppercase' }}
      >
        Address
      </span>
      <div className="grow-customer-details-divider" />
      <span
        className="primary-font-semibold seller-font-size-small grow-customer-details-info-row"
        style={{ padding: '8px 0' }}
      >
        <ZoSwitch
          checked={!showShippingAddress}
          color="#32A7E8"
          onClick={() => {
            setShowShippingAddress((prev) => {
              if (prev === false) {
                return true;
              } else {
                return false;
              }
            });
          }}
        />
        <span className="grow-customer-details-info-row-span font-14-regular-tertiary">
          Shipping address is same as physical address
        </span>
      </span>
      <div className="grow-customer-details-info-tab-container">
        <div className="grow-customer-details-info-column">
          <span className="primary-font-semibold seller-font-size-medium grow-customer-details-span-black font-14-regular-tertiary grow-customer-details-info-column-span">
            Physical Address
          </span>
          {physicalAddress?.map((i) => {
            return (
              <div
                className="grow-customer-details-info-column-container"
                key={i?.name}
              >
                <span className="primary-font-semibold seller-font-size-regular grow-customer-details-span-black font-14-regular-tertiary grow-customer-details-info-column-span">
                  {i.label}
                </span>
                {i?.name === 'stateCode' && i?.value !== undefined ? (
                  <Select
                    onSelect={(key, val) => {
                      onBlur(key, val);
                    }}
                    options={stateOptions}
                    selectedField={{
                      label: stateLookup[i?.value],
                      value: i?.value,
                    }}
                    disabled={false}
                    isLoading={isLoading}
                    callbackKey={i?.name}
                    stateLookup={stateLookup}
                  />
                ) : (
                  <Input
                    inputVal={i?.value?.toString()}
                    name={i?.name}
                    disabled={i?.disabled}
                    onBlur={(key, val) => {
                      if (key === 'address1' || key === 'address2') {
                        onBlur(key, val, key);
                      } else if (key === 'name') {
                        onBlur(key, val, 'stateDetails');
                      } else onBlur(key, val);
                    }}
                    isLoading={isLoading}
                  />
                )}
              </div>
            );
          })}
        </div>
        {showShippingAddress && (
          <div className="grow-customer-details-info-column">
            <span className="primary-font-semibold seller-font-size-medium grow-customer-details-span-black font-14-regular-tertiary grow-customer-details-info-column-span">
              Shipping Address
            </span>
            {shippingAddress?.map((i) => {
              return (
                <div
                  className="grow-customer-details-info-column-container"
                  key={i.name}
                >
                  <span className="primary-font-semibold seller-font-size-regular grow-customer-details-span-black font-14-regular-tertiary grow-customer-details-info-column-span">
                    {i.label}
                  </span>
                  {i?.name === 'state' ? (
                    <Select
                      onSelect={(key, val) =>
                        onBlur(key, val, 'shippingAddress')
                      }
                      options={stateOptions}
                      selectedField={
                        i?.value
                          ? { label: i?.value, value: stateLookup[i?.value] }
                          : { label: '', value: '' }
                      }
                      disabled={false}
                      isLoading={isLoading}
                      callbackKey={i.name}
                      stateLookup={stateLookup}
                    />
                  ) : (
                    <Input
                      inputVal={i?.value?.toString()}
                      name={i?.name}
                      disabled={i?.disabled || false}
                      onBlur={(key, val) => onBlur(key, val, 'shippingAddress')}
                      isLoading={isLoading}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div className="grow-customer-details-info-tab-footer">
        <ZoButton
          onClick={() => onSave(showShippingAddress)}
          label={'Save Changes'}
          variant="primary"
          size="small"
          className="primary-font-regular seller-font-size-regular"
          isLoading={isLoadingSave}
        />
      </div>
    </div>
  );
};

const Select = ({
  selectedField,
  options,
  disabled = false,
  minWidth = 22,
  onSelect,
  isLoading,
  callbackKey = 'state',
  stateLookup,
}: {
  selectedField: { label: string; value: string };
  options: { label: string; value: string }[];
  onSelect: (key: string, val: string) => void;
  disabled?: boolean;
  minWidth?: number;
  isLoading: boolean;
  callbackKey?: string;
  stateLookup: Record<string, string>;
}) => {
  const [selectedState, setSelectedState] = useState<{
    label: string;
    value: string;
  }>();

  console.log('key : ', callbackKey, selectedField);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectElement = e.target;

    const selectedOption = selectElement.options[selectElement.selectedIndex];

    console.log('state option to select : ', {
      label: selectedOption.text,
      value: selectElement.value,
    });
    setSelectedState({
      label: selectedOption.text,
      value: selectElement.value,
    });
    onSelect(callbackKey, selectElement.value);
  };

  useEffect(() => {
    if (selectedField) {
      setSelectedState(selectedField);
    }
  }, []);

  if (isLoading) {
    return (
      <Skeleton
        animation="wave"
        variant="text"
        width={170}
        height={16}
        sx={{ padding: '3px 0' }}
      />
    );
  }

  return (
    <select
      disabled={disabled}
      className="primary-font-regular seller-font-size-regular grow-customer-details-info-column-input"
      value={selectedState?.value || ''}
      onChange={(e) => handleChange(e)}
      // style={{ minWidth }}
    >
      <option
        value=""
        disabled
        className="primary-font-regular seller-font-size-regular grow-customer-details-info-column-input-options"
      >
        Select State
      </option>
      {options?.map((opt) => (
        <option
          className="seller-font-size-regular primary-font-regular grow-customer-details-info-column-input-options"
          key={opt.label}
          value={opt.value}
        >
          {opt.label}
        </option>
      ))}
    </select>
  );
};
const Input = ({
  inputVal,
  disabled = false,
  name,
  minWidth = 22,
  onBlur,
  isLoading,
  maxLength,
  type,
}: {
  name: string;
  inputVal: string;
  onBlur: (key: string, val: string) => void;
  disabled?: boolean;
  minWidth?: number;
  isLoading: boolean;
  maxLength?: number;
  type?: string;
}) => {
  const [val, setVal] = useState('');

  useEffect(() => {
    if (inputVal) {
      setVal(inputVal);
    }
  }, [inputVal]);

  if (isLoading) {
    return (
      <Skeleton
        animation="wave"
        variant="text"
        width={170}
        height={16}
        sx={{ padding: '3px 0' }}
      />
    );
  }

  return (
    <input
      value={val}
      name={name}
      type={type}
      disabled={disabled}
      maxLength={maxLength}
      placeholder="-"
      onChange={(e) => setVal(e?.target?.value)}
      onBlur={(e) => onBlur(name, e?.target?.value)}
      className="primary-font-regular seller-font-size-regular  grow-customer-details-info-column-input"
      // style={{ minWidth }}
    />
  );
};
