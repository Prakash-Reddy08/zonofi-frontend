import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  CustomFooter,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ToastNew,
  WarningModal,
  globalStyles,
} from '@zonofi/shared';

import {
  AvatarSizeVariants,
  DualButton,
  GetString,
  ZoAvatar,
} from '@zonofi/zo-components';

import {
  RoleStyles,
  TeamRole,
  TemMemberListState,
  useTeamMembers,
} from '../hooks/useTeamMembers';
import '../create-campaign.scss';
import { SVGS } from '@zonofi/commerce-design-system';

import {
  CampaignActionType,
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
  actionType?: CampaignActionType;
}

export const TeamMembers: React.FC<TeamMembersProps> = ({
  campaignData,
  onChange,
  setOpenTeamMemberDrawer,
  openTeamMemberDrawer,
  setTeamMembers,
  teamMembers,
  actionType,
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
    editTeamMemberDeletion,
  } = useTeamMembers({
    campaignData,
    onChange,
    teamMembers,
  });

  const { draftTeamMemberIds } = campaignData;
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
                    {`+${item?.mobile}`}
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
                if (
                  draftTeamMemberIds &&
                  draftTeamMemberIds?.some((id) => item?.id === id)
                ) {
                  onChange(
                    'draftTeamMemberIds',
                    draftTeamMemberIds?.filter((x) => x !== item?.id) ?? []
                  );
                } else {
                  onChange('draftTeamMemberIds', [
                    ...(draftTeamMemberIds ? draftTeamMemberIds : []),
                    item?.id,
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
              if (actionType === CampaignActionType.CAMPAIGN_EDIT) {
                editTeamMemberDeletion(item?.id);
              }

              setTeamMembers(teamMembers?.filter((x) => x?.id !== item?.id));

              onChange(
                'teamMembers',
                campaignData?.teamMembers?.filter((x) => x?.id !== item?.id) ??
                  []
              );
            }}
          >
            <SHARED_SVGS.DeleteIcon color="#DD360C" height={20} width={20} />
          </div>
        ),
      };
    });
  };

  return (
    <>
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
            right={['search', 'break', 'other']}
            filter={{}}
            heading={{
              text: `${teamMembers?.length} Team Members`,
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
              <div style={{ ...globalStyles.mR16, ...globalStyles.mL8 }}>
                <CreateCampaignDropdown
                  selectAndSearchClick={setOpenTeamMemberDrawer}
                  type={'Team Member'}
                  setOpenUploadDrawer={() => {}}
                  isButton={true}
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
            isButton={true}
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
            columns={draftColumns}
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
          columns={columns}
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
      {campaignData?.draftTeamMemberIds &&
        campaignData?.draftTeamMemberIds?.length > 0 && (
          <CustomFooter
            customInnerStyles={{
              paddingLeft: 16,
              paddingRight: 16,
              paddingTop: 8,
              paddingBottom: 8,
              width: '100%',
            }}
            customStyles={{
              width: '101.5%',
              position: 'relative',
              left: '-1.5%',
            }}
            // position=''
            left={
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <GetString
                  text={`${campaignData?.draftTeamMemberIds?.length} Team Members Selected`}
                  fontColor="#FFFFFF"
                  fontSize="14px"
                  fontStyle="regular"
                  style={{ marginRight: 6 }}
                />
                <div
                  onClick={() => {
                    onChange('draftTeamMemberIds', []);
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
                      campaignData?.teamMembers?.length ===
                      campaignData?.draftTeamMemberIds?.length
                        ? 'Remove All'
                        : 'Remove'
                    }`,
                    styles: { fontWeight: '600' },
                    onClick: () => {
                      onChange('draftTeamMemberIds', []);
                      if (actionType === CampaignActionType.CAMPAIGN_EDIT) {
                        editTeamMemberDeletion();
                      }
                      onChange(
                        'teamMembers',
                        campaignData?.teamMembers?.filter(
                          (x) =>
                            !campaignData?.draftTeamMemberIds?.includes(x?.id)
                        ) ?? []
                      );
                      setTeamMembers(
                        teamMembers?.filter(
                          (x) =>
                            !campaignData?.draftTeamMemberIds?.includes(x?.id)
                        )
                      );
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
    </>
  );
};
