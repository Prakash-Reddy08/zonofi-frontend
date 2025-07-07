import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable, SHARED_SVGS } from '@zonofi/shared';
import { useSalesTeamContainer } from './hooks/use-sales-team-container';
import { AvatarSizeVariants, KebabMenu, ZoAvatar } from '@zonofi/zo-components';
import './sales-team-container.scss';
import { AddMemberDropDown } from '../add-member-drop-down/add-member-drop-down';
import { AddSalesTeamDrawer } from '../add-sales-team-drawer/add-sales-team-drawer';

export const SalesTeamContainer: React.FC = () => {
  const { columns, dummySalesTeamData, openMemberDrawer, setOpenMemberDrawer } =
    useSalesTeamContainer();

  const getColumnData = () => {
    return dummySalesTeamData?.map((eachSales, index) => ({
      sNo: eachSales?.sno,
      teamMember: (
        <div className="sales-team-container-list">
          <ZoAvatar
            title={
              typeof eachSales.teamMember?.name === 'string'
                ? eachSales?.teamMember?.name
                : 'Default Title'
            }
            shape="round"
            variant={AvatarSizeVariants.LARGE}
          />
          <div className="sales-team-container-list-right">
            <span className="sales-team-container-list-right-name primary-font-regular">
              {eachSales?.teamMember?.name}
            </span>
            <div className="sales-team-container-list-right-below">
              <span className="sales-team-container-list-right-below-mobile primary-font-regular">
                +{eachSales?.teamMember?.mobile}
              </span>
              <span className="sales-team-container-list-right-below-code primary-font-regular">
                • Code:{eachSales?.teamMember?.code}
              </span>
            </div>
          </div>
        </div>
      ),
      role: (
        <span className="sales-team-text primary-font-regular">
          {eachSales?.role}
        </span>
      ),
      plannedMeeting: (
        <span className="sales-team-text primary-font-regular">
          {eachSales?.plannedMeeting}
        </span>
      ),
      achievedMeeting: (
        <span className="sales-team-text primary-font-regular">
          {eachSales?.acheivedMeeting}
        </span>
      ),
      totalSales: (
        <span className="sales-team-text primary-font-regular">
          {eachSales?.TotalSales}
        </span>
      ),
      beatPlan:
        eachSales?.beatPlanning ?? 0 > 0 ? (
          <span className="sales-team-beat-plan primary-font-semibold">
            {eachSales?.beatPlanning}
          </span>
        ) : (
          <span className="sales-team-beat-plan primary-font-semibold">
            +Assign
          </span>
        ),
      action: (
        <KebabMenu
          options={[
            {
              icon: SHARED_SVGS.EditIcon,
              text: 'Edit',
              onClick: () => {},
              fontColor: 'black',
            },
            {
              icon: SHARED_SVGS.SuspendAccessIcon,
              text: 'Suspend Access',
              onClick: () => {},
              fontColor: '#DD360C',
            },
            {
              icon: SHARED_SVGS.DeleteIcon,
              text: 'Delete',
              onClick: () => {},
              fontColor: '#DD360C',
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
        />
      ),
    }));
  };
  return (
    <div className="sales-team-container">
      <CustomHeader
        left={['heading']}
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
          startRecord: 0,
          endRecord: 0,
          totalRecords: 0,
          setPageNo: (pageNo) => {
            // updatePreferences({ pageNo });
          },
          pageNo: 0,
          lastPage: 0,
          // lastPage: Math.ceil(
          //   (campaignListResponse?.data?.totalCount || 0) / pageSize
          // ),
          setPageSize: (val) => {
            // updatePreferences({ pageSize: val, pageNo: 1 });
          },
          pageSize: 0,
        }}
        search={{
          placeholderText: 'Search by Campaign Name',
          searchActiveScreen: 'campaignScreen',
        }}
        headingStyle={{
          fontFamily: 'Segoe-UI',
          marginLeft: 12,
          lineHeight: 20,
          color: '#595959',
        }}
        heading={{
          text: 'Last Updated at 4th July, 2025 05:14:17 AM',
          fontSize: 14,
        }}
        extraJSXElements={[
          <AddMemberDropDown
            openMemberDrawer={openMemberDrawer}
            setOpenMemberDrawer={setOpenMemberDrawer}
          />,
        ]}
      />
      <div className="sales-team-container-table">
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
      </div>
      <AddSalesTeamDrawer
        open={openMemberDrawer}
        setOpen={() => {
          setOpenMemberDrawer(false);
        }}
      />
    </div>
  );
};
