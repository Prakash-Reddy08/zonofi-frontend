import React, { useContext, useEffect, useMemo, useState } from 'react';
import './list.scss';
import {
  AllInclusiveTable,
  InputText,
  SHARED_SVGS,
  Strings,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { MultiInputDropDown } from './multi-input-drop-down';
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
  ListInputItemOptions,
  StringInputItemOptions,
  TreeInputItemOptions,
  SiftScreenEnum,
} from '@zonofi/seller-rtk-store';
import { Radio } from '@mui/material';
import moment from 'moment';
import { useSearchParams } from 'react-router-dom';
import _ from 'lodash';
import { GetString } from '@zonofi/zo-components';
import { CustomHeader } from '@zonofi/seller-design-system';
import { usePriceListForm } from './hooks/use-price-list-form';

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
  const {
    criteriaData,
    startRecord,
    endRecord,
    totalCount,
    onDateChange,
    updatePreferences,
    setOpenAddCriteriaDrawer,
    validateCode,
    criteriaOptions,
    pageSize,
    pageNo,
    customerColumns,
    draftCustomerColumns,
    cfaColumns,
    draftCfaColumns,
  } = usePriceListForm({
    priceListData,
    onChange,
  });

  // const [params] = useSearchParams();

  // DropDown options for CFA and Customer
  // const [cfaData, setCfaData] = useState<Option[]>([]);

  // const [searchValue, setSearchValue] = useState('');

  // //Code Validation
  // const [validateCode, setValidateCode] = useState({
  //   err: false,
  //   msg: '',
  // });

  // //API for Pincode

  // //API for Segement
  // const [getSegementReq, segementRes] = useLazyGetAllGroupsQuery();
  // // API for CFA
  // const [cfaRequest, cfaResponse] = useLazyGetAllLocationsQuery();
  // // API for Customers
  // const [customerRequest, customerRes] = useLazyGetCustomerListSearchQuery();
  // const selectedPrincipal = useAppSelector(getWorkspaceId);

  // const [validatePriceListReq, validatePriceListRes] =
  //   useLazyValidatePriceListQuery();
  // const loggedInUserType = useGetLoggedInUserType();

  // const isCfaUser = useMemo(
  //   () => loggedInUserType === 'cfa',
  //   [loggedInUserType]
  // );

  // useEffect(() => {
  //   if (priceListData?.code !== '' && !updatePriceList) {
  //     validatePriceListReq({
  //       sellerWorkspaceId: selectedPrincipal,
  //       priceListCode: priceListData?.code,
  //     });
  //   }
  // }, [priceListData?.code]);

  // useEffect(() => {
  //   if (validatePriceListRes.isError) {
  //     const res = validatePriceListRes.error as any;
  //     setValidateCode({
  //       err: res.data.status === 'Failed',
  //       msg: res.data.message,
  //     });
  //   } else if (validatePriceListRes.isSuccess) {
  //     setValidateCode({
  //       err: false,
  //       msg: '',
  //     });
  //   }
  // }, [validatePriceListRes]);

  // //setting the option list for pincode

  // function getUpdatePriceListValue() {
  //   const urlParams = new URLSearchParams(window.location.search);
  //   return urlParams.get('updatePriceList');
  // }

  // // Api call for the CFA and Customer
  // useEffect(() => {
  //   cfaRequest({ workspaceId: selectedPrincipal });
  //   if (!isCfaUser) {
  //     getSegementReq({
  //       sellerWorkspaceId: selectedPrincipal,
  //       customerGroupTypes: ['SEGMENT', 'CUSTOMER_LIFE_CYCLE'],
  //     });
  //   }

  //   if (getUpdatePriceListValue() === 'true') {
  //     onChange('dateSelected', 'activateEndStart');
  //   }
  // }, [isCfaUser]);

  // const cfaIds = priceListData?.cfaValue.map((cfa) => cfa.id);
  // const segment = priceListData?.segmentValue?.map((segment) => segment.name);
  // console.log('cfaIds', cfaIds);

  // // Api call for the customer based on the pincode
  // useEffect(() => {

  //   cfaRequest({ workspaceId: selectedPrincipal, pinCodes: segment });

  // }, [priceListData?.segmentValue]);

  // // Api call for the customer based on the CFA id
  // useEffect(() => {
  //   customerRequest({
  //     workspaceId: selectedPrincipal,
  //     cfaIds: cfaIds || [],
  //     pinCodes: segment || [],
  //   });
  // }, [priceListData?.cfaValue, priceListData?.segmentValue]);

  // // seeting the option list for CFA
  // useEffect(() => {
  //   if (!cfaResponse.isFetching && cfaResponse.isSuccess) {

  //     const options = cfaResponse?.data?.cfas.map((cfa) => {
  //       return {
  //         name: cfa?.supplierName,
  //         id: cfa?.id,
  //       };
  //     });
  //     setCfaData(options);
  //     if (isCfaUser) {
  //       onChange('cfaValue', options);
  //       onChange('cfaIds', options?.map((item) => item?.id) || []);
  //       onChange(
  //         'cfaName',
  //         options.map((cfa) => cfa.name)
  //       );
  //     }
  //   }
  // }, [cfaResponse, isCfaUser]);
  // useEffect(() => {
  //   let timer: NodeJS.Timeout;
  //   if (searchValue.length > 0) {
  //     //@ts-ignore
  //     timer = setTimeout(
  //       () =>
  //         customerRequest({
  //           workspaceId: selectedPrincipal,
  //           searchKey: searchValue,
  //         }),
  //       300
  //     );
  //   } else {
  //     customerRequest({
  //       workspaceId: selectedPrincipal,
  //     });
  //   }
  //   return () => {
  //     if (timer) clearTimeout(timer);
  //   };
  // }, [searchValue]);
  // useEffect(() => {
  //   if (segementRes.isSuccess) {
  //     const getAllCustomerGroups = (
  //       folders: FolderItem[]
  //     ): CustomerGroupListItem[] => {
  //       return folders.flatMap((folder) => {
  //         const currentGroups = folder.customerGroups || [];
  //         const nestedGroups = getAllCustomerGroups(folder?.subFolders || []);
  //         return [...currentGroups, ...nestedGroups];
  //       });
  //     };

  //     const segemets = getAllCustomerGroups(
  //       segementRes?.data?.find((x) => x?.groupType === 'SEGMENT')?.folders ??
  //         []
  //     );

  //     const lifeCycle = getAllCustomerGroups(
  //       segementRes?.data?.find((x) => x?.groupType === 'CUSTOMER_LIFE_CYCLE')
  //         ?.folders ?? []
  //     );

  //     const allCustomerGroups = [...lifeCycle, ...segemets];

  //     setSegmentOptions(
  //       allCustomerGroups?.map((segment) => {
  //         return {
  //           name: segment?.name,
  //           id: segment?.id,
  //         };
  //       })
  //     );

  //   }
  // }, [segementRes]);

  // // seeting the option list for CFA
  // useEffect(() => {
  //   if (customerRes.isSuccess) {
  //     setCustomerOption(
  //       customerRes?.data?.customers?.map((customer) => {
  //         return {
  //           name: customer?.spaceName || customer?.name,
  //           id: customer?.id,
  //         };
  //       })
  //     );
  //   }
  // }, [customerRes]);

  // const currentTheme = useContext(ThemeContext); // theme context
  // const { theme } = currentTheme;

  const endAdornment = (): React.JSX.Element => {
    return (
      <div style={{ ...globalStyles.displayFlex, gap: 4 }}>
        <img src={SHARED_SVGS.InfoGrey} style={{ height: 12, width: 12 }} />
        <GetString
          text={`${priceListData?.name?.length}/${MaxInputName}`}
          fontColor={'#8C8C8C'}
          fontSize="12px"
        />
      </div>
    );
  };

  return (
    <div style={{ gap: 8 }}>
      <div className="content-box">
        <div className="flex-column-gap">
          <div>
            <GetString
              text={Strings.DETAILS}
              fontSize="16px"
              fontStyle="semibold"
            />
            <GetString
              text="Provide key information to identify this price list."
              fontSize="12px"
              fontColor="#595959"
            />
          </div>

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
                  fontFamily: 'Segoe-UI-VF',
                  fontSize: '12px',
                  lineHeight: '12px',
                  margin: '0px',
                  marginTop: '4px',
                },
              }}
            />
          </div>
        </div>
      </div>
      <div className="content-box">
        <div className="flex-column-gap">
          <div>
            <GetString
              text={Strings.ACTIVATE_PRICE_LIST_ON}
              fontSize="16px"
              fontStyle="semibold"
            />
            <GetString
              text="Set the active duration for this price list."
              fontSize="12px"
              fontColor="#595959"
            />
          </div>

          <div className="date">
            <div style={{ display: 'flex', gap: '16px' }}>
              <DatePickers
                label={'Start Date'}
                value={priceListData?.startDate}
                disablePast={true}
                placeholder="Select"
                disabled={false}
                onChange={(val) => onDateChange('startDate', val)}
              />
              <DatePickers
                label={'End Date'}
                value={priceListData?.endDate}
                disablePast={true}
                minDate={
                  priceListData?.startDate
                    ? dayjs(priceListData?.startDate)
                    : null
                }
                disabled={false}
                placeholder="Select"
                onChange={(val) => {
                  onDateChange('endDate', val);
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="content-box">
        <div className="flex-column-gap">
          <div>
            <GetString
              text={Strings.DETAILS}
              fontSize="16px"
              fontStyle="semibold"
            />
            <GetString
              text="Provide key information to identify this price list."
              fontSize="12px"
              fontColor="#595959"
            />
          </div>

          <div className="table-content">
            <CustomHeader
              left={['action']}
              right={['search', 'filter', 'break', 'other']}
              actionJsxElement={
                <MultiInputDropDown
                  title=""
                  placeholder={'Select'}
                  value={[
                    {
                      name: priceListData?.selectedCriteria,
                      id: priceListData?.selectedCriteria,
                    },
                  ]}
                  disabled={false}
                  onSelectValue={(val) => {
                    onChange('selectedCriteria', val);
                  }}
                  options={criteriaOptions}
                />
              }
              heading={{
                text: 'Bulk Upload History',
                fontSize: 16,
              }}
              headingStyle={{
                fontSize: 16,
              }}
              pagination={{
                startRecord: startRecord,
                endRecord: endRecord,
                totalRecords: totalCount,
                setPageNo: (number) => {
                  updatePreferences({ pageNo: number });
                },
                pageNo: pageNo,
                lastPage: Math.ceil(totalCount / pageSize),
                pageSize: pageSize,
                setPageSize: (pageSize) => {
                  updatePreferences({ pageSize, pageNo: 1 });
                },
              }}
              filter={
                priceListData?.selectedCriteria === 'customer'
                  ? {
                      listInputItemOptions: [
                        ListInputItemOptions.cfa,
                        ListInputItemOptions.divisions,
                        // ListInputItemOptions.groups,
                        ListInputItemOptions.customerStatus,
                        ListInputItemOptions.onboardingStatus,
                      ],
                      stringInputItemOptions: [
                        StringInputItemOptions.customerCode,
                        StringInputItemOptions.mobileNumber,
                      ],
                      treeInputItemOptions: [
                        TreeInputItemOptions.threadRoutes,
                        TreeInputItemOptions.threadSegments,
                        TreeInputItemOptions.threadCustomerLifeCycleGroups,
                      ],
                    }
                  : {
                      listInputItemOptions: [
                        ListInputItemOptions.cfaStatus,
                        ListInputItemOptions.states,
                      ],
                    }
              }
              SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
              extraJSXElements={[
                <div
                  className="price-list-criteria-add-button"
                  onClick={() => {}}
                >
                  <img
                    alt="add-circle"
                    src={SHARED_SVGS.AddCircle}
                    width="20px"
                    height="20px"
                    style={{ marginTop: '2px' }}
                  />
                  <GetString
                    text="Select"
                    fontSize="16px"
                    fontColor="#33A7E8"
                    fontStyle="semibold"
                  />
                </div>,
              ]}
            />
            {/* <AllInclusiveTable
                columns={columns}
                data={
                  
                    // ? getCustomerColumnCoumnData()
                    // : getColumnData() || []
                }
                overrideCellWidth={true}
                customStyles={{
                  borderTop: '1px solid #EEEFF2',
                  borderBottom: '1px solid #EEEFF2',
                  backgroundColor: '#fff',
                }}
                wrapperClassName={'fixActionColumn customer-data-table'}
              /> */}
          </div>

          {/* Multiline DropDown  */}
          {/* <div className="multi-drop-down">
            <MultiInputDropDown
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
                // console.log('val: ', val);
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
                <MultiInputDropDown
                  title="Segments"
                  placeholder={
                    _.isEmpty(priceListData?.segmentValue)
                      ? 'Search Segment'
                      : ''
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
            <MultiInputDropDown
              title="Customers Selection"
              placeholder={
                priceListData?.customerValue?.length === 0
                  ? 'Search Customers'
                  : ''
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
                onChange(
                  'customerIds',
                  val?.map((item: Option) => item?.id) || []
                );
                onChange(
                  'customerName',
                  val?.map((item: Option) => item?.name)
                );
              }}
            />
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default PriceListForm;
