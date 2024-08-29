import React, { useContext, useState, useEffect } from 'react';
import { DrawerWrapper } from '@zonofi/commerce-common';
import {
  ThemeContext,
  globalStyles,
  AllInclusiveTable,
  TableSkeleton,
} from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetSchedulersQuery,
  getConfigByTableKey,
  SchedulersResponse,
  FrequencyEnum,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import './styles.scss';

import { useReactTableCell } from '@zonofi/seller-utilities';
import { SchedulerHeader } from '../scheduler-header/scheduler-header';
import { titleTruncate } from '@zonofi/common';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';

interface ViewSchedulerProps {
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setCreateScheduleDrawerOpen: (val: boolean) => void;
  drawerOpen: boolean;
  reportType: string;
  reportId: string;
}

export const ViewScheduler: React.FC<ViewSchedulerProps> = ({
  setDrawerOpen,
  setCreateScheduleDrawerOpen,
  drawerOpen,
  reportType,
  reportId,
}) => {
  const { theme } = useContext(ThemeContext);
  const [fetchSchedulers, schedulersReponse] = useLazyGetSchedulersQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);

  const columnConfig = useAppSelector(getConfigByTableKey('scheduler'));

  useEffect(() => {
    fetchSchedulers({
      sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
      reportId,
    });
  }, [drawerOpen]);

  const getTag = (mainText: string, background: string, color: string) => (
    <div
      style={{
        backgroundColor: background,
        borderColor: 'transparent',
        borderRadius: 5,
        paddingLeft: 4,
        paddingRight: 4,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        height: 17,
      }}
    >
      <div
        style={{
          color: color,
          fontSize: 10,
          ...theme.fontConfig.bold,
          lineHeight: 25,
        }}
      >
        {mainText}
      </div>
    </div>
  );

  const convertTo12HourFormat = (time24: string) => {
    let [hours, minutes] = time24.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;

    return `at ${hours}:${minutes.toString().padStart(2, '0')} ${period}`;
  };

  const renderScheduledString = (
    frequency: FrequencyEnum,
    scheduleTimings: {
      date?: string;
      day?: string;
      time?: string;
    }
  ) => {
    switch (frequency) {
      case FrequencyEnum.DAILY:
        return convertTo12HourFormat(scheduleTimings?.time ?? '');
      case FrequencyEnum.MONTHLY:
        return `On ${scheduleTimings?.date} ${convertTo12HourFormat(
          scheduleTimings?.time ?? ''
        )}`;
      case FrequencyEnum.WEEKLY:
        return `On ${scheduleTimings?.day} ${convertTo12HourFormat(
          scheduleTimings?.time ?? ''
        )}`;
      default:
        return '';
    }
  };

  const renderTitle = (heading: string, description: string) => {
    return (
      <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
        <div
          style={{
            ...theme.fontConfig.semiBold,
            ...globalStyles.font14,
            lineHeight: '19px',
            whiteSpace: 'normal',
          }}
        >
          {heading}
        </div>
        <div
          style={{
            ...theme.fontConfig.regular,
            ...globalStyles.font12,
            color: '#676769',
            ...globalStyles.mT2,
            width: 240,
            whiteSpace: 'normal',
            wordWrap: 'break-word',
          }}
        >
          {titleTruncate(description ?? '<Not-Available>', 80)}
        </div>
      </div>
    );
  };

  const getRowCellDataMap = (data: SchedulersResponse[]) => {
    return data.map((item: SchedulersResponse) => {
      let filtersString = '';
      item?.filters?.forEach((x) => {
        filtersString = filtersString + `${x?.filter?.toUpperCase()}s: `;
        const nameOfStrings = x?.name?.join(', ');
        filtersString = filtersString + `${nameOfStrings}; `;
      });
      return {
        scheduleName: (
          <div style={{ ...globalStyles.mL32 }}>
            {renderTitle(`${reportType} Order Report`, filtersString)}
          </div>
        ),
        frequency: renderTitle(
          item?.frequency,
          renderScheduledString(item?.frequency, item?.scheduleTimings)
        ),
        sentToTeamMembers: (
          <div
            style={{
              ...theme.fontConfig.regular,
              ...globalStyles.font12,
              color: '#676769',
              ...globalStyles.mT2,
              maxWidth: 180,
              width: 'auto',
              whiteSpace: 'normal',
              wordWrap: 'break-word',
            }}
          >
            {item?.recepientIds?.map((x) => x?.name)?.join(', ')}
          </div>
        ),
        status:
          item?.isActive === 1
            ? getTag(
                'ACTIVE',
                theme.orderStatusTags.submitted.backgroundColor,
                theme.orderStatusTags.submitted.text
              )
            : getTag(
                'INACTIVE',
                theme.orderStatusTags.cancelled.backgroundColor,
                theme.orderStatusTags.cancelled.text
              ),
        action: (
          <div
            style={{
              cursor: 'pointer',
              ...globalStyles.displayFlex,
              ...globalStyles.justifyContentFlexEnd,
              ...globalStyles.mR10,
            }}
            onClick={() => {}}
          >
            <Icon
              type="entypo"
              name="chevron-thin-right"
              size={24}
              color={'#808285'}
            />
          </div>
        ),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const renderSchedulerView = () => {
    return (
      <main className="chat-drawer-main scheduler-view-container">
        <SchedulerHeader
          onClose={() => setDrawerOpen(false)}
          reportType={reportType}
          isBackShow={false}
          setViewSchedulersDrawerOpen={setDrawerOpen}
          setCreateScheduleDrawerOpen={setCreateScheduleDrawerOpen}
        />

        <div className="scheduler-view-selection-container">
          {schedulersReponse?.isLoading ? (
            <div style={{ height: '100vh', display: 'flex' }}>
              <TableSkeleton columnCount={5} />
            </div>
          ) : schedulersReponse?.data && schedulersReponse?.data?.length > 0 ? (
            <AllInclusiveTable
              columns={columns}
              data={getRowCellDataMap(schedulersReponse?.data ?? [])}
              wrapperClassName={'fixActionColumn'}
              headerPaddingLeft={45}
            />
          ) : (
            <EmptyView
              image={SVGS.NoProducts}
              header={'No Schedulers Found.'}
              subHeader={''}
            />
          )}
        </div>
      </main>
    );
  };

  return (
    <DrawerWrapper open={drawerOpen} onClose={() => setDrawerOpen(false)}>
      {renderSchedulerView()}
    </DrawerWrapper>
  );
};
