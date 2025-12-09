import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ToastNew,
  WarningModal,
} from '@zonofi/shared';

import { TeamRole, RoleStyles } from './config/sales-team-enum';
import { useSalesTeamContainer } from './hooks/use-sales-team-container';
import {
  AvatarSizeVariants,
  KebabMenu,
  ZoAvatar,
  ZoSelect,
} from '@zonofi/zo-components';
import './sales-team-container.scss';
import { AddMemberDropDown } from '../add-member-drop-down/add-member-drop-down';
import { AddSalesTeamDrawer } from '../add-sales-team-drawer/add-sales-team-drawer';
import {
  dispatch,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';
import Popup from 'reactjs-popup';
import { useNavigate } from 'react-router-dom';
import Icon from 'react-native-easy-icon';
import moment from 'moment';

export const SalesTeamContainer: React.FC = () => {
  const {
    columns,
    openMemberDrawer,
    setOpenMemberDrawer,
    fetchTeamMembersResponse,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    addSalesTeamDetails,
    setAddSalesTeamDetails,
    updateTeamMemberAccessFn,
    actionToastData,
    warningModal,
    setWarningModal,
    fetchTeamMembersApi,
    popup,
    setPopup,
    selectedId,
    setSelectedId,
    startRecord,
    endRecord,
    teamMemberList,
    selectedFilter,
    setSelectedFilter,
  } = useSalesTeamContainer();

  const navigate = useNavigate();

  const getColumnData = () => {
    return teamMemberList?.map((eachSales: any, index) => {
      const roleTitleRaw = eachSales?.roletitle ?? '-';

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
        sNo: (pageNo - 1) * pageSize + index + 1,
        teamMember: (
          <div className="sales-team-container-list">
            <ZoAvatar
              title={
                typeof eachSales?.name === 'string'
                  ? eachSales?.name
                  : 'Default Title'
              }
              shape="round"
              variant={AvatarSizeVariants.LARGE}
            />
            <div className="sales-team-container-list-right">
              <span className="sales-team-container-list-right-name primary-font-regular">
                {eachSales?.name}
              </span>
              <div className="sales-team-container-list-right-below">
                <span className="sales-team-container-list-right-below-mobile primary-font-regular">
                  {`+${eachSales?.mobile}`}
                </span>
                <span className="sales-team-container-list-right-below-code primary-font-regular">
                  • Code:{eachSales?.employeeCode}
                </span>
              </div>
            </div>
          </div>
        ),
        role: (
          <span
            className="sales-team-role primary-font-regular"
            style={roleColorClass}
          >
            {eachSales?.roletitle ?? '-'}
          </span>
        ),
        plannedMeeting: (
          <span className="sales-team-text primary-font-regular">
            {eachSales?.plannedMeeting ?? '-'}
          </span>
        ),
        achievedMeeting: (
          <span className="sales-team-text primary-font-regular">
            {eachSales?.acheivedMeeting ?? '-'}
          </span>
        ),
        totalSales: (
          <span className="sales-team-text primary-font-regular">
            {eachSales?.TotalSales ?? '-'}
          </span>
        ),
        beatPlan:
          (eachSales?.beatPlanning ?? 0 > 0) ? (
            <span className="sales-team-beat-plan primary-font-semibold">
              {eachSales?.beatPlanning ?? '-'}
            </span>
          ) : (
            <span>
              {eachSales?.beatPlansCount > 0 ? (
                <span className="sales-team-beat-plan-count primary-font-regular">
                  {eachSales?.beatPlansCount}
                </span>
              ) : (
                <Popup
                  trigger={
                    <span className="sales-team-beat-plan primary-font-semibold">
                      +Assign
                    </span>
                  }
                  open={popup}
                  onOpen={() => {
                    setPopup(true);
                    setSelectedId(eachSales?.id);
                    // getWorkspaceAuth({ workspaceId: item?.id });
                  }}
                  onClose={() => {
                    setPopup(false);
                  }}
                  position={['bottom right']}
                  on={['hover']}
                  contentStyle={{ maxHeight: 350 }}
                  closeOnDocumentClick
                  nested
                  arrow={false}
                >
                  {selectedId === eachSales?.id && (
                    <div className="sales-team-assign-plan-container">
                      <span
                        className="sales-team-assign-plan-container-each primary-font-regular"
                        onClick={() => {
                          navigate(
                            `${PRINCIPAL_COMMERCE_APP_ROUTES?.FIELD_OPS_BEAT_PLAN_ROUTE}?teamMemberId=${eachSales?.id}`
                          );
                        }}
                      >
                        Add BeatPlan By Routes
                      </span>
                      <span
                        className="sales-team-assign-plan-container-each  primary-font-regular"
                        onClick={() =>
                          navigate(
                            `${PRINCIPAL_COMMERCE_APP_ROUTES?.FIELD_OPS_BEAT_PLAN_CUSTOMER}?teamMemberId=${eachSales?.id}`
                          )
                        }
                      >
                        Add BeatPlan By Customers
                      </span>
                    </div>
                  )}
                </Popup>
              )}
            </span>
          ),
        lastUpdated: (
          <span className="last-update-section primary-font-regular">
            {/* {eachSales?.updatedDate ?? '-'} */}
            <span className="date">
              {moment(eachSales?.lastUpdateDate).format('Do MMMM, YYYY')}
            </span>
            <span className="time">
              {moment(eachSales?.lastUpdateDate).format('hh:mm:ss A')}
            </span>
          </span>
        ),
        action: (
          <KebabMenu
            options={[
              {
                icon: SHARED_SVGS.EditIconNew,
                text: 'Edit',
                onClick: () => {
                  setAddSalesTeamDetails((prev) => ({
                    ...prev,
                    name: eachSales?.name ?? '',
                    mobile: eachSales?.mobile ?? '',
                    email: eachSales?.email ?? '',
                    code: eachSales?.employeeCode ?? '',
                    role: eachSales?.roletitle ?? '',
                    type: 'Sales',
                  }));
                  setOpenMemberDrawer({
                    open: true,
                    drawer: 'Edit',
                  });
                },
                fontColor: 'black',
                className: 'custom-kabab-option',
                nativeID: 'generic-table-cell-text',
              },
              {
                icon: eachSales?.isActive
                  ? SHARED_SVGS.SuspendAccessIcon
                  : SHARED_SVGS?.GreenCheckIcon,
                text: eachSales?.isActive ? 'Suspend Access' : 'Re-Active',
                onClick: () => {
                  updateTeamMemberAccessFn(
                    eachSales?.employeeCode,
                    eachSales?.isActive
                  );
                },
                fontColor: eachSales?.isActive ? '#DD360C' : '#07bc0c',
                className: eachSales?.isActive
                  ? 'custom-kabab-option deactivate-item'
                  : 'custom-kabab-option activate-item',
                nativeID: 'generic-table-cell-text',
              },
              {
                icon: SHARED_SVGS.DeleteIconNew,
                text: 'Delete',
                onClick: () => {
                  setWarningModal({
                    open: true,
                    heading: `Delete TeamMember`,
                    description: `Are you sure you want to proceed delete ${eachSales?.name}?`,

                    onClick: () => {
                      updateTeamMemberAccessFn(
                        eachSales?.id,
                        eachSales?.isActive,
                        'delete'
                      );
                    },
                    varient: 'delete',
                  });
                },
                fontColor: '#DD360C',
                className: 'custom-kabab-option delete-item',
                nativeID: 'generic-table-cell-text',
              },
            ]}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            styles={{ marginTop: 5 }}
          />
        ),
      };
    });
  };

  const filterOptions = [
    {
      label: 'Last 7 Days',
      value: 'Last 7 Days',
      icon:
        selectedFilter === 'Last 7 Days'
          ? () => (
              <Icon
                type="antdesign"
                name="check"
                size={20}
                color="#2C9AD9"
                style={{ marginTop: 2 }}
              />
            )
          : undefined,
    },
    {
      label: 'Last 15 Days',
      value: 'Last 15 Days',
      icon:
        selectedFilter === 'Last 15 Days'
          ? () => (
              <Icon
                type="antdesign"
                name="check"
                size={20}
                color="#2C9AD9"
                style={{ marginTop: 2 }}
              />
            )
          : undefined,
    },
    {
      label: 'Last 30 Days',
      value: 'Last 30 Days',
      icon:
        selectedFilter === 'Last 30 Days'
          ? () => (
              <Icon
                type="antdesign"
                name="check"
                size={20}
                color="#2C9AD9"
                style={{ marginTop: 2 }}
              />
            )
          : undefined,
    },
  ];

  const customHeading = () => {
    return (
      <div className="salesTeamLeftCalander" style={{ marginLeft: '16px' }}>
        <style>
          {`
      .css-42y3ld-MuiList-root-MuiMenu-list {
        padding-top: 8px !important;
        padding-bottom: 8px !important;
      }
    `}
        </style>
        <ZoSelect
          options={filterOptions}
          value={selectedFilter}
          onSelectValue={(val) => {
            setSelectedFilter(val);
            // Optional: trigger API or action
          }}
          startAdornment={
            <SHARED_SVGS.CalendarIconComponent width={16} height={16} />
          }
          placeholder="Select Date Range"
          singleSelect
          showIcon={true}
          selectInputStyle={{ minWidth: 100 }}
          customMenuItemStyles={{
            '& .option-container span': {
              width: '16px !important',
            },
          }}
        />
      </div>
    );
  };

  return (
    <>
      <CustomHeader
        left={['heading']}
        customHeading={customHeading()}
        right={[
          'search',
          'filter',
          'refresh',
          'break',
          'other',
          'break',
          'pagination',
        ]}
        filter={{}}
        pagination={{
          startRecord: startRecord,
          endRecord: endRecord,
          totalRecords: fetchTeamMembersResponse?.data?.totalRecords ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(
            (fetchTeamMembersResponse?.data?.totalRecords || 0) / pageSize
          ),
          // lastPage: Math.ceil(
          //   (campaignListResponse?.data?.totalCount || 0) / pageSize
          // ),
          setPageSize: setPageSize,
          pageSize: pageSize,
        }}
        search={{
          placeholderText: 'Search by Team Member, Mobile Number',
          searchActiveScreen: 'campaignScreen',
        }}
        headingStyle={{
          fontFamily: 'Segoe-UI',
          marginLeft: 12,
          lineHeight: 20,
          color: '#595959',
        }}
        refreshOnClickEvent={fetchTeamMembersApi}
        extraJSXElements={[
          <AddMemberDropDown
            openMemberDrawer={openMemberDrawer}
            setOpenMemberDrawer={setOpenMemberDrawer}
          />,
        ]}
      />
      {fetchTeamMembersResponse?.isLoading ? (
        <div className="sales-team-loader-container">
          <TableSkeleton columnCount={4} />
        </div>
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
      <AddSalesTeamDrawer
        openMemberDrawer={openMemberDrawer}
        addSalesTeamDetails={addSalesTeamDetails}
        setAddSalesTeamDetails={setAddSalesTeamDetails}
        setOpen={() => {
          setOpenMemberDrawer({
            open: false,
            drawer: 'New',
          });
          setAddSalesTeamDetails((prev) => ({
            ...prev,
            name: '',
            mobile: '',
            email: '',
            code: '',
            role: '',
            type: '',
          }));
        }}
      />
      {actionToastData.visibility && (
        <ToastNew
          open={actionToastData.visibility}
          type={actionToastData.type}
          onClose={() => dispatch(updateActionToastDataVisibility(false))}
          message={actionToastData.title}
        />
      )}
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
    </>
  );
};
