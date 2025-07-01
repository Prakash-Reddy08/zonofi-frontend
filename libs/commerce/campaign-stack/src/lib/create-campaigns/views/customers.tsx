import {
  AppliedSmartFilterView,
  CustomHeader,
  MultiToast,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Avatar,
  CustomFooter,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  TexWithTruncate,
  globalStyles,
} from '@zonofi/shared';
import React from 'react';
import { useCustomersList } from '../hooks/useCustomersList';
import { DualButton, GetString } from '@zonofi/zo-components';
import {
  clearAppliedFilter,
  dispatch,
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  TreeInputItemOptions,
  CampaignCustomer,
  updateActionToastDataVisibility,
  CampaignDataProps,
} from '@zonofi/seller-rtk-store';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { CreateCampaignEmptyCustomers } from './create-campaign-empty-customers';
import { SearchSelectCustomersDrawer } from './search-select-customers-drawer';
import _ from 'lodash';
import { Chips, ChipsListItem } from '../components/chips';

interface CustomersListProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  setOpenCustomersDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openCustomersDrawer: boolean;
  openCustomerUploadDrawer: boolean;
  setOpenCustomerUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  addCustomerSuccess: () => void;
}

export const CustomersList: React.FC<CustomersListProps> = ({
  campaignData,
  onChange,
  setOpenCustomerUploadDrawer,
  openCustomerUploadDrawer,
  setOpenCustomersDrawer,
  openCustomersDrawer,
  addCustomerSuccess,
}) => {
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
  } = useCustomersList({
    campaignData,
    onChange,
    addCustomerSuccess,
    setOpenCustomersDrawer,
    openCustomersDrawer,
    openCustomerUploadDrawer,
  });

  React.useEffect(() => {
    dispatch(clearAppliedFilter());
  }, []);

  const getCustomerData = (customerList: CampaignCustomer[]) => {
    return customerList?.map((item) => {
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
                    item.phoneNumber ? item.phoneNumber.slice(3) : ''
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
                assignedParsedCustomerIds?.includes(item.inviteId)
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
              }}
            />
          ),
        },

        segments:
          segmentsChips.length > 0 ? <Chips tags={segmentsChips} /> : '-',
        // segment: (
        //   <TexWithTruncate
        //     title={
        //       item?.customerChannels && !_.isEmpty(item?.customerChannels)
        //         ? item?.customerChannels?.map((x) => x?.channelName)?.join(',')
        //         : '-'
        //     }
        //     truncateValue={20}
        //   />
        // ),

        routes: routesChips.length > 0 ? <Chips tags={routesChips} /> : '-',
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

  return (
    <div className="campaign-products-list">
      <CustomHeader
        left={['heading']}
        right={
          customersData?.length === 0 || _.isUndefined(customersData)
            ? []
            : ['search', 'other', 'break', 'pagination']
        }
        heading={{
          text: `${
            campaignCustomersResponse?.data?.data?.totalItems ?? 0
          } Customers Added`,
          fontSize: 16,
        }}
        customHeight={64}
        pagination={{
          startRecord: campaignCustomersResponse?.data?.data?.startRecord ?? 0,
          endRecord: campaignCustomersResponse?.data?.data?.endRecord ?? 0,
          totalRecords: campaignCustomersResponse?.data?.data?.totalItems ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(
            (campaignCustomersResponse?.data?.data?.totalItems || 0) / pageSize
          ),
          setPageSize: setPageSize,
          pageSize: pageSize,
        }}
        SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
        search={{
          handleKeyEnter: handleKeyEnter,
          searchData: campaignCustomersResponse?.data?.data?.customers ?? [],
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
          <CreateCampaignDropdown
            setOpenUploadDrawer={setOpenCustomerUploadDrawer}
            selectAndSearchClick={setOpenCustomersDrawer}
            type={'Customer'}
          />,
        ]}
      />
      {isCampaignCustomersLoading ? (
        <div style={{ flex: 1, display: 'flex' }}>
          <TableSkeleton columnCount={2} />
        </div>
      ) : _.isEmpty(customersData) ? (
        <CreateCampaignEmptyCustomers
          setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
          selectAndSearchCustomersClick={setOpenCustomersDrawer}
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
      {campaignData?.assignedParsedCustomerIds &&
        campaignData?.assignedParsedCustomerIds?.length > 0 && (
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
                  text={`${campaignData?.assignedParsedCustomerIds?.length} Customers Selected`}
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
                      customersData?.length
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
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
      <SearchSelectCustomersDrawer
        drawerOpen={openCustomersDrawer}
        onClose={() => {
          setOpenCustomersDrawer(false);
        }}
        columns={columns}
        assignedCustomerIds={assignedCustomerIds}
        getStatus={getStatus}
        customersIds={draftCustomerIds ?? []}
        onChange={onChange}
        customersListResponse={customersListResponse}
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
    </div>
  );
};
