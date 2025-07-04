import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable, SHARED_SVGS } from '@zonofi/shared';
import { useSalesTeamContainer } from './hooks/use-sales-team-container';
import { KebabMenu } from '@zonofi/zo-components';
import './sales-team-container.scss';

export const SalesTeamContainer: React.FC = () => {
  const { columns, dummySalesTeamData } = useSalesTeamContainer();

  const getColumnData = () => {
    return dummySalesTeamData?.map((eachSales, index) => ({
      sNo: eachSales?.sno,
      teamMember: eachSales?.teamMember?.name,
      role: eachSales?.role,
      plannedMeeting: eachSales?.plannedMeeting,
      achievedMeeting: eachSales?.acheivedMeeting,
      totalSales: eachSales?.TotalSales,
      beatPlan: <span>3</span>,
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
        // extraJSXElements={
        //   [
        //     <AddMemberDropDown/>
        //   ]
        // }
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
    </div>
  );
};
