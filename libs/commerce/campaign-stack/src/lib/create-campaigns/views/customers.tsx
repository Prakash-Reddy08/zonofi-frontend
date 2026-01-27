import {
  AppliedSmartFilterView,
  CustomHeader,
  MultiToast,
  SelectItemTag,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Avatar,
  CustomFooter,
  CustomSvg,
  HoverToolTip,
  Hoverable,
  SHARED_SVGS,
  TableSkeleton,
  TexWithTruncate,
  Tooltip,
  globalStyles,
} from '@zonofi/shared';
import Popup from 'reactjs-popup';
import Switch from 'react-js-switch';
import React from 'react';
import { useCustomersList } from '../hooks/useCustomersList';
import { DualButton, GetString, ZoButton } from '@zonofi/zo-components';
import { ZoDateTimePicker } from '@zonofi/zo-components';
import {
  clearAppliedFilter,
  dispatch,
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  TreeInputItemOptions,
  CampaignCustomer,
  CampaignDataProps,
} from '@zonofi/seller-rtk-store';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { CreateCampaignEmptyCustomers } from './create-campaign-empty-customers';
import { SearchSelectCustomersDrawer } from './search-select-customers-drawer';
import _ from 'lodash';
import { Chips, ChipsListItem } from '../components/chips';
import { SVGS } from '@zonofi/commerce-design-system';
import { DetailsDrawerData } from '../../campaign-detail/hooks/useCampaignDetail';

interface CustomersListProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  setOpenCustomersDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openCustomersDrawer: boolean;
  openCustomerUploadDrawer: boolean;
  setOpenCustomerUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  addCustomerSuccess: (newIds: any) => void;
  draftCampaignId?: string;
  detailsDrawerData?: DetailsDrawerData;
  setDetailsDrawerData?: React.Dispatch<
    React.SetStateAction<DetailsDrawerData>
  >;
  onCloseDrawer?: () => void;
}

