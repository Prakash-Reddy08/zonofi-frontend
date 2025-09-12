import React from 'react';
import { useGroupCustomerList } from './hooks/use-groups-customer-list';
import { customersConfig } from '../configs/customers';
import {
  AllInclusiveTable,
  CustomSvg,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  Tooltip,
  globalStyles,
} from '@zonofi/shared';
import { GroupsFooter } from '../groups-footer/groups-footer';
import { GetString, ZoCustomerDetails } from '@zonofi/zo-components';
import {
  AppliedSiftFilterView,
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { titleTruncate } from '@zonofi/common';
import { Button } from '@mui/material';
import {
  CustomerGroupType,
  FolderItem,
  ListInputItemOptions,
  SiftScreenEnum,
} from '@zonofi/seller-rtk-store';
import './groups-customer-list.scss';
import _ from 'lodash';

interface GroupsCustomerListProps {
  selectedGroupId: string;
  selectedMember: {
    id: string;
    emojiId: string;
    name: string;
    isAutomatic: boolean;
  };
  selectedCustomerGroupType: CustomerGroupType;
  setCreateGroupDrawerState: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      type: CustomerGroupType;
      groupId: string;
      isEdit: boolean;
    }>
  >;
  createGroupDrawerState: {
    open: boolean;
    type: CustomerGroupType;
    groupId: string;
    isEdit: boolean;
  };
  setSearchSelectCustomerDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  addGroupMemberResponse: any;
  fetchAllGroups: any;
  folders: FolderItem[];
  setOpenWorkflowDrawer: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      id: string;
    }>
  >;
}

