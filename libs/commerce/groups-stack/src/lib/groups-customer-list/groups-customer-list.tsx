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
  CustomHeader,
} from '@zonofi/seller-design-system';
import { titleTruncate } from '@zonofi/common';
import { Button } from '@mui/material';
import { CustomerGroupType, SiftScreenEnum } from '@zonofi/seller-rtk-store';

interface GroupsCustomerListProps {
  selectedGroupId: string;
  selectedCustomerGroupType: CustomerGroupType;
  setCreateGroupDrawerState: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      type: CustomerGroupType;
    }>
  >;
}

export const GroupsCustomerList: React.FC<GroupsCustomerListProps> = ({
  selectedGroupId,
  selectedCustomerGroupType,
  setCreateGroupDrawerState,
}) => {
  const {
    onAddGroupMembers,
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
  } = useGroupCustomerList({ selectedGroupId });

  const getGroupsCustomerData = () => {
    return groupMembersData?.data?.map((item, index) => {
      const address =
        JSON.parse(item?.address)?.address1 ||
        JSON.parse(item?.address)?.address2 ||
        '-';
      return {
        sNo: {
          title: startRecord + index,
          image: (
            <img
              src={
                selectedIds?.includes(item?.id)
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
                selectedIds?.some((id) => item?.id === id)
                  ? setSelectedIds(selectedIds?.filter((x) => x !== item?.id))
                  : setSelectedIds([
                      ...(selectedIds ? selectedIds : []),
                      item?.id,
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
            address
          ),
        actions: (
          <img
            src={SHARED_SVGS.DeleteIconRed}
            style={{ cursor: 'pointer' }}
            onClick={() => {
              onDeleteGroupMembers({
                groupId: selectedGroupId,
                customerIds: [item?.id],
              });
            }}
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
        width: '100%',
      }}
    >
      <div style={{ ...globalStyles.pL16, ...globalStyles.pR12 }}>
        <CustomHeader
          left={['heading']}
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
          filter={{
            listInputItemOptions: [],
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
            className="create-customer-button"
            onClick={() => {
        
              
            }}
          >
            <Button
              variant="outlined"
              startIcon={
                <SHARED_SVGS.AddCircleUnfilled
                  color="#33a7e8"
                  width={20}
                  height={20}
                />
              }
              endIcon={
                null
              }
    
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
          ]}
          SiftScreenType={SiftScreenEnum.GROUPS_SCREEN}
        />
      </div>
      <AppliedSiftFilterView />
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
      ) : groupMembersData?.data?.length === 0 && groupMembersData?.isSucess ? (
        selectedCustomerGroupType === 'ROUTE' ? (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoRoutes}
            heading={'Routes'}
            text={'Use routes to organize and optimize your beat plan.'}
            textContainerStyles={{
              width: '380px',
            }}
            button={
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
                    setCreateGroupDrawerState({ open: true, type: 'ROUTE' });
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
                    text="Create Route"
                    fontSize="14px"
                    fontStyle="semibold"
                    fontColor="#fff"
                  />
                </Button>
              </div>
            }
          />
        ) : (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoSegmentsImage}
            heading={'Segments'}
            text={' Segments are used to create customer segments'}
            textContainerStyles={{
              width: '380px',
            }}
            button={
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
                    setCreateGroupDrawerState({ open: true, type: 'SEGMENT' });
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
                    text="Create Segment"
                    fontSize="14px"
                    fontStyle="semibold"
                    fontColor="#fff"
                  />
                </Button>
              </div>
            }
          />
        )
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getGroupsCustomerData() || []}
          overrideCellWidth={true}
          customStyles={{
            borderTop: '1px solid #EEEFF2',
            borderBottom: '1px solid #EEEFF2',
          }}
          wrapperClassName={'fixActionColumn custom-table'}
        />
      )}

      {selectedIds?.length > 0 ? (
        <GroupsFooter
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          removeCustomers={() => {
            onDeleteGroupMembers({
              groupId: selectedGroupId,
              customerIds: selectedIds,
            });
          }}
        />
      ) : null}
    </div>
  );
};