export const CustomersList: React.FC<CustomersListProps> = ({
  campaignData,
  onChange,
  setOpenCustomerUploadDrawer,
  openCustomerUploadDrawer,
  setOpenCustomersDrawer,
  openCustomersDrawer,
  addCustomerSuccess,
  draftCampaignId,
  detailsDrawerData,
  setDetailsDrawerData,
  onCloseDrawer,
}) => {
  const closeDetailsDrawer = () => {
    if (detailsDrawerData?.openCustomersDrawer) {
      setDetailsDrawerData &&
        setDetailsDrawerData((prevState) => ({
          ...prevState,
          openCustomersDrawer: false,
        }));
      onCloseDrawer && onCloseDrawer();
    }
  };

  const {
    customersIds,
    draftCustomerIds,
    assignedCustomerIds,
    assignedParsedCustomerIds,
  } = campaignData;
  const {
    columns,
    parsedColumns,
    customersListResponse,
    pageNo,
    pageSize,
    getStatus,
    setPageNo,
    setPageSize,
    searchAddCustomers,
    isMappingLoading,
    customersData,
    campaignCustomersResponse,
    handleKeyEnter,
    removeCustomer,
    searchAddPageSize,
    setSearchAddPageSize,
    searchAddPageNo,
    setSearchAddPageNo,
    actionToastData,
    onSearchSelectEnter,
    handleCancelSearch,
    handleSearchSelectCancelSearch,
    isCampaignCustomersLoading,
    isSearchAddCustomersLoading,
    selectedAllCustomers,
    onClearSelection,
    parsedSelectedCustomers,
    updateIntoSelectedPage,
    setPopup,
    popup,
    scheduleNow,
    setScheduleNow,
  } = useCustomersList({
    campaignData,
    onChange,
    addCustomerSuccess,
    setOpenCustomersDrawer,
    openCustomersDrawer,
    openCustomerUploadDrawer,
    draftCampaignId,
    closeDetailsDrawer,
  });

  React.useEffect(() => {
    dispatch(clearAppliedFilter());
  }, []);

  const getCustomerData = (customerList: CampaignCustomer[]) => {
    return customerList?.map((item, index) => {
      const segmentsChips: ChipsListItem[] =
        item?.customerChannels && item?.customerChannels.length > 0
          ? item.customerChannels
              ?.filter((i) => i.folderType === 'SEGMENT')
              .map((segment) => ({
                backgroundColor: '#F5F5F5',
                color: '#000',
                text: segment.channelName,
              }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];
      const routesChips: ChipsListItem[] =
        item?.customerChannels && item?.customerChannels.length > 0
          ? item.customerChannels
              ?.filter((i) => i.folderType === 'ROUTE')
              .map((route) => ({
                backgroundColor: '#F5F5F5',
                color: '#000',
                text: route.channelName,
              }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];
      return {
        firmName: {
          title: (
            <div className="campaign-customer-list-avatar-name">
              <Avatar size={32} title={item.firmName} cfa={true} />
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
              >
                <GetString
                  text={item.firmName || 'NA'}
                  fontColor="#32A7E8"
                  style={{ cursor: 'pointer' }}
                />
                <GetString
                  text={`${item.firstName} | ${
                    item.phoneNumber ? `+${item.phoneNumber}` : ''
                  }`}
                  fontColor="#595959"
                  fontSize="12px"
                />
              </div>
            </div>
          ),
          image: (
            <img
              src={
                parsedSelectedCustomers
                  ? SVGS?.Checked
                  : assignedParsedCustomerIds?.includes(item.inviteId)
                    ? SVGS.Checked
                    : SVGS.DefaultCheck
              }
              width={'15px'}
              height={'15px'}
              style={{
                paddingLeft: '4px',
                paddingRight: '12px',
                cursor: 'pointer',
              }}
              onClick={() => {
                if (parsedSelectedCustomers) {
                  updateIntoSelectedPage(item?.inviteId);
                } else {
                  assignedParsedCustomerIds?.some((id) => item.inviteId === id)
                    ? onChange(
                        'assignedParsedCustomerIds',
                        assignedParsedCustomerIds?.filter(
                          (x) => x !== item?.inviteId
                        )
                      )
                    : onChange('assignedParsedCustomerIds', [
                        ...(assignedParsedCustomerIds
                          ? assignedParsedCustomerIds
                          : []),
                        item?.inviteId,
                      ]);
                }
              }}
            />
          ),
        },
        segments:
          segmentsChips.length > 0 ? <Chips tags={segmentsChips} /> : '-',

        routes: routesChips.length > 0 ? <Chips tags={routesChips} /> : '-',
        sendAt: (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              gap: '4px',
            }}
          >
            <ZoDateTimePicker
              title={''}
              label={''}
              error={false}
              onChange={(val) => {
                const newData =
                  campaignData?.customerLevelCampaignFrequency?.map((x) => {
                    if (x?.inviteId === item?.inviteId) {
                      return { ...x, startDate: val };
                    } else {
                      return x;
                    }
                  }) ?? [];
                onChange('customerLevelCampaignFrequency', newData);
              }}
              containerFieldProps={{
                backgroundColor: '#fff',
              }}
              value={
                campaignData?.customerLevelCampaignFrequency?.find(
                  (x) => x?.inviteId === item?.inviteId
                )?.startDate ?? ''
              }
              placeholder="Select"
              disablePast={true}
              isRequired
              inputFieldProps={{ padding: '8px 10px' }}
              dateFeildStyleProps={{ padding: '8px 10px' }}
            />
            <div style={{ width: 1, height: 12, background: '#D9D9D9' }} />
            <HoverToolTip
              icon={
                <Hoverable>
                  {(hovered) => (
                    <CustomSvg
                      svg={SHARED_SVGS.CalendarIconComponent}
                      colors={{
                        fill: hovered ? '#32A7E8' : '#262626',
                      }}
                    />
                  )}
                </Hoverable>
              }
              bgColor={'#595959'}
              color={'#fff'}
              content={'Schedule Recurrence'}
            />
          </div>
        ),
        action: (
          <div
            style={{ cursor: 'pointer' }}
            onClick={() => {
              removeCustomer([item?.inviteId]);
            }}
          >
            <SHARED_SVGS.DeleteIcon color="#DD360C" height={20} width={20} />
          </div>
        ),
      };
    });
  };

  const renderCustomerLevelSchedulingComponent = () => {
    return (
      <Popup
        trigger={
          <div
            style={{
              ...globalStyles.p2,
              ...globalStyles.borderRd4,
              background:
                'linear-gradient(to right, #32A7E8, #8C3CFF, #0067FF)',
            }}
          >
            <div
              style={{
                height: 32,
                width: 229,
                padding: '6px 12px',
                backgroundColor: '#fff',
                gap: '8px',
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcSpaceBetn,
              }}
            >
              <GetString text="Schedule Campaign" fontSize="14px" />
              <Switch
                value={campaignData?.scheduleCustomerLevel}
                backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                color={
                  campaignData?.scheduleCustomerLevel ? '#FFFFFF' : '#8C8C8C'
                }
                size={34}
                onChange={() => {
                  if (campaignData?.scheduleCustomerLevel) {
                    onChange('scheduleCustomerLevel', false);
                  }
                  setPopup(!popup);
                }}
              />
            </div>
          </div>
        }
        on={[]}
        position={['bottom center', 'bottom right', 'bottom left']}
        closeOnDocumentClick={false}
        contentStyle={{
          zIndex: 99999,
          maxWidth: 315,
        }}
        arrowStyle={{
          color: '#132C45',
        }}
        keepTooltipInside={false}
        arrow
        open={popup}
        offsetY={8}
        disabled={false}
      >
        {!scheduleNow ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
              ...globalStyles.borderRd6,
              width: 315,
            }}
          >
            <img
              src={
                'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/customer-level.png'
              }
              style={{ width: 315 }}
            />
            <div
              style={{
                ...globalStyles.p16,
                backgroundColor: '#132C45',
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
                gap: '12px',
              }}
            >
              <GetString
                fontColor="#fff"
                text={'Customer-Level Scheduling Available'}
                fontStyle="semibold"
              />
              <GetString
                text={
                  'Send this campaign at different times for each customer —turn this on to schedule here, or keep it off to use the campaign level schedule in settings step.'
                }
                fontColor="#fff"
                fontSize="12px"
              />
              <div
                style={{
                  ...globalStyles.flexRow,
                  ...globalStyles.flexRowAlCenterJcSpaceBetn,
                  width: '100%',
                }}
              >
                <GetString
                  fontColor="#fff"
                  text={'Ok, Got it'}
                  fontStyle="semibold"
                  style={{ margin: '6px 12px', cursor: 'pointer' }}
                />
                <ZoButton
                  variant="primary"
                  label="Scheduling Now"
                  style={{ width: 140 }}
                  onClick={() => {
                    setScheduleNow(true);
                  }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              ...globalStyles.p16,
              backgroundColor: '#132C45',
              height: 192,
              ...globalStyles.flexRow,
              ...globalStyles.flexColumnJcSpaceBetn,
            }}
          >
            <div>
              <GetString
                fontColor="#fff"
                text={'When will this campaign be sent?'}
                fontStyle="semibold"
              />
              <GetString
                text={
                  'Select the date and time to trigger campaign to customers instantly'
                }
                fontColor="#fff"
                fontSize="12px"
              />
            </div>
            <ZoDateTimePicker
              title={''}
              label={''}
              error={false}
              onChange={(val) => {
                onChange('startDate', val);
              }}
              containerFieldProps={{
                backgroundColor: '#fff',
              }}
              value={campaignData?.startDate ?? ''}
              placeholder="Select"
              disablePast={true}
              isRequired
              inputFieldProps={{ padding: '8px 10px' }}
              dateFeildStyleProps={{ padding: '8px 10px' }}
            />

            <div
              style={{
                ...globalStyles.flexRow,
                ...globalStyles.flexRowAlCenterJcFlexEnd,
              }}
            >
              <ZoButton
                variant="primary"
                label="Turn On Customer-Level"
                style={{ width: 190 }}
                onClick={() => {
                  setPopup(false);
                  onChange('scheduleCustomerLevel', true);
                }}
              />
            </div>
          </div>
        )}
      </Popup>
    );
  };

  return (
    <>
      {detailsDrawerData?.openCustomersDrawer ||
      detailsDrawerData?.openProductsDrawer ||
      detailsDrawerData?.openCustomerUploadDrawer ? null : (
        <div className="campaign-products-list">
          <CustomHeader
            left={['heading']}
            right={
              customersData?.length === 0 || _.isUndefined(customersData)
                ? []
                : ['search', 'pagination', 'break', 'other', 'action']
            }
            heading={{
              text: `${
                campaignCustomersResponse?.data?.data?.totalItems ?? 0
              } Customers Added`,
              fontSize: 16,
            }}
            customHeight={64}
            actionJsxElement={renderCustomerLevelSchedulingComponent()}
            pagination={{
              startRecord:
                campaignCustomersResponse?.data?.data?.startRecord ?? 0,
              endRecord: campaignCustomersResponse?.data?.data?.endRecord ?? 0,
              totalRecords:
                campaignCustomersResponse?.data?.data?.totalItems ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                (campaignCustomersResponse?.data?.data?.totalItems || 0) /
                  pageSize
              ),
              setPageSize: setPageSize,
              pageSize: pageSize,
            }}
            SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
            search={{
              handleKeyEnter: handleKeyEnter,
              searchData:
                campaignCustomersResponse?.data?.data?.customers ?? [],
              searchActiveScreen: 'addCampaignCustomers',
              placeholderText: 'Search by Firm Name',
              showEnterIcon: true,
              onCancelSearch: handleCancelSearch,
            }}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.divisions,
                // ListInputItemOptions.groups,
                ListInputItemOptions.customerStatus,
                ListInputItemOptions.onboardingStatus,
              ],
              treeInputItemOptions: [
                TreeInputItemOptions.threadRoutes,
                TreeInputItemOptions.threadSegments,
              ],
              stringInputItemOptions: [
                StringInputItemOptions.customerCode,
                StringInputItemOptions.mobileNumber,
              ],
            }}
            extraJSXElements={[
              <div style={{ ...globalStyles.mR16 }}>
                <CreateCampaignDropdown
                  setOpenUploadDrawer={setOpenCustomerUploadDrawer}
                  selectAndSearchClick={() => {
                    setOpenCustomersDrawer(true);
                    onChange('assignedParsedCustomerIds', []);
                  }}
                  type={'Customer'}
                />
              </div>,
            ]}
          />
          <span style={{ marginBottom: '12px' }}>
            {((campaignData?.assignedParsedCustomerIds?.length ?? 0) > 0 ||
              parsedSelectedCustomers) && (
              <SelectItemTag
                totalCount={
                  campaignCustomersResponse?.data?.data?.totalItems ?? 0
                }
                count={campaignData?.assignedParsedCustomerIds?.length ?? 0}
                text={
                  parsedSelectedCustomers
                    ? 'customers are selected.'
                    : 'customer on this page are selected.'
                }
                variant={'customers'}
                isSelectedAll={parsedSelectedCustomers}
                onClearAction={() => {
                  if (parsedSelectedCustomers) {
                    onClearSelection && onClearSelection(true);
                  } else {
                    onClearSelection && onClearSelection(false);
                  }
                }}
              />
            )}
          </span>
          {isCampaignCustomersLoading ? (
            <div style={{ flex: 1, display: 'flex' }}>
              <TableSkeleton columnCount={2} />
            </div>
          ) : _.isEmpty(customersData) ? (
            <CreateCampaignEmptyCustomers
              setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
              selectAndSearchCustomersClick={setOpenCustomersDrawer}
              type={'Customer'}
            />
          ) : !_.isUndefined(customersData) && customersData?.length > 0 ? (
            <AllInclusiveTable
              columns={parsedColumns}
              data={
                getCustomerData(
                  customersData?.filter(
                    (invite, index, self) =>
                      index ===
                      self.findIndex((i) => i.inviteId === invite.inviteId)
                  ) ?? []
                ) || []
              }
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
            />
          ) : null}

          {((campaignData?.assignedParsedCustomerIds &&
            campaignData?.assignedParsedCustomerIds?.length > 0) ||
            parsedSelectedCustomers) && (
            <CustomFooter
              customInnerStyles={{
                paddingLeft: 16,
                paddingRight: 16,
                paddingTop: 8,
                paddingBottom: 8,
              }}
              // position=''
              left={
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <GetString
                    text={`${
                      parsedSelectedCustomers
                        ? 'All'
                        : campaignData?.assignedParsedCustomerIds?.length
                    } Customers Selected`}
                    fontColor="#FFFFFF"
                    fontSize="14px"
                    fontStyle="regular"
                    style={{ marginRight: 6 }}
                  />
                  <div
                    onClick={() => {
                      onChange('assignedParsedCustomerIds', []);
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
                        campaignData?.assignedParsedCustomerIds?.length ===
                          customersData?.length || parsedSelectedCustomers
                          ? 'Remove All'
                          : 'Remove'
                      }`,
                      styles: { fontWeight: '600' },
                      onClick: () => {
                        removeCustomer(
                          campaignData?.assignedParsedCustomerIds ?? []
                        );
                        onChange('assignedParsedCustomerIds', []);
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
      )}
      <SearchSelectCustomersDrawer
        drawerOpen={
          detailsDrawerData?.openCustomersDrawer || openCustomersDrawer
        }
        onClose={() => {
          closeDetailsDrawer();
          setOpenCustomersDrawer(false);
          onChange('draftCustomerIds', []);
          dispatch(clearAppliedFilter());
        }}
        columns={columns}
        selectedAllCustomers={selectedAllCustomers}
        assignedCustomerIds={customersIds}
        getStatus={getStatus}
        customersIds={draftCustomerIds ?? []}
        onChange={onChange}
        onClearSelection={onClearSelection}
        customersListResponse={customersListResponse}
        updateIntoSelectedPage={updateIntoSelectedPage}
        setPageNo={setSearchAddPageNo}
        pageNo={searchAddPageNo}
        pageSize={searchAddPageSize}
        setPageSize={setSearchAddPageSize}
        searchAddCustomers={searchAddCustomers}
        isMappingLoading={isMappingLoading}
        onSearchSelectEnter={onSearchSelectEnter}
        isSearchAddCustomersLoading={isSearchAddCustomersLoading}
        handleSearchSelectCancelSearch={handleSearchSelectCancelSearch}
      />
    </>
  );
};