export const GroupsCustomerList: React.FC<GroupsCustomerListProps> = ({
  selectedGroupId,
  selectedCustomerGroupType,
  setCreateGroupDrawerState,
  setSearchSelectCustomerDrawer,
  selectedMember,
  addGroupMemberResponse,
  fetchAllGroups,
  folders,
  createGroupDrawerState,
  setOpenWorkflowDrawer,
}) => {
  const {
    onDeleteGroupMembers,
    groupMembersData,
    totalCount,
    startRecord,
    endRecord,
    onSelectPage,
    handleKeyEnter,
    onClearSearch,
    columns,
    selectedIds,
    setSelectedIds,
    setPageNo,
    pageNo,
    pageSize,
    isSearchEntered,
    onMoveGroupMembers,
    toGroupId,
    setToGroupId,
  } = useGroupCustomerList({
    selectedMember,
    addGroupMemberResponse,
    fetchAllGroups,
    selectedGroupId,
  });

  const getGroupsCustomerData = () => {
    return groupMembersData?.data?.map((item, index) => {
      const address = item?.address
        ? JSON.parse(item?.address)?.address1 ||
          JSON.parse(item?.address)?.address2 ||
          '-'
        : '-';
      return {
        sNo: {
          title: (startRecord + index).toString(),
          image: (
            <img
              src={
                selectedIds?.includes(item?.customerId)
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.CheckBoxDefault
              }
              width={'15px'}
              height={'15px'}
              style={{
                paddingLeft: '6px',
                paddingRight: '12px',
                cursor: 'pointer',
              }}
              alt=""
              onClick={() => {
                selectedIds?.some((id) => item?.customerId === id)
                  ? setSelectedIds(
                      selectedIds?.filter((x) => x !== item?.customerId)
                    )
                  : setSelectedIds([
                      ...(selectedIds ? selectedIds : []),
                      item?.customerId,
                    ]);
              }}
            />
          ),
        },
        customerName: (
          <ZoCustomerDetails
            customer={{
              id: item?.id,
              companyName: item?.companyName,
              customerName: item?.name || 'N/A',
              mobileNumber: item?.phone || '+91 XXXXX XXXXX',
              address: '',
              invitationNotSent: false,
              invitationSent: false,
              newEntry: false,
              isLocked: false,
            }}
            wrapperStyles={{ padding: 0 }}
            index={index}
            onClick={() => {}}
          />
        ),
        address:
          address?.length > 39 ? (
            <Tooltip
              title={address}
              componentsProps={{
                tooltip: {
                  sx: {
                    fontSize: '12px',
                    padding: '5px 10px',
                  },
                },
              }}
            >
              <GetString
                text={titleTruncate(
                  JSON.parse(item?.address)?.address1 ||
                    JSON.parse(item?.address)?.address2 ||
                    '',
                  40
                )}
              />
            </Tooltip>
          ) : (
            <GetString text={address} />
          ),
        actions: (
          <CustomSvg
            svg={SHARED_SVGS.DeleteIcon}
            colors={{
              fill: selectedIds?.length > 0 ? '#F0A997' : '#DD360C',
            }}
            height={22}
            width={22}
            style={{
              marginRight: '8px',
              cursor: selectedIds?.length > 0 ? 'not-allowed' : 'pointer',
            }}
            onClick={
              selectedIds?.length > 0
                ? undefined
                : () =>
                    onDeleteGroupMembers({
                      groupId: selectedMember.id,
                      customerIds: [item?.customerId],
                    })
            }
          />
        ),
      };
    });
  };
  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
        ...globalStyles.flex1,
      }}
    >
      {!_.isUndefined(selectedMember) && (
        <>
          <div
            style={{
              ...globalStyles.pL16,
              ...globalStyles.pR12,
              ...(groupMembersData?.data?.length > 0
                ? {}
                : { borderBottom: '1px solid #d9d9d9' }),
            }}
          >
            <CustomHeader
              left={['action']}
              right={['search', 'filter', 'break', 'other', 'pagination']}
              pagination={{
                startRecord: startRecord,
                endRecord: endRecord,
                totalRecords: totalCount,
                setPageNo: setPageNo,
                pageNo: pageNo,
                lastPage: Math.ceil(totalCount / pageSize),
                pageSize: pageSize,
                setPageSize: onSelectPage,
              }}
              heading={{
                text: `Customers`,
              }}
              actionJsxElement={
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  <div className="MuiListItemIcon__emoji">
                    {selectedMember?.emojiId}
                  </div>
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexColumn,
                    }}
                  >
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenter,
                      }}
                    >
                      <GetString text={selectedMember?.name} />
                      {selectedMember?.isAutomatic && (
                        <CustomSvg
                          svg={SHARED_SVGS.AutomaticComponent}
                          colors={{
                            fill: '#B57900',
                          }}
                          height={14}
                          width={14}
                          style={{ ...globalStyles.mL4 }}
                        />
                      )}
                    </div>

                    <GetString
                      text={`Customers: ${totalCount}`}
                      fontColor="#8c8c8c"
                      fontSize="12px"
                    />
                  </div>
                </div>
              }
              filter={{
                listInputItemOptions: [
                  ListInputItemOptions.cfa,
                  ListInputItemOptions.divisions,
                ],
              }}
              search={{
                handleKeyEnter: handleKeyEnter,
                onCancelSearch: onClearSearch,
                searchData: [],
                showSearchCard: false,
                isLoading: false,
                showEnterIcon: true,
                placeholderText: 'Search by Customer Name, Phone',
              }}
              extraJSXElements={[
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  {((selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' &&
                    !selectedMember?.isAutomatic) ||
                    selectedCustomerGroupType === 'ROUTE' ||
                    selectedCustomerGroupType === 'SEGMENT') && (
                    <div className="create-customer-button">
                      <Button
                        variant="outlined"
                        startIcon={
                          <SHARED_SVGS.AddCircleUnfilled
                            color="#33a7e8"
                            width={20}
                            height={20}
                          />
                        }
                        endIcon={null}
                        onClick={() => {
                          setSearchSelectCustomerDrawer(true);
                        }}
                        sx={{
                          color: '#33A7E8',
                          textTransform: 'none',
                          backgroundColor: 'transparent',
                          borderColor: 'transparent',
                          '&:hover': {
                            backgroundColor: '#e0f2fe',
                            borderColor: '#33A7E8',
                          },
                          fontSize: {
                            xs: 14,
                            sm: 14,
                            md: 14,
                            lg: 14,
                            xl: 16,
                          },
                        }}
                      >
                        <span className="primary-font-semibold">Assign</span>
                      </Button>
                    </div>
                  )}

                  {selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' && (
                    <>
                      {!selectedMember?.isAutomatic && (
                        <div
                          style={{
                            width: 2,
                            height: 20,
                            backgroundColor: '#E0E0E0',
                            marginLeft: 8,
                            marginRight: 8,
                            display: 'inline-block',
                          }}
                        />
                      )}

                      <div className="create-customer-button">
                        <Button
                          variant="outlined"
                          startIcon={
                            <CustomSvg
                              svg={SHARED_SVGS.WorkFlowComponent}
                              colors={{
                                fill: '#32A7E8',
                              }}
                              height={20}
                              width={20}
                            />
                          }
                          endIcon={null}
                          onClick={() => {
                            setOpenWorkflowDrawer({
                              open: true,
                              id: selectedGroupId,
                            });
                          }}
                          sx={{
                            color: '#33A7E8',
                            textTransform: 'none',
                            backgroundColor: 'transparent',
                            borderColor: 'transparent',
                            '&:hover': {
                              backgroundColor: '#e0f2fe',
                              borderColor: '#33A7E8',
                            },
                            fontSize: {
                              xs: 14,
                              sm: 14,
                              md: 14,
                              lg: 14,
                              xl: 16,
                            },
                          }}
                        >
                          <span className="primary-font-semibold">
                            View Workflow
                          </span>
                        </Button>
                      </div>
                    </>
                  )}
                </div>,
              ]}
              SiftScreenType={SiftScreenEnum.GROUPS_SCREEN}
            />
          </div>
        </>
      )}

      {/* <AppliedSiftFilterView /> */}
      <AppliedSmartFilterView />
      {groupMembersData?.isLoading ? (
        <TableSkeleton columnCount={4} />
      ) : groupMembersData?.data?.length === 0 &&
        isSearchEntered &&
        groupMembersData?.isSucess ? (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoSearchResultsImage}
          heading={'No Search Results Found'}
          text={
            'We couldn’t find any customers matching your search. Try a different keyword.'
          }
          textContainerStyles={{
            width: '380px',
          }}
        />
      ) : groupMembersData?.data?.length === 0 ? (
        <EmptyViewNew
          imageUrl={
            _.isUndefined(selectedMember)
              ? SHARED_PNGS.NoRoutes
              : SHARED_PNGS.NoCustomers
          }
          heading={_.isUndefined(selectedMember) ? 'Routes' : 'Customers'}
          text={
            _.isUndefined(selectedMember)
              ? 'Use routes to organize and optimize your beat plan.'
              : `No Assigned customers to this ${
                  selectedCustomerGroupType === 'ROUTE'
                    ? 'route'
                    : selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE'
                      ? 'Group'
                      : 'Segment'
                }`
          }
          textContainerStyles={{
            width: '380px',
          }}
          button={
            (selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' &&
              !selectedMember?.isAutomatic) ||
            selectedCustomerGroupType === 'ROUTE' ||
            selectedCustomerGroupType === 'SEGMENT' ? (
              <div className="create-customer-button">
                <Button
                  startIcon={
                    <CustomSvg
                      svg={SHARED_SVGS.plusIconComponent}
                      height={14}
                      width={14}
                      colors={{
                        fill: '#fff',
                      }}
                    />
                  }
                  onClick={() => {
                    if (_.isUndefined(selectedMember)) {
                      setCreateGroupDrawerState({
                        open: true,
                        type: selectedCustomerGroupType,
                        groupId: '',
                        isEdit: true,
                      });
                    } else {
                      setSearchSelectCustomerDrawer(true);
                    }
                  }}
                  sx={{
                    color: '#fff',
                    textTransform: 'none',
                    backgroundColor: '#32A7E8',
                    borderColor: 'transparent',
                    padding: '12px 16px',
                    '&:hover': {
                      backgroundColor: '#32A7E8',
                      borderColor: 'transparent',
                    },
                    fontSize: {
                      xs: 14,
                      sm: 14,
                      md: 14,
                      lg: 14,
                      xl: 16,
                    },
                  }}
                >
                  <GetString
                    text={
                      _.isUndefined(selectedMember)
                        ? `Create ${
                            selectedCustomerGroupType === 'ROUTE'
                              ? 'Route'
                              : selectedCustomerGroupType ===
                                  'CUSTOMER_LIFE_CYCLE'
                                ? 'Group'
                                : 'Segment'
                          }`
                        : 'Assign'
                    }
                    fontSize="14px"
                    fontStyle="semibold"
                    fontColor="#fff"
                  />
                </Button>
              </div>
            ) : (
              <div />
            )
          }
        />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getGroupsCustomerData() || []}
          // customStyles={{
          //   borderTop: '1px solid #EEEFF2',
          //   borderBottom: '1px solid #EEEFF2',
          // }}
          wrapperClassName="fixActionColumn customer-data-table"
          overrideCellWidth={true}
        />
      )}

      {selectedIds?.length > 0 ? (
        <GroupsFooter
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          removeCustomers={() => {
            onDeleteGroupMembers({
              groupId: selectedMember?.id,
              customerIds: selectedIds,
            });
          }}
          options={folders}
          onMoveGroupMembers={onMoveGroupMembers}
          toGroupId={toGroupId}
          selectedGroupId={selectedGroupId}
          setToGroupId={setToGroupId}
          isAutomatic={selectedMember?.isAutomatic}
          showMoveAction={selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE'}
        />
      ) : null}
    </div>
  );
};
