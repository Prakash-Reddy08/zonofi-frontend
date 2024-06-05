import React, { useContext, useEffect, useMemo, useState } from 'react';
import './list.scss';
import { InputText, Strings, ThemeContext, colors } from '@zonofi/shared';
import MultiInputDropDwon from './multi-input-drop-down';
import DatePickers from './date-picker';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

interface FormDetails {
  name: string;
  code: string;
}

interface Option {
  name: string;
  id: string;
}

const MaxInputName = 40;

export const PriceListFrom = () => {
  const initialState: FormDetails = useMemo(() => {
    return { name: '', code: '' };
  }, []);
  const [details, setDetails] = useState<FormDetails>(initialState);
  const [countName, setCountName] = useState(0);

  const [cfaValue, setCfaValue] = useState<Option[]>([]);
  const [customerValue, setCustomerValue] = useState([]);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const [cfaOptions, setCfaOptions] = useState<any>([]);
  const [customerOptions, setCustomerOption] = useState<any>([]);

  const [cfaRequest, cfaResponse] = useLazyGetAllLocationsQuery();
  const [customerRequest, customerRes] = useLazyGetCustomerListSearchQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const onInputChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    if (e.target.value.length > MaxInputName && e.target.name === 'name') {
      return;
    }
    if (e.target.name === 'name') {
      setCountName(e.target.value.length);
    }
    setDetails((prevState) => {
      return {
        ...prevState,
        [e.target.name]: e.target.value,
      };
    });
  };

  // Api call for the CFA and Customer
  useEffect(() => {
    cfaRequest({ workspaceId: selectedPrincipal?.sellerId });
    customerRequest({ workspaceId: selectedPrincipal?.sellerId });
  }, []);

  useEffect(() => {
    const cfaIds = cfaValue.map((cfa) => cfa.id);

    customerRequest({
      workspaceId: selectedPrincipal?.sellerId,
      cfaIds: cfaIds,
    });
  }, [cfaValue]);

  useEffect(() => {
    if (cfaResponse.isSuccess) {
      setCfaOptions(
        cfaResponse?.data?.cfas.map((cfa) => {
          return {
            name: cfa?.supplierName,
            id: cfa?.id,
          };
        })
      );
    }
  }, [cfaResponse]);

  useEffect(() => {
    if (customerRes.isSuccess) {
      setCustomerOption(
        customerRes?.data?.customers?.map((customer) => {
          return {
            name: customer?.name,
            id: customer?.id,
          };
        })
      );
    }
  }, [customerRes]);

  console.log('cfaValue', cfaValue);

  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;
  function endAdornment(): React.JSX.Element {
    return (
      <span
        style={{
          ...theme.fontConfig.semiBold,
          color: '#8590A2',
          fontSize: '14px',
        }}
      >
        {countName}/{MaxInputName}
      </span>
    );
  }

  return (
    <div className="from-header">
      <div
        className="flex-column-gap"
        style={{
          height: '110px',
        }}
      >
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: `${colors.raisinBlack.secondary}`,
          }}
        >
          {Strings.DETAILS}
        </span>
        <div className="input-section">
          <InputText
            label={'Name'}
            value={details?.name}
            textFeildStyleProps={{ width: '350px' }}
            required={true}
            name={'name'}
            onChange={(e) => {
              onInputChange(e);
            }}
            endAdornment={endAdornment()}
          />
          <InputText
            label={'Code'}
            value={details?.code}
            required={true}
            name={'code'}
            onChange={(e) => onInputChange(e)}
            helperText="This is auto generated code, you can modify it."
            textFeildStyleProps={{ width: '350px' }}
            helperTextProps={{
              style: {
                ...theme.fontConfig.regular,
                fontSize: '12px',
                color: '#626F86',
                lineHeight: '12px',
                margin: '0px',
                marginTop: '4px',
              },
            }}
          />
        </div>
      </div>
      {/* Diveder */}
      <div className="divider" />
      {/* Criteria */}
      <div className="flex-column-gap">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '16px',
              color: `${colors.raisinBlack.secondary}`,
            }}
          >
            {Strings.CRITERIA}
          </span>
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '12px',
              color: '#626F86',
            }}
          >
            Define the combinations to set the criteria.
          </span>
        </div>
      </div>
      {/* Multiline DropDown  */}
      <div className="multi-drop-down">
        <MultiInputDropDwon
          required={true}
          title="CFAs Selection*"
          placeholder="Search CFA"
          value={cfaValue}
          setValue={(val) => setCfaValue(val)}
          options={cfaOptions}
        />
        <MultiInputDropDwon
          title="Customers Selection"
          placeholder="Search Customers"
          options={customerOptions}
          value={customerValue}
          setValue={(val) => setCustomerValue(val)}
        />
      </div>
      <div className="divider" />
      {/* Active price list */}
      <div className="flex-column-gap" style={{ width: '718px' }}>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: `${colors.raisinBlack.secondary}`,
          }}
        >
          {Strings.ACTIVATE_PRICE_LIST_ON}
        </span>
        <DatePickers
          label={'End Date'}
          isRequired={true}
          value={endDate}
          onChange={(val) => {
            setEndDate(moment(val).format('DD/MM/YYYY').toString());
          }}
        />
        <div style={{ display: 'flex', gap: '16px' }}>
          <DatePickers
            label={'Start Date'}
            value={startDate}
            placeholder="Select date"
            onChange={(val) =>
              setStartDate(moment(val).format('DD/MM/YYYY').toString())
            }
          />
          <DatePickers
            label={'End Date'}
            value={endDate}
            placeholder="Select date"
            onChange={(val) => {
              setEndDate(moment(val).format('DD/MM/YYYY').toString());
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default PriceListFrom;
