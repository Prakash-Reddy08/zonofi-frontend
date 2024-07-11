import React, { useContext, useEffect, useMemo, useState } from 'react';
import './list.scss';
import { InputText, Strings, ThemeContext, colors } from '@zonofi/shared';
import MultiInputDropDwon from './multi-input-drop-down';
import DatePickers from './date-picker';
import dayjs from 'dayjs';
import {
  CriteriaEnum,
  dispatch,
  updatePriceListFormData,
  addCfaCustomerId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetCustomerListSearchQuery,
  getPriceListFormData,
  useLazyValidatePriceListQuery,
  getEditPriceListDetails,
  getWorkspaceId,
  useLazyPincodeQuery,
  PriceListState,
} from '@zonofi/seller-rtk-store';
import { Radio } from '@mui/material';
import moment from 'moment';
import _ from 'lodash';
import { SVGS } from '@zonofi/seller-components';

interface FormDetails {
  name: string;
  code: string;
  startDate?: string | null;
  endDate?: string | null;
}
interface Option {
  name: string;
  id: string;
}

const MaxInputName = 40;

interface PriceListFormProps {
  priceListData: PriceListState;
  onChange: (key: string, val: any) => any;
}

export const PriceListForm: React.FC<PriceListFormProps> = ({
  priceListData,
  onChange,
}) => {
  // DropDown options for CFA and Customer
  const [cfaOptions, setCfaOptions] = useState<Option[]>([]);
  const [customerOptions, setCustomerOption] = useState<any>([]);
  const [pinCodeOptions, setPincodeOptions] = useState<Option[]>([]);

  //Code Validation
  const [validateCode, setValidateCode] = useState({
    err: false,
    msg: '',
  });

  //API for Pincode
  const [getPincodeReq, pincodeRes] = useLazyPincodeQuery();
  // API for CFA
  const [cfaRequest, cfaResponse] = useLazyGetAllLocationsQuery();
  // API for Customers
  const [customerRequest, customerRes] = useLazyGetCustomerListSearchQuery();
  const selectedPrincipal = useAppSelector(getWorkspaceId);

  const [validatePriceListReq, validatePriceListRes] =
    useLazyValidatePriceListQuery();

  const editPriceListData = useAppSelector(getEditPriceListDetails);
  const { priceList } = editPriceListData;

  useEffect(() => {
    if (!priceList[0]?.code && priceListData?.code !== '') {
      validatePriceListReq({
        sellerWorkspaceId: selectedPrincipal,
        priceListCode: parseInt(priceListData?.code),
      });
    }
  }, [priceListData?.code]);

  useEffect(() => {
    if (validatePriceListRes.isError) {
      const res = validatePriceListRes.error as any;
      setValidateCode({
        err: res.data.status === 'Failed',
        msg: res.data.message,
      });
    } else if (validatePriceListRes.isSuccess) {
      setValidateCode({
        err: false,
        msg: '',
      });
    }
  }, [validatePriceListRes]);

  //setting the option list for pincode
  useEffect(() => {
    if (pincodeRes.isSuccess) {
      const pincodeData = pincodeRes.data.postalCodes.map((item, index) => ({
        id: index.toString(),
        name: item,
      }));
      setPincodeOptions(pincodeData);
    }
  }, [pincodeRes]);

  function getUpdatePriceListValue() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('updatePriceList');
  }

  // Api call for the CFA and Customer
  useEffect(() => {
    getPincodeReq({ workspaceId: selectedPrincipal });
    cfaRequest({ workspaceId: selectedPrincipal });
    customerRequest({ workspaceId: selectedPrincipal });

    if (getUpdatePriceListValue() === 'true') {
      onChange('dateSelected', 'activateEndStart');
    }

    // if (priceList) {
    //   setDetails({
    //     code: priceList[0]?.code,
    //     name: priceList[0]?.name,
    //     startDate: priceList[0]?.startDate ?? '',
    //     endDate: priceList[0]?.endDate ?? '',
    //   });
    //   const getCfaArr = Array.isArray(priceList[0]?.cfas)
    //     ? priceList[0]?.cfas.map((item) => ({
    //         id: item.cfaId,
    //         name: item.cfaName,
    //       }))
    //     : [];
    //   const getCustomerArr = Array.isArray(priceList[0]?.customers)
    //     ? priceList[0]?.customers.map((item) => ({
    //         id: item.customerId,
    //         name: item.customerName,
    //       }))
    //     : [];
    //   setCfaValue(getCfaArr);
    //   setCustomerValue(getCustomerArr);
    //   dispatch(
    //     addCfaCustomerId({
    //       cfaIds: getCfaArr.map((item) => item.id),
    //       customerIds: getCustomerArr.map((item) => item.id),
    //       cfaName: getCfaArr.map((item) => item.name),
    //       customerName: getCustomerArr.map((item) => item.name),
    //     })
    //   );
    // }
  }, []);

  const cfaIds = priceListData?.cfaValue.map((cfa) => cfa.id);
  const pincodeData = priceListData?.pincodeValue?.map(
    (pincode) => pincode.name
  );

  // Api call for the customer based on the pincode
  useEffect(() => {
    cfaRequest({ workspaceId: selectedPrincipal, pinCodes: pincodeData });
  }, [priceListData?.pincodeValue]);

  // Api call for the customer based on the CFA id
  useEffect(() => {
    customerRequest({
      workspaceId: selectedPrincipal,
      cfaIds: cfaIds || [],
      pinCodes: pincodeData || [],
    });
  }, [priceListData?.cfaValue, priceListData?.pincodeValue]);

  // seeting the option list for CFA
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

  // seeting the option list for CFA
  useEffect(() => {
    if (customerRes.isSuccess) {
      setCustomerOption(
        customerRes?.data?.customers?.map((customer) => {
          return {
            name: customer?.spaceName || customer?.name,
            id: customer?.id,
          };
        })
      );
    }
  }, [customerRes]);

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
        {priceListData?.name?.length}/{MaxInputName}
      </span>
    );
  }

  const onDateChange = (name: string, val: any) => {
    const date = dayjs(val).format('YYYY-MM-DD');
    onChange(name, date);
  };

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
            value={priceListData?.name}
            textFeildStyleProps={{ width: '350px' }}
            required={true}
            name={'name'}
            onChange={() => {}}
            endAdornment={endAdornment()}
            inputFieldProps={{
              name: 'name',
              maxLength: MaxInputName,
              onChange: (e) => {
                if (e.target.value.length > MaxInputName) {
                  return;
                }
                onChange('name', e?.target?.value);
              },
              disabled: priceList[0]?.name ? true : false,
            }}
          />
          <InputText
            label={'Code'}
            value={priceListData?.code}
            required={true}
            name={'code'}
            error={validateCode.err}
            inputFieldProps={{
              disabled: priceList[0]?.code ? true : false,
            }}
            onChange={(e) => onChange('code', e?.target?.value)}
            helperText={
              validateCode.err ? validateCode.msg : 'Provide Unique Code'
            }
            textFeildStyleProps={{ width: '350px' }}
            helperTextProps={{
              style: {
                ...theme.fontConfig.regular,
                fontSize: '12px',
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
          title="Pincode"
          placeholder={
            priceListData?.pincodeValue?.length === 0 ? 'Search Pincode' : ''
          }
          value={priceListData?.pincodeValue}
          onSelectValue={(val) => {
            onChange('pincodeValue', val);
            onChange('pincode', val?.map((item: Option) => item?.id) || []);
          }}
          options={pinCodeOptions}
          setAvatar={
            <img
              alt="location"
              src={SVGS.Location}
              width={'24px'}
              height={'24px'}
            />
          }
        />
        <MultiInputDropDwon
          title="CFAs Selection"
          placeholder={
            priceListData?.cfaValue?.length === 0 ? 'Search CFA' : ''
          }
          value={priceListData?.cfaValue}
          onSelectValue={(val) => {
            console.log('val: ', val);
            onChange('cfaValue', val);
            onChange('cfaIds', val?.map((item: Option) => item?.id) || []);
            onChange(
              'cfaName',
              val?.map((item: Option) => item?.name)
            );
          }}
          options={cfaOptions}
        />
        <MultiInputDropDwon
          title="Customers Selection"
          placeholder={
            priceListData?.customerValue?.length === 0 ? 'Search Customers' : ''
          }
          options={customerOptions}
          value={priceListData?.customerValue}
          onSelectValue={(val) => {
            onChange('customerValue', val);
            onChange('customerIds', val?.map((item: Option) => item?.id) || []);
            onChange(
              'customerName',
              val?.map((item: Option) => item?.name)
            );
          }}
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
        <div className="date">
          <div>
            <Radio
              size="small"
              checked={priceListData?.dateSelected === 'activateToday'}
              value="activateToday"
              onChange={(e) => onChange('dateSelected', e.target.value)}
              style={{
                padding: '0px',
                paddingRight: '12px',
                color: `${
                  priceListData?.dateSelected !== 'activateToday'
                    ? '#758195'
                    : '#32A7E8'
                }`,
              }}
            />
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '12px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              Activate today and end on
            </span>
          </div>
          <DatePickers
            label={'End Date'}
            disablePast={true}
            placeholder="Select date"
            value={
              priceListData?.dateSelected !== 'activateToday'
                ? ''
                : priceListData?.endDate
            }
            disabled={priceListData?.dateSelected !== 'activateToday'}
            onChange={(val) => {
              onDateChange('endDate', val);
            }}
          />
        </div>
        <div className="date">
          <div>
            <Radio
              checked={priceListData?.dateSelected === 'activateEndStart'}
              size="small"
              value="activateEndStart"
              onChange={(e) => onChange('dateSelected', e.target.value)}
              style={{
                padding: '0px',
                paddingRight: '12px',
                color: `${
                  priceListData?.dateSelected !== 'activateEndStart'
                    ? '#758195'
                    : '#32A7E8'
                }`,
              }}
            />
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '12px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              Schedule price list
            </span>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <DatePickers
              label={'Start Date'}
              value={
                priceListData?.dateSelected !== 'activateEndStart'
                  ? ''
                  : priceListData?.startDate
              }
              disablePast={true}
              placeholder="Select date"
              disabled={priceListData?.dateSelected !== 'activateEndStart'}
              onChange={(val) => onDateChange('startDate', val)}
            />
            <DatePickers
              label={'End Date'}
              value={
                priceListData?.dateSelected !== 'activateEndStart'
                  ? ''
                  : priceListData?.endDate
              }
              disablePast={true}
              minDate={
                priceListData?.startDate
                  ? dayjs(priceListData?.startDate)
                  : null
              }
              disabled={priceListData?.dateSelected !== 'activateEndStart'}
              placeholder="Select date"
              onChange={(val) => {
                onDateChange('endDate', val);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceListForm;
