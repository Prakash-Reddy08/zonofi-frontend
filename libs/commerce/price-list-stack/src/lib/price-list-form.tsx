import React, { useContext, useEffect, useMemo, useState } from 'react';
import './list.scss';
import {
  AllInclusiveTable,
  CustomFooter,
  EmptyViewNew,
  InputText,
  LightTooltip,
  SHARED_PNGS,
  SHARED_SVGS,
  Strings,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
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
import {
  DualButton,
  GetString,
  ZoCustomerDetails,
  ZoSelect,
} from '@zonofi/zo-components';
import { CustomHeader } from '@zonofi/seller-design-system';
import { usePriceListForm } from './hooks/use-price-list-form';
import { SegmentGroup } from '@zonofi/seller-design-system';
import { SearchSelectCustomersDrawer } from './search-select-customers-drawer';
import { SearchSelectCfaDrawer } from './search-select-cfa-drawer';
import { SarchSelectSegmentDrawer } from './search-select-segments-drawer';
import { PNGS } from '@zonofi/commerce-design-system';

interface Option {
  name: string;
  id: string;
}

const MaxInputName = 40;

interface PriceListFormProps {
  priceListData: PriceListState;
  onChange: (key: string, val: any) => any;
  createPriceList: () => void;
  handleScroll: (e: React.UIEvent<HTMLDivElement, UIEvent>) => void;
  isCriteriaListLoading: boolean;
}

export const PriceListForm: React.FC<PriceListFormProps> = ({
  priceListData,
  onChange,
  createPriceList,
  handleScroll,
  isCriteriaListLoading,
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
    filterFoldersByGroupIds,
    onSearchSelectEnter,
    handleCancelSearch,
  } = usePriceListForm({
    priceListData,
    onChange,
  });

  const getCustomerColumnData = () => {
    return priceListData?.customersData?.map((item, index) => {
      return {
        firmName: {
          title: (
            <ZoCustomerDetails
              customer={{
                id: item?.id,
                companyName:
                  item?.firmName && item?.firmName?.length > 26 ? (
                    <LightTooltip
                      title={item?.firmName ?? '-'}
                      placement="bottom"
                    >
                      <GetString
                        text={
                          item?.firmName?.length > 26
                            ? `${item?.firmName?.slice(0, 26)}...`
                            : (item?.firmName ?? '-')
                        }
                        fontColor="#262626"
                      />
                    </LightTooltip>
                  ) : (
                    (item?.firmName ?? '-')
                  ),
                customerName: item?.customerName || 'N/A',
                mobileNumber: item?.phoneNumber || '+XXXXX XXXXX',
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
                priceListData?.draftCustomerIds?.some((id) => item.id === id)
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
                if (
                  priceListData?.draftCustomerIds?.some((id) => item.id === id)
                ) {
                  onChange(
                    'draftCustomerIds',
                    priceListData?.draftCustomerIds?.filter(
                      (x) => x !== item?.id
                    )
                  );
                } else {
                  onChange('draftCustomerIds', [
                    ...(priceListData?.draftCustomerIds
                      ? priceListData?.draftCustomerIds
                      : []),
                    item?.id,
                  ]);
                }
              }}
              alt=""
            />
          ),
        },
        customerCode:
          item?.customerCode && item?.customerCode?.length > 32 ? (
            <LightTooltip title={item?.customerCode ?? '-'} placement="bottom">
              <GetString
                text={
                  item?.customerCode?.length > 26
                    ? `${item?.customerCode?.slice(0, 26)}...`
                    : (item?.customerCode ?? '-')
                }
                fontColor="#262626"
              />
            </LightTooltip>
          ) : (
            (item?.customerCode ?? '-')
          ),
        action: (
          <img
            src={SHARED_SVGS.TrashIcon}
            alt=""
            style={{
              cursor: 'pointer',
              height: 16,
              width: 16,
            }}
            onClick={() => {
              const newData = priceListData?.customersData?.filter(
                (x) => x?.id !== item?.id
              );
              const newCustomerIds = priceListData?.customerIds?.filter(
                (y) => y !== item?.id
              );
              const newDraftCustomerIds =
                priceListData?.draftCustomerIds?.filter((y) => y !== item?.id);
              onChange('customersData', newData);
              onChange('draftCustomerData', newData);
              onChange('customerIds', newCustomerIds);
              onChange('draftCustomerIds', newDraftCustomerIds);
            }}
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
                id: item?.cfaId,
                companyName:
                  item?.cfaName && item?.cfaName.length > 26 ? (
                    <LightTooltip
                      title={item?.cfaName ?? '-'}
                      placement="bottom"
                    >
                      <GetString
                        text={
                          item?.cfaName?.length > 26
                            ? `${item?.cfaName?.slice(0, 26)}...`
                            : (item?.cfaName ?? '-')
                        }
                        fontColor="#262626"
                      />
                    </LightTooltip>
                  ) : (
                    (item?.cfaName ?? '-')
                  ),
                customerName: item?.cfaCode || 'N/A',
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
                priceListData?.draftCfaIds?.some((id) => item.cfaId === id)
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
                priceListData?.draftCfaIds?.some((id) => item.cfaId === id)
                  ? onChange(
                      'draftCfaIds',
                      priceListData?.draftCfaIds?.filter(
                        (x) => x !== item?.cfaId
                      )
                    )
                  : onChange('draftCfaIds', [
                      ...(priceListData?.draftCfaIds
                        ? priceListData?.draftCfaIds
                        : []),
                      item?.cfaId,
                    ]);
              }}
              alt=""
            />
          ),
        },
        mobileNo: item?.mobile ? `+${item?.mobile}` : '-',
        cityAndState: item?.city,
        pincode: item?.pinCode ?? '-',
        action: (
          <img
            src={SHARED_SVGS.TrashIcon}
            alt=""
            style={{
              cursor: 'pointer',
              height: 16,
              width: 16,
            }}
            onClick={() => {
              const newData = priceListData?.cfaData?.filter(
                (x) => x?.cfaId !== item?.cfaId
              );
              const newCfaIds = priceListData?.cfaIds?.filter(
                (y) => y !== item?.cfaId
              );
              const newDraftCfaIds = priceListData?.draftCfaIds?.filter(
                (y) => y !== item?.cfaId
              );
              onChange('cfaData', newData);
              onChange('draftCfaData', newData);
              onChange('cfaIds', newCfaIds);
              onChange('draftCfaIds', newDraftCfaIds);
            }}
          />
        ),
      };
    });
  };

  const endAdornment = (): React.JSX.Element => {
    return (
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
          gap: 4,
          width: 90,
        }}
      >
        <img src={SHARED_SVGS.InfoGrey} style={{ height: 12, width: 12 }} />
        <GetString
          text={`${priceListData?.name?.length}/${MaxInputName}`}
          fontColor={'#8C8C8C'}
          fontSize="12px"
        />
      </div>
    );
  };

  const getUniqueByKey = <T, K extends keyof T>(arr: T[], key: K): T[] =>
    Array.from(new Map(arr.map((item) => [item[key], item])).values());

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

  const renderAddButton = () => {
    return (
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
      </div>
    );
  };

  const draftKey =
    priceListData?.selectedCriteria === 'customer'
      ? 'draftCustomerIds'
      : priceListData?.selectedCriteria === 'cfa'
        ? 'draftCfaIds'
        : 'draftSegmentIds';
  const activeKey =
    priceListData?.selectedCriteria === 'customer'
      ? 'customerIds'
      : priceListData?.selectedCriteria === 'cfa'
        ? 'cfaIds'
        : 'segmentIds';

  return (
    <div
      style={{
        gap: 8,
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
        overflow: 'scroll',
        scrollbarWidth: 'none',
        height: '100%',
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
          <GetString text={'Criteria'} fontSize="16px" fontStyle="semibold" />
          <GetString
            text="Apply the price list to specific customers, selected Carrying & Forwarding Agents (CFAs), or defined customer segments."
            fontSize="12px"
            fontColor="#595959"
            style={{ ...globalStyles.mB16 }}
          />
        </div>

        <div className="table-content">
          <div
            style={{
              ...globalStyles.pL8,
              ...globalStyles.pR8,
              borderBottom: '1px solid #D9D9D9',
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
              extraJSXElements={[renderAddButton()]}
            />
          </div>

          {priceListData?.selectedCriteria === 'segment' ? (
            priceListData?.segmentsData &&
            priceListData?.segmentsData?.length > 0 ? (
              <div style={{ margin: 16 }}>
                <SegmentGroup
                  folders={priceListData?.segmentsData ?? []}
                  selectedChannelIds={priceListData?.draftSegmentIds ?? []}
                  toggleChecked={(id, select) => {
                    if (priceListData?.draftSegmentIds?.includes(id)) {
                      onChange(
                        'draftSegmentIds',
                        priceListData?.draftSegmentIds?.filter((x) => x !== id)
                      );
                    } else {
                      onChange('draftSegmentIds', [
                        ...(priceListData?.draftSegmentIds
                          ? priceListData?.draftSegmentIds
                          : []),
                        id,
                      ]);
                    }
                  }}
                />
              </div>
            ) : (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoSegmentChart}
                heading={'Choose Segments for Pricelist'}
                text={'Search Segments and add to the pricelist'}
                textContainerStyles={{
                  width: '380px',
                }}
                headerStyles={{ fontSize: 16 }}
                contentStyles={{ fontSize: 12 }}
                button={renderAddButton()}
              />
            )
          ) : priceListData?.selectedCriteria === 'customer' &&
            priceListData?.customersData?.length === 0 ? (
            <EmptyViewNew
              imageUrl={PNGS.AddMemberImage}
              heading={'Choose customers for Pricelist'}
              text={'Search customers and add to the pricelist'}
              textContainerStyles={{
                width: '380px',
              }}
              headerStyles={{ fontSize: 16 }}
              contentStyles={{ fontSize: 12 }}
              button={renderAddButton()}
            />
          ) : priceListData?.selectedCriteria === 'cfa' &&
            priceListData?.cfaData?.length === 0 ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.cfaLocationIcon}
              heading={'Choose CFAs for Pricelist'}
              text={'Search CFAs and add to the pricelist'}
              textContainerStyles={{
                width: '380px',
              }}
              headerStyles={{ fontSize: 16 }}
              contentStyles={{ fontSize: 12 }}
              button={renderAddButton()}
            />
          ) : (
            <>
              {isCriteriaListLoading ? (
                <TableSkeleton columnCount={3} />
              ) : (
                <AllInclusiveTable
                  columns={
                    priceListData?.selectedCriteria === 'customer'
                      ? customerColumns
                      : cfaColumns
                  }
                  onScrollList={handleScroll}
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
            </>
          )}
        </div>

        {priceListData?.[draftKey]?.length > 0 && (
          <CustomFooter
            customInnerStyles={{
              paddingLeft: 16,
              paddingRight: 16,
              paddingTop: 8,
              paddingBottom: 8,
            }}
            marginLeft="0px"
            customStyles={{ position: 'absolute', bottom: 0, left: 0 }}
            // position=''
            left={
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <GetString
                  text={`${priceListData?.[draftKey]?.length} ${priceListData?.selectedCriteria}s Selected`}
                  fontColor="#FFFFFF"
                  fontSize="14px"
                  fontStyle="regular"
                  style={{ marginRight: 6 }}
                />
                <div
                  onClick={() => {
                    onChange(draftKey, []);
                  }}
                  style={{ cursor: 'ponter' }}
                >
                  <GetString
                    text={'Clear Selection'}
                    fontColor="#DD360C"
                    fontSize="14px"
                    fontStyle="regular"
                    style={{
                      cursor: 'pointer',
                    }}
                  />
                </div>
              </div>
            }
            right={
              <div className="custom-footer-container">
                <DualButton
                  primary={{
                    text: `${
                      priceListData?.[draftKey]?.length ===
                      priceListData?.[activeKey]?.length
                        ? ' Remove All'
                        : ' Remove'
                    }`,
                    styles: { fontWeight: '600', ...globalStyles.mR42 },
                    onClick: () => {
                      const remainIds = priceListData?.[activeKey]?.filter(
                        (x) => !priceListData?.[draftKey]?.includes(x)
                      );
                      if (priceListData?.selectedCriteria === 'segment') {
                        const filteredData = filterFoldersByGroupIds(
                          priceListData?.segmentsData,
                          remainIds
                        );
                        onChange('segmentsData', filteredData);
                      } else if (
                        priceListData?.selectedCriteria === 'customer'
                      ) {
                        const newData = priceListData?.customersData?.filter(
                          (x) =>
                            !priceListData?.draftCustomerIds?.includes(x?.id)
                        );
                        onChange('customersData', newData);
                        onChange('draftCustomerData', newData);
                      } else {
                        const newData = priceListData?.cfaData?.filter(
                          (x) => !priceListData?.draftCfaIds?.includes(x?.cfaId)
                        );
                        onChange('cfaData', newData);
                        onChange('draftCfaData', newData);
                      }
                      onChange(draftKey, []);
                      onChange(activeKey, remainIds);
                    },
                    disabled: false,
                    backgroundColor: '#DD360C',
                    width: '122px',
                    fontColor: 'white',
                    border: '1px solid #DD360C',
                    borderRadius: '4px',
                    height: '44px',
                    icon: (
                      <SHARED_SVGS.MinusComponent
                        color={'white'}
                        height={20}
                        width={20}
                      />
                    ),
                  }}
                />
              </div>
            }
          />
        )}
      </div>

      {openAddCriteriaDrawer &&
        priceListData?.selectedCriteria === 'customer' && (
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
              const allData = [
                ...priceListData?.customersData,
                ...priceListData?.draftCustomerData,
              ];
              const uniqueCustomerData = getUniqueByKey(allData, 'id');
              onChange('customersData', uniqueCustomerData);
              // createPriceList();
              setOpenAddCriteriaDrawer(false);
            }}
            isMappingLoading={false}
            onSearchSelectEnter={onSearchSelectEnter}
            handleSearchSelectCancelSearch={handleCancelSearch}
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
          startRecord={criteriaData?.cfaData?.startRecord}
          endRecord={criteriaData?.cfaData?.endRecord}
          totalCount={criteriaData?.cfaData?.totalCount}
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
            const allData = [
              ...priceListData?.cfaData,
              ...priceListData?.draftCfaData,
            ];
            const uniqueCfaData = getUniqueByKey(allData, 'cfaId');
            onChange('cfaData', uniqueCfaData);
            // createPriceList();
            setOpenAddCriteriaDrawer(false);
          }}
          isMappingLoading={false}
          onSearchSelectEnter={onSearchSelectEnter}
          handleSearchSelectCancelSearch={handleCancelSearch}
          priceListData={priceListData}
        />
      )}

      {openAddCriteriaDrawer &&
        priceListData?.selectedCriteria === 'segment' && (
          <SarchSelectSegmentDrawer
            drawerOpen={openAddCriteriaDrawer}
            onClose={() => {
              setOpenAddCriteriaDrawer(false);
            }}
            priceListData={priceListData}
            onChange={onChange}
            segmentData={criteriaData?.segmentData}
            searchAddSegments={() => {
              const filteredData = filterFoldersByGroupIds(
                criteriaData?.segmentData?.data,
                priceListData?.segmentIds
              );

              onChange('segmentsData', filteredData);
              setOpenAddCriteriaDrawer(false);
            }}
            isMappingLoading={false}
          />
        )}
    </div>
  );
};

export default PriceListForm;
