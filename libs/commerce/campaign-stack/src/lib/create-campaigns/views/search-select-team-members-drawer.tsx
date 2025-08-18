import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import React, { useState } from 'react';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import {
  AvatarSizeVariants,
  DrawerWrapperNew,
  ZoAvatar,
} from '@zonofi/zo-components';
import { CampaignDataProps } from '@zonofi/seller-rtk-store';
import { TeamMemberSearchFooter } from '../sections/team-member-search-footer';
import {
  RoleStyles,
  TeamRole,
  TemMemberListState,
} from '../hooks/useTeamMembers';
import './search-select-team-members-drawer.scss';

interface SearchSelectTeamMembersDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  columns: any;
  teamMemberList: TemMemberListState[];
  fetchTeamMembersResponse: any;
  setPageNo: React.Dispatch<React.SetStateAction<number>>;
  pageNo: number;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  onChange: (key: string, val: any) => void;
  searchAddTeamMembers: () => void;
  isSearchAndAddTeamMemberLoading: boolean;
  onSearchSelectEnter: () => void;
  handleSearchSelectCancelSearch: () => void;
  startRecord: number;
  endRecord: number;
  campaignData: CampaignDataProps;
  selectedTeamMembers: TemMemberListState[];
  setSelectedTeamMembers: React.Dispatch<
    React.SetStateAction<TemMemberListState[]>
  >;
}

export const SearchSelectTeamMembersDrawer: React.FC<
  SearchSelectTeamMembersDrawerProps
> = ({
  drawerOpen,
  onClose,
  columns,
  fetchTeamMembersResponse,
  setPageNo,
  pageNo,
  pageSize,
  setPageSize,
  onChange,
  searchAddTeamMembers,
  onSearchSelectEnter,
  isSearchAndAddTeamMemberLoading,
  handleSearchSelectCancelSearch,
  teamMemberList,
  startRecord,
  endRecord,
  campaignData,
  setSelectedTeamMembers,
  selectedTeamMembers,
}) => {
  const { draftTeamMemberIds, teamMembers } = campaignData;

  const getColumnData = () => {
    return teamMemberList?.map((item: any, index) => {
      const roleTitleRaw = item?.roletitle ?? '-';

      const isValidRole = (Object.values(TeamRole) as string[]).includes(
        roleTitleRaw,
      );

      const roleTitle = isValidRole ? (roleTitleRaw as TeamRole) : null;

      const roleColorClass = roleTitle
        ? RoleStyles[roleTitle]
        : {
            backgroundColor: '#e5e7eb', // gray-200
          };

      return {
        teamMember: {
          title: (
            <div className="sales-team-container-list">
              <ZoAvatar
                title={
                  typeof item?.name === 'string' ? item?.name : 'Default Title'
                }
                shape="round"
                variant={AvatarSizeVariants.LARGE}
              />
              <div className="sales-team-container-list-right">
                <span className="sales-team-container-list-right-name primary-font-regular">
                  {item?.name}
                </span>
                <div className="sales-team-container-list-right-below">
                  <span className="sales-team-container-list-right-below-mobile primary-font-regular">
                    {`+91 ${item?.mobile
                      .replace(/^0/, '')
                      .slice(2)
                      .replace(/(\d{5})(\d{5})/, '$1 $2')}`}
                  </span>
                  <span className="sales-team-container-list-right-below-code primary-font-regular">
                    • Code:{item?.employeeCode}
                  </span>
                </div>
              </div>
            </div>
          ),
          image: (
            <img
              src={
                draftTeamMemberIds &&
                draftTeamMemberIds?.includes(item?.id ?? '')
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
                  draftTeamMemberIds &&
                  draftTeamMemberIds?.some((id) => item?.id === id)
                ) {
                  onChange(
                    'draftTeamMemberIds',
                    draftTeamMemberIds?.filter((x) => x !== item?.id) ?? [],
                  );

                  setSelectedTeamMembers(
                    selectedTeamMembers?.filter((x) => x?.id !== item?.id),
                  );
                } else {
                  onChange('draftTeamMemberIds', [
                    ...(draftTeamMemberIds ? draftTeamMemberIds : []),
                    item?.id,
                  ]);
                  setSelectedTeamMembers([...selectedTeamMembers, item]);
                }
              }}
            />
          ),
        },
        role: (
          <span
            className="sales-team-role primary-font-regular"
            style={roleColorClass}
          >
            {item?.roletitle ?? '-'}
          </span>
        ),
        type: item?.userType ?? '-',
      };
    });
  };

  const renderColseIcon = () => (
    <div
      className="create-campaign-drawer-header-coin-close-btn"
      style={{ ...globalStyles.mR14 }}
    >
      <SHARED_SVGS.CloseCross
        onClick={() => onClose()}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
    </div>
  );

  return (
    <DrawerWrapperNew
      width="auto"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
    >
      <div className="search-select-team-member-drawer">
        <div
          style={{
            height: 60,
            backgroundColor: '#fff',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          <CustomHeader
            left={['other', 'heading']}
            right={['search', 'filter', 'break', 'pagination']}
            filter={{}}
            heading={{
              text: 'Search and Select Team Members',
              fontSize: 14,
            }}
            pagination={{
              startRecord: startRecord,
              endRecord: endRecord,
              totalRecords: fetchTeamMembersResponse?.data?.totalRecords ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                (fetchTeamMembersResponse?.data?.totalRecords || 0) / pageSize,
              ),
              setPageSize: setPageSize,
              pageSize: pageSize,
            }}
            search={{
              placeholderText: 'Search by Name, Mobile Number',
              searchActiveScreen: 'addTeamMemberToCampaignScreen',
              handleKeyEnter: onSearchSelectEnter,
              onCancelSearch: handleSearchSelectCancelSearch,
            }}
            extraJSXElements={[renderColseIcon()]}
          />
        </div>
        <AppliedSmartFilterView />

        <div
          style={{
            margin: '12px 16px',
            height: '90%',
            backgroundColor: '#FFF',
          }}
        >
          {isSearchAndAddTeamMemberLoading ? (
            <div style={{ flex: 1, display: 'flex', minHeight: '100%' }}>
              <TableSkeleton columnCount={3} />
            </div>
          ) : teamMemberList?.length === 0 ? (
            <EmptyView header={'Team members not found'} image={''} />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getColumnData()}
              wrapperClassName={'fixActionColumn custom-table'}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
            />
          )}
        </div>
      </div>
      <TeamMemberSearchFooter
        selectedIds={campaignData?.draftTeamMemberIds ?? []}
        setSelectedIds={(ids) => {
          onChange('draftTeamMemberIds', ids);
        }}
        searchAddTeamMembers={searchAddTeamMembers}
        isMappingLoading={false}
        assignedTeamMemberIds={teamMembers?.map((x) => x?.id) ?? []}
      />
    </DrawerWrapperNew>
  );
};
