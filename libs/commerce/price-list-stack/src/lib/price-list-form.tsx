import React, { useContext, useEffect, useMemo, useState } from 'react';
import './list.scss';
import {
  InputText,
  SHARED_SVGS,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { MultiInputDropDwon } from './multi-input-drop-down';
import DatePickers from './date-picker';
import dayjs from 'dayjs';
import {
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetCustomerListSearchQuery,
  useLazyValidatePriceListQuery,
  getWorkspaceId,
  useLazyPincodeQuery,
  PriceListState,
  useLazySegementQuery,
  useGetLoggedInUserType,
  useLazyGetAllGroupsQuery,
  FolderItem,
  CustomerGroupListItem,
} from '@zonofi/seller-rtk-store';
import { Radio } from '@mui/material';
import moment from 'moment';
import { useSearchParams } from 'react-router-dom';
import _ from 'lodash';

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
  const [params] = useSearchParams();
  const updatePriceList = params?.get('updatePriceList');
  // DropDown options for CFA and Customer
  const [cfaOptions, setCfaOptions] = useState<Option[]>([]);
  const [customerOptions, setCustomerOption] = useState<any>([]);
  const [pinCodeOptions, setPincodeOptions] = useState<Option[]>([]);
  const [segmentOptions, setSegmentOptions] = useState<Option[]>([]);
  const [searchValue, setSearchValue] = useState('');
  //Code Validation
  const [validateCode, setValidateCode] = useState({
    err: false,
    msg: '',
  });

  //API for Pincode

  //API for Segement
  const [getSegementReq, segementRes] = useLazyGetAllGroupsQuery();
  // API for CFA
  const [cfaRequest, cfaResponse] = useLazyGetAllLocationsQuery();
  // API for Customers
  const [customerRequest, customerRes] = useLazyGetCustomerListSearchQuery();
  const selectedPrincipal = useAppSelector(getWorkspaceId);

  const [validatePriceListReq, validatePriceListRes] =
    useLazyValidatePriceListQuery();
  const loggedInUserType = useGetLoggedInUserType();
  const isCfaUser = useMemo(
    () => loggedInUserType === 'cfa',
    [loggedInUserType]
  );
  useEffect(() => {
    if (priceListData?.code !== '' && !updatePriceList) {
      validatePriceListReq({
        sellerWorkspaceId: selectedPrincipal,
        priceListCode: priceListData?.code,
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

  function getUpdatePriceListValue() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('updatePriceList');
  }

  // Api call for the CFA and Customer
  useEffect(() => {
    cfaRequest({ workspaceId: selectedPrincipal });
    if (!isCfaUser) {
      getSegementReq({
        sellerWorkspaceId: selectedPrincipal,
        customerGroupTypes: ['SEGMENT', 'CUSTOMER_LIFE_CYCLE'],
      });
    }

    if (getUpdatePriceListValue() === 'true') {
      onChange('dateSelected', 'activateEndStart');
    }
  }, [isCfaUser]);
  const cfaIds = priceListData?.cfaValue.map((cfa) => cfa.id);
  const segment = priceListData?.segmentValue?.map((segment) => segment.name);
  console.log('cfaIds', cfaIds);
  // Api call for the customer based on the pincode
  useEffect(() => {
    cfaRequest({ workspaceId: selectedPrincipal, pinCodes: segment });
  }, [priceListData?.segmentValue]);

  // Api call for the customer based on the CFA id
  useEffect(() => {
    customerRequest({
      workspaceId: selectedPrincipal,
      cfaIds: cfaIds || [],
      pinCodes: segment || [],
    });
  }, [priceListData?.cfaValue, priceListData?.segmentValue]);

  // seeting the option list for CFA
  useEffect(() => {
    if (!cfaResponse.isFetching && cfaResponse.isSuccess) {
      const options = cfaResponse?.data?.cfas.map((cfa) => {
        return {
          name: cfa?.supplierName,
          id: cfa?.id,
        };
      });
      setCfaOptions(options);
      if (isCfaUser) {
        onChange('cfaValue', options);
        onChange('cfaIds', options?.map((item) => item?.id) || []);
        onChange(
          'cfaName',
          options.map((cfa) => cfa.name)
        );
      }
    }
  }, [cfaResponse, isCfaUser]);
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (searchValue.length > 0) {
      //@ts-ignore
      timer = setTimeout(
        () =>
          customerRequest({
            workspaceId: selectedPrincipal,
            searchKey: searchValue,
          }),
        300
      );
    } else {
      customerRequest({
        workspaceId: selectedPrincipal,
      });
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [searchValue]);
  useEffect(() => {
    if (segementRes.isSuccess) {
      const getAllCustomerGroups = (
        folders: FolderItem[]
      ): CustomerGroupListItem[] => {
        return folders.flatMap((folder) => {
          const currentGroups = folder.customerGroups || [];
          const nestedGroups = getAllCustomerGroups(folder?.subFolders || []);
          return [...currentGroups, ...nestedGroups];
        });
      };

      const segemets = getAllCustomerGroups(
        segementRes?.data?.find((x) => x?.groupType === 'SEGMENT')?.folders ??
          []
      );

      const lifeCycle = getAllCustomerGroups(
        segementRes?.data?.find((x) => x?.groupType === 'CUSTOMER_LIFE_CYCLE')
          ?.folders ?? []
      );
      const allCustomerGroups = [...lifeCycle, ...segemets];
      setSegmentOptions(
        allCustomerGroups?.map((segment) => {
          return {
            name: segment?.name,
            id: segment?.id,
          };
        })
      );
    }
  }, [segementRes]);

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
    if (priceListData.dateSelected === 'activateToday') {
      onChange('startDate', moment().format('YYYY-MM-DD'));
    }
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
            placeholder="Enter name"
            onBlur={() => {}}
            endAdornment={endAdornment()}
            inputFieldProps={{
              name: 'name',
              maxLength: MaxInputName,
              onChange: (e) => {
                if (e.target.value?.length > MaxInputName) {
                  return;
                }
                onChange('name', e?.target?.value);
              },
              style: { textTransform: 'capitalize' },
              disabled: priceListData?.id ? true : false,
            }}
          />
          <InputText
            label={'Code'}
            value={priceListData?.code}
            required={true}
            name={'code'}
            placeholder="Enter code"
            error={validateCode.err}
            inputFieldProps={{
              style: { textTransform: 'uppercase' },
              disabled: priceListData?.id ? true : false,
            }}
            onBlur={(e) => onChange('code', e)}
            helperText={
              validateCode.err ? validateCode.msg : 'Code must be unique'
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
          title="CFAs Selection"
          placeholder={
            priceListData?.cfaValue?.length === 0 ? 'Search CFA' : ''
          }
          value={priceListData?.cfaValue}
          disabled={
            priceListData?.customerValue?.length > 0 ||
            priceListData?.segmentValue?.length > 0
              ? true
              : false
          }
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

        {!isCfaUser && (
          <>
            <span className="price-list-or-text">OR</span>
            <MultiInputDropDwon
              title="Segments"
              placeholder={
                _.isEmpty(priceListData?.segmentValue) ? 'Search Segment' : ''
              }
              disabled={
                !_.isEmpty(priceListData?.customerValue) ||
                !_.isEmpty(priceListData?.cfaValue)
                  ? true
                  : false
              }
              value={priceListData?.segmentValue ?? []}
              onSelectValue={(val) => {
                onChange('segmentValue', val);
                onChange(
                  'segmentIds',
                  val?.map((item: Option) => item?.id) || []
                );
              }}
              options={segmentOptions ?? []}
              setAvatar={
                <img
                  alt="location"
                  src={SHARED_SVGS.LocationIcon}
                  width={'24px'}
                  height={'24px'}
                />
              }
            />
          </>
        )}
        <span className="price-list-or-text">OR</span>
        <MultiInputDropDwon
          title="Customers Selection"
          placeholder={
            priceListData?.customerValue?.length === 0 ? 'Search Customers' : ''
          }
          options={customerOptions}
          disabled={
            priceListData?.segmentValue?.length > 0 ||
            priceListData?.cfaValue?.length > 0
              ? true
              : false
          }
          value={priceListData?.customerValue}
          onSearch={(val) => {
            setSearchValue(val);
          }}
          searchable={true}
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
