import React, { useContext, useEffect, useMemo, useState } from 'react';
import './list.scss';
import {
  AllInclusiveTable,
  InputText,
  LightTooltip,
  SHARED_SVGS,
  Strings,
  globalStyles,
} from '@zonofi/shared';
import { MultiInputDropDown } from './multi-input-drop-down';
import DatePickers from './date-picker';
import dayjs from 'dayjs';
import {
  PriceListState,
  ListInputItemOptions,
  StringInputItemOptions,
  TreeInputItemOptions,
  SiftScreenEnum,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { GetString, ZoCustomerDetails, ZoSelect } from '@zonofi/zo-components';
import { CustomHeader } from '@zonofi/seller-design-system';
import { usePriceListForm } from './hooks/use-price-list-form';
import { SegmentGroup } from '@zonofi/seller-design-system';
import { SearchSelectCustomersDrawer } from './search-select-customers-drawer';
import { SearchSelectCfaDrawer } from './search-select-cfa-drawer';
import { SarchSelectSegmentDrawer } from './search-select-segments';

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
    openAddCriteriaDrawer,
    validateCode,
    criteriaOptions,
    pageSize,
    pageNo,
    customerColumns,
    cfaColumns,
    draftCustomerColumns,
    draftCfaColumns,
  } = usePriceListForm({
    priceListData,
    onChange,
  });

  const getCustomerColumnData = () => {
    return priceListData?.customersData?.map((item, index) => {
      const address = item?.address
        ? JSON.parse(item?.address)?.address1 ||
          JSON.parse(item?.address)?.address2 ||
          '-'
        : '-';
      return {
        firmName: {
          title: (
            <ZoCustomerDetails
              customer={{
                id: item?.id,
                companyName:
                  item?.companyName && item?.companyName?.length > 26 ? (
                    <LightTooltip
                      title={item?.companyName ?? '-'}
                      placement="bottom"
                    >
                      <GetString
                        text={
                          item?.companyName?.length > 26
                            ? `${item?.companyName?.slice(0, 26)}...`
                            : item?.companyName ?? '-'
                        }
                        fontColor="#262626"
                      />
                    </LightTooltip>
                  ) : (
                    item?.companyName ?? '-'
                  ),
                customerName: item?.name || 'N/A',
                mobileNumber: item?.phone || '+91 XXXXX XXXXX',
                address:
                  address && address?.length > 26 ? (
                    <LightTooltip title={address ?? '-'} placement="bottom">
                      <GetString
                        text={
                          address?.length > 26
                            ? `${address?.slice(0, 26)}...`
                            : address ?? '-'
                        }
                        fontColor="#262626"
                      />
                    </LightTooltip>
                  ) : (
                    address ?? '-'
                  ),
                invitationNotSent: item?.status === 'N' ?? false,
                invitationSent: item?.status === 'P' ?? false,
                newEntry: item?.status === 'M' ?? false,
                isLocked: item?.isActive === 0,
              }}
              index={index}
              onClick={() => {}}
            />
          ),
          image: (
            <img
              src={
                priceListData?.customerIds?.some((id) => item.inviteId === id)
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.UncheckedBox
              }
              width={'15px'}
              height={'15px'}
              style={{
                paddingLeft: '4px',
                paddingRight: '12px',
                cursor: 'pointer',
              }}
              onClick={() => {
                priceListData?.customerIds?.some((id) => item.inviteId === id)
                  ? onChange(
                      'customerIds',
                      priceListData?.customerIds?.filter(
                        (x) => x !== item?.inviteId
                      )
                    )
                  : onChange('customerIds', [
                      ...(priceListData?.customerIds
                        ? priceListData?.customerIds
                        : []),
                      item?.inviteId,
                    ]);
              }}
            />
          ),
        },
        address: item?.address || 'Address not available',
        action: (
          <img
            src={SHARED_SVGS.TrashIcon}
            alt=""
            style={{
              cursor: 'pointer',
            }}
            onClick={() => {}}
          />
        ),
      };
    });
  };

  const getCfaColumnData = () => {
    return priceListData?.cfaData?.map((item, index) => {
      return {
        cfaName: {
          title: (
            <ZoCustomerDetails
              customer={{
                id: item?.id,
                companyName:
                  item?.supplierName && item?.supplierName.length > 26 ? (
                    <LightTooltip
                      title={item?.supplierName ?? '-'}
                      placement="bottom"
                    >
                      <GetString
                        text={
                          item?.supplierName?.length > 26
                            ? `${item?.supplierName?.slice(0, 26)}...`
                            : item?.supplierName ?? '-'
                        }
                        fontColor="#262626"
                      />
                    </LightTooltip>
                  ) : (
                    item?.supplierName ?? '-'
                  ),
                customerName: item?.fulfillmentLocationCode || 'N/A',
                mobileNumber: '',
                address: '',
                invitationNotSent: false,
                invitationSent: false,
                newEntry: false,
                isLocked: false,
              }}
              index={index}
              onClick={() => {}}
            />
          ),
          image: (
            <img
              src={
                priceListData?.cfaIds?.some((id) => item.id === id)
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.UncheckedBox
              }
              width={'15px'}
              height={'15px'}
              style={{
                paddingLeft: '4px',
                paddingRight: '12px',
                cursor: 'pointer',
              }}
              onClick={() => {
                priceListData?.cfaIds?.some((id) => item.id === id)
                  ? onChange(
                      'cfaIds',
                      priceListData?.cfaIds?.filter((x) => x !== item?.id)
                    )
                  : onChange('cfaIds', [
                      ...(priceListData?.cfaIds ? priceListData?.cfaIds : []),
                      item?.id,
                    ]);
              }}
            />
          ),
        },
        mobileNo: item?.phone ?? '-',
        cityAndState: item?.city,
        pincode: item?.postalCode ?? '-',
        action: (
          <img
            src={SHARED_SVGS.TrashIcon}
            alt=""
            style={{
              cursor: 'pointer',
            }}
            onClick={() => {}}
          />
        ),
      };
    });
  };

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

  const startEdornment = (): React.JSX.Element => {
    const Icon = criteriaOptions?.find(
      (x) => x?.id === priceListData?.selectedCriteria
    )?.icon;
    return typeof Icon === 'string' ? (
      <img src={Icon} alt="" width={20} height={20} />
    ) : Icon ? (
      <Icon width={20} height={20} />
    ) : (
      <div></div>
    );
  };

  return (
    <div
      style={{
        gap: 8,
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
      }}
    >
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

      <div
        className="content-box"
        style={{
          overflow: 'hidden',
          minHeight: '-webkit-fill-available',
          gap: 8,
        }}
      >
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
          <div
            style={{
              ...globalStyles.pL8,
              ...globalStyles.pR8,
            }}
          >
            <CustomHeader
              left={['action']}
              right={['search', 'filter', 'break', 'other']}
              actionJsxElement={
                <ZoSelect
                  title=""
                  options={criteriaOptions?.map((x) => ({
                    label: x?.name ?? '',
                    value: x?.name ?? '',
                    icon: x?.icon,
                  }))}
                  required={true}
                  // showAvatar={true}
                  value={
                    criteriaOptions?.find(
                      (x) => x?.id === priceListData?.selectedCriteria
                    )?.name
                  }
                  startAdornment={startEdornment()}
                  onSelectValue={(value) => {
                    const findSelectedId = criteriaOptions?.find(
                      (eachTeam) => eachTeam?.name === value
                    )?.id;
                    onChange('selectedCriteria', findSelectedId);
                  }}
                  customZoContainerStyle={{
                    width: '349px',
                  }}
                  placeholder={'Select'}
                  disabled={false}
                  customMenuStyles={{ maxHeight: '400px' }}
                />
              }
              heading={{
                text: 'Bulk Upload History',
                fontSize: 16,
              }}
              headingStyle={{
                fontSize: 16,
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
                  onClick={() => {
                    setOpenAddCriteriaDrawer(true);
                  }}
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
          </div>

          {priceListData?.selectedCriteria === 'segment' ? (
            <SegmentGroup
              folders={criteriaData?.segmentData?.data}
              selectedChannelIds={priceListData?.segmentIds}
              toggleChecked={(id, select) => {
                if (priceListData?.segmentIds?.includes(id)) {
                  onChange(
                    'segmentIds',
                    priceListData?.segmentIds?.filter((x) => x !== id)
                  );
                } else {
                  onChange('segmentIds', [
                    ...(priceListData?.segmentIds
                      ? priceListData?.segmentIds
                      : []),
                    id,
                  ]);
                }
              }}
            />
          ) : (
            <AllInclusiveTable
              columns={
                priceListData?.selectedCriteria === 'customer'
                  ? customerColumns
                  : cfaColumns
              }
              data={
                priceListData?.selectedCriteria === 'customer'
                  ? getCustomerColumnData()
                  : getCfaColumnData()
              }
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
                backgroundColor: '#fff',
              }}
              wrapperClassName={'fixActionColumn customer-data-table'}
            />
          )}
        </div>
      </div>

      {openAddCriteriaDrawer && priceListData?.selectedCriteria === 'customer' && (
        <SearchSelectCustomersDrawer
          drawerOpen={openAddCriteriaDrawer}
          onClose={() => {
            setOpenAddCriteriaDrawer(false);
          }}
          columns={draftCustomerColumns}
          customerData={criteriaData?.customerData}
          setPageNo={(number) => {
            updatePreferences({ pageNo: number });
          }}
          pageNo={pageNo}
          pageSize={pageSize}
          setPageSize={(pageSize) => {
            updatePreferences({ pageSize, pageNo: 1 });
          }}
          onChange={onChange}
          searchAddCustomers={() => {
            onChange('customersData', priceListData?.draftCustomerData);
          }}
          isMappingLoading={false}
          onSearchSelectEnter={() => {}}
          handleSearchSelectCancelSearch={() => {}}
          priceListData={priceListData}
          startRecord={startRecord}
          endRecord={endRecord}
          totalCount={totalCount}
        />
      )}
      {openAddCriteriaDrawer && priceListData?.selectedCriteria === 'cfa' && (
        <SearchSelectCfaDrawer
          drawerOpen={openAddCriteriaDrawer}
          onClose={() => {
            setOpenAddCriteriaDrawer(false);
          }}
          columns={draftCfaColumns}
          cfaData={criteriaData?.cfaData}
          startRecord={0}
          endRecord={0}
          totalCount={0}
          setPageNo={(number) => {
            updatePreferences({ pageNo: number });
          }}
          pageNo={pageNo}
          pageSize={pageSize}
          setPageSize={(pageSize) => {
            updatePreferences({ pageSize, pageNo: 1 });
          }}
          onChange={onChange}
          searchAddCfa={() => {
            onChange('cfaData', priceListData?.draftCfaData);
          }}
          isMappingLoading={false}
          onSearchSelectEnter={() => {}}
          handleSearchSelectCancelSearch={() => {}}
          priceListData={priceListData}
        />
      )}

      {openAddCriteriaDrawer && priceListData?.selectedCriteria === 'segment' && (
        <SarchSelectSegmentDrawer
          drawerOpen={openAddCriteriaDrawer}
          onClose={() => {
            setOpenAddCriteriaDrawer(false);
          }}
          priceListData={priceListData}
          onChange={onChange}
          segmentData={criteriaData?.segmentData}
          searchAddSegments={() => {}}
          isMappingLoading={false}
        />
      )}
    </div>
  );
};

export default PriceListForm;
