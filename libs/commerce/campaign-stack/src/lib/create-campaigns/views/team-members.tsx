import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ToastNew,
  WarningModal,
  globalStyles,
} from '@zonofi/shared';

import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';

import {
  RoleStyles,
  TeamRole,
  TemMemberListState,
  useTeamMembers,
} from '../hooks/useTeamMembers';
import '../create-campaign.scss';

import {
  CampaignDataProps,
  dispatch,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { SearchSelectTeamMembersDrawer } from './search-select-team-members-drawer';
import { CreateCampaignEmptyCustomers } from './create-campaign-empty-customers';

interface TeamMembersProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  setOpenTeamMemberDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openTeamMemberDrawer: boolean;
  setTeamMembers: React.Dispatch<React.SetStateAction<TemMemberListState[]>>;
  teamMembers: TemMemberListState[];
}

export const TeamMembers: React.FC<TeamMembersProps> = ({
  campaignData,
  onChange,
  setOpenTeamMemberDrawer,
  openTeamMemberDrawer,
  teamMembers,
  setTeamMembers,
}) => {
  const {
    columns,
    fetchTeamMembersResponse,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    actionToastData,
    fetchTeamMembersApi,
    setWarningModal,
    warningModal,
    startRecord,
    endRecord,
    draftColumns,
    selectedTeamMembers,
    setSelectedTeamMembers,
    onSearchSelectEnter,
    teamMemberList,
    handleSearchSelectCancelSearch,
    finalData,
    searchText,
    handleActiveSearchSelectCancelSearch,
    onActiveTeamMemberSearch,
  } = useTeamMembers({
    campaignData,
    onChange,
    teamMembers,
  });

  const teamMemberIds = campaignData?.teamMembers?.map((x) => x?.id);
  const getColumnData = () => {
    return finalData?.map((item: any, index) => {
      const roleTitleRaw = item?.roletitle ?? '-';

      const isValidRole = (Object.values(TeamRole) as string[]).includes(
        roleTitleRaw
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
                teamMemberIds && teamMemberIds?.includes(item?.id ?? '')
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
                  teamMemberIds &&
                  teamMemberIds?.some((id) => item?.id === id)
                ) {
                  onChange(
                    'teamMembers',
                    campaignData?.teamMembers?.filter(
                      (x) => x?.id !== item?.id
                    ) ?? []
                  );
                } else {
                  onChange('teamMembers', [
                    ...(campaignData?.teamMembers
                      ? campaignData?.teamMembers
                      : []),
                    { id: item?.id, name: item?.name },
                  ]);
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
        action: (
          <div
            style={{ cursor: 'pointer' }}
            onClick={() => {
              // removeProduct([item.productVariants[0]?.id]);
            }}
          >
            <SHARED_SVGS.DeleteIcon color="#DD360C" height={20} width={20} />
          </div>
        ),
      };
    });
  };

  return (
    <div
      style={{
        border: '1px solid #D9D9D9',
        borderRadius: 8,
        height: 420,
        overflow: 'hidden',
      }}
    >
      <div style={{ ...globalStyles.pL16 }}>
        <CustomHeader
          left={['heading']}
          right={['search', 'filter', 'break', 'other']}
          filter={{}}
          heading={{
            text: `${campaignData?.teamMembers?.length} Team Member Selected`,
            fontSize: 14,
          }}
          search={{
            placeholderText: 'Search by Team Member, Mobile Number',
            searchActiveScreen: 'CreateCampaignScreen',
            handleKeyEnter: onActiveTeamMemberSearch,
            onCancelSearch: handleActiveSearchSelectCancelSearch,
          }}
          refreshOnClickEvent={fetchTeamMembersApi}
          extraJSXElements={[
            <div style={{ ...globalStyles.mR16 }}>
              <CreateCampaignDropdown
                selectAndSearchClick={setOpenTeamMemberDrawer}
                type={'Team Member'}
                setOpenUploadDrawer={() => {}}
              />
            </div>,
          ]}
        />
      </div>

      {teamMembers?.length === 0 ? (
        <CreateCampaignEmptyCustomers
          setOpenCustomerUploadDrawer={() => {}}
          selectAndSearchCustomersClick={setOpenTeamMemberDrawer}
          type={'Team Member'}
        />
      ) : searchText && searchText?.length > 0 && finalData?.length === 0 ? (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoSearchResultsImage}
          heading={'No Search Results Found'}
          text={
            'We couldn’t find any team members matching your search. Try a different keyword.'
          }
          textContainerStyles={{
            width: '380px',
          }}
        />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getColumnData() || []}
          overrideCellWidth={true}
          headerPaddingLeft={28}
          customStyles={{
            borderTop: '1px solid #EEEFF2',
            borderBottom: '1px solid #EEEFF2',
          }}
          wrapperClassName={
            'fixActionColumn product-data-table tour-campaign-data-table'
          }
        />
      )}
      {actionToastData.visibility && (
        <ToastNew
          open={actionToastData.visibility}
          type={actionToastData.type}
          onClose={() => dispatch(updateActionToastDataVisibility(false))}
          message={actionToastData.title}
        />
      )}
      <SearchSelectTeamMembersDrawer
        drawerOpen={openTeamMemberDrawer}
        onClose={() => {
          setOpenTeamMemberDrawer(false);
        }}
        columns={draftColumns}
        fetchTeamMembersResponse={fetchTeamMembersResponse}
        setPageNo={setPageNo}
        pageNo={pageNo}
        pageSize={pageSize}
        setPageSize={setPageSize}
        onChange={onChange}
        searchAddTeamMembers={() => {
          setTeamMembers(selectedTeamMembers);
          setOpenTeamMemberDrawer(false);
        }}
        teamMemberList={teamMemberList}
        isSearchAndAddTeamMemberLoading={false}
        onSearchSelectEnter={onSearchSelectEnter}
        handleSearchSelectCancelSearch={handleSearchSelectCancelSearch}
        startRecord={startRecord}
        endRecord={endRecord}
        campaignData={campaignData}
        selectedTeamMembers={selectedTeamMembers}
        setSelectedTeamMembers={setSelectedTeamMembers}
      />
      <WarningModal
        open={warningModal?.open}
        onClose={() => setWarningModal({ ...warningModal, open: false })}
        heading={warningModal?.heading}
        content={warningModal?.description}
        primaryButton={{
          text: 'Delete',
          onPress: () => {
            warningModal?.onClick && warningModal?.onClick();
            setWarningModal({ ...warningModal, open: false });
          },
        }}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setWarningModal({ ...warningModal, open: false }),
        }}
        warningIcon={SHARED_PNGS.Delete}
      />
    </div>
  );
};
