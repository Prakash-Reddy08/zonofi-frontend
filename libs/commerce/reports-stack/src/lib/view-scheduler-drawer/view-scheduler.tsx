import React, { useContext, useState, useEffect } from 'react';
import { DrawerWrapper } from '@zonofi/commerce-common';
import {
  ThemeContext,
  globalStyles,
  AllInclusiveTable,
  TableSkeleton,
  SHARED_SVGS,
  CustomSvg,
} from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetSchedulersQuery,
  getConfigByTableKey,
  FrequencyEnum,
  getPrincipalWorkspaceDetails,
  Scheduler,
  useCreateSchedulerMutation,
  useLazyActiveSchedulersQuery,
  clearAppliedFilter,
  dispatch,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import './styles.scss';

import { useReactTableCell } from '@zonofi/seller-utilities';
import { SchedulerHeader } from '../scheduler-header/scheduler-header';
import { titleTruncate } from '@zonofi/common';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import Popup from 'reactjs-popup';
import _ from 'lodash';
import { ReportType } from '../../model';

interface successModal {
  successMsg: string;
  heading: string;
  open: boolean;
}
interface ViewSchedulerProps {
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setCreateScheduleDrawerOpen: (val: boolean) => void;
  drawerOpen: boolean;
  reportType: ReportType;
  reportId: string;
  setSelectedSchedule: (val: Scheduler | undefined) => void;
  setSuccessModal: React.Dispatch<successModal>;
  toastData: () => JSX.Element;
  reportHeadingLabel: string;
}

export const ViewScheduler: React.FC<ViewSchedulerProps> = ({
  setDrawerOpen,
  setCreateScheduleDrawerOpen,
  drawerOpen,
  reportType,
  reportId,
  setSelectedSchedule,
  setSuccessModal,
  toastData,
  reportHeadingLabel,
}) => {
  const { theme } = useContext(ThemeContext);
  const [fetchSchedulers, schedulersReponse] = useLazyGetSchedulersQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [popup, setPopup] = useState({
    id: '',
    open: false,
  });
  const [selectedData, setSelectedData] = useState<Scheduler>();

  const [fetchScedulersAction, scedulersActionResponse] =
    useCreateSchedulerMutation();

  const [activeScheduler, activeScheduleResponse] =
    useLazyActiveSchedulersQuery();

  const columnConfig = useAppSelector(getConfigByTableKey('scheduler'));

  const fetchSchedulers_ = () => {
    fetchSchedulers({
      sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
      reportId,
      isSeller: reportType === ReportType.CFA_ORDER_REPORT ? true : false,
    });
  };

  useEffect(() => {
    if (reportId) {
      fetchSchedulers_();
    }
  }, [drawerOpen, reportId]);

  const convertTo12HourFormat = (time24: string) => {
    let [hours, minutes] = time24.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;

    return `at ${hours}:${minutes.toString().padStart(2, '0')} ${period}`;
  };

  const renderScheduledString = (
    frequency: FrequencyEnum,
    scheduleTimings: {
      monthlyDate?: string;
      weeklyDay?: string;
      time?: string;
    }
  ) => {
    switch (frequency) {
      case FrequencyEnum.DAILY:
        return convertTo12HourFormat(scheduleTimings?.time ?? '');
      case FrequencyEnum.MONTHLY:
        return `On ${scheduleTimings?.monthlyDate} ${convertTo12HourFormat(
          scheduleTimings?.time ?? ''
        )}`;
      case FrequencyEnum.WEEKLY:
        return `On ${scheduleTimings?.weeklyDay} ${convertTo12HourFormat(
          scheduleTimings?.time ?? ''
        )}`;
      default:
        return '';
    }
  };

  useEffect(() => {
    if (activeScheduleResponse?.isSuccess) {
      setSuccessModal &&
        setSuccessModal({
          open: true,
          heading: 'Report Activated Successfully!',
          successMsg: `The ${reportType} Order Report has been successfully Activated ${
            selectedData
              ? renderScheduledString(
                  selectedData?.frequency,
                  selectedData?.scheduleTimings
                )
              : ''
          }`,
        });
      // setDrawerOpen(false)
    }
  }, [activeScheduleResponse]);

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

  const renderTitle = (
    heading: string,
    description: string,
    textDecoration = 'none'
  ) => {
    return (
      <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
        <div
          style={{
            ...theme.fontConfig.semiBold,
            ...globalStyles.font14,
            lineHeight: '19px',
            whiteSpace: 'normal',
            textDecoration,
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

  React.useEffect(() => {
    if (scedulersActionResponse?.isSuccess) {
      fetchSchedulers_();
    }
  }, [scedulersActionResponse]);

  const isActive = selectedData?.isActive === 1 ? true : false;

  const getPayload = (scheduler: Scheduler) => ({
    workspaceId,
    sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
    reportId: reportId,
    frequency: scheduler.frequency,
    schedulerId: scheduler.id,
    scheduleTimings: scheduler.scheduleTimings,
    filters: scheduler.filters,
    recepientIds: scheduler.recepientIds,
  });

  const actions = [
    {
      icon: SHARED_SVGS.EditIconComponent,
      text: 'Edit',
      iconColor: '#808285',
      textColor: theme.text.primary,
      action: (scheduler: Scheduler) => {
        setSelectedSchedule(scheduler);
        setDrawerOpen(false);
        setCreateScheduleDrawerOpen(true);
      },
    },
    {
      icon: SHARED_SVGS.ExecuteIcon,
      text: 'Execute Now',
      iconColor: '#808285',
      textColor: theme.text.primary,
      action: (scheduler: Scheduler) => {
        activeScheduler({
          workspaceId,
          sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
          schedulerId: scheduler.id,
        });
      },
    },
    ...[
      isActive
        ? {
            icon: SHARED_SVGS.DeactivateIcon,
            text: 'Deactivate',
            iconColor: '#DD360C',
            textColor: '#DD360C',
            action: (scheduler: Scheduler) => {
              const payload = {
                ...getPayload(scheduler),
                isArchived: false,
                deactivate: true,
              };
              fetchScedulersAction(payload);
            },
          }
        : {
            icon: SHARED_SVGS.DeactivateIcon,
            text: 'Reactivate',
            iconColor: '#00C17F',
            textColor: '#00C17F',
            action: (scheduler: Scheduler) => {
              const payload = {
                ...getPayload(scheduler),
                isArchived: false,
                deactivate: false,
              };
              fetchScedulersAction(payload);
            },
          },
    ],
    {
      icon: SHARED_SVGS.DeleteIconComponent,
      text: 'Delete',
      iconColor: '#DD360C',
      textColor: '#DD360C',
      action: (scheduler: Scheduler) => {
        const payload = {
          ...getPayload(scheduler),
          isArchived: true,
        };
        fetchScedulersAction(payload);
      },
    },
  ];

  const getRowCellDataMap = (data: Scheduler[]) => {
    return data.map((item: Scheduler) => {
      let filtersString = '';
      item?.filters?.forEach((x) => {
        if (x?.filter !== 'isSeller' && x?.filter !== 'sellerWorkspaceId') {
          filtersString =
            filtersString + `${x?.filter === 'cfaIds' ? 'CFAS' : x?.filter}: `;
          const nameOfStrings = x?.name?.join(', ');
          filtersString = filtersString + `${nameOfStrings}; `;
        }
      });

      return {
        scheduleName: (
          <div
            style={{
              color: '#33A7E8',
              ...theme.fontConfig.regular,
              ...globalStyles.mL38,
              cursor: 'pointer',
            }}
            onClick={() => {
              setSelectedSchedule(item);
              setDrawerOpen(false);
              setCreateScheduleDrawerOpen(true);
            }}
          >
            {renderTitle(
              `${reportType} Order Report`,
              _.isEmpty(filtersString) ? '-' : filtersString,
              'underline'
            )}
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
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              ...globalStyles.mL80,
            }}
          >
            <Popup
              open={popup?.id === item?.id?.toString() && popup.open}
              on={['click', 'hover']}
              onOpen={() => {
                setPopup({
                  open: true,
                  id: item?.id,
                });
                setSelectedData(item);
              }}
              onClose={() => {
                setPopup({
                  open: false,
                  id: '',
                });
              }}
              trigger={
                <div
                  className="kabab-icon-container"
                  style={{
                    ...(popup?.id === item?.id?.toString()
                      ? { ...theme.filterButton.selected }
                      : {}),
                  }}
                >
                  <Icon
                    type={'entypo'}
                    name={'dots-three-vertical'}
                    size={16}
                    color={
                      popup?.id === item?.id
                        ? theme.filterButton.selected.borderColor
                        : theme.filter.text
                    }
                  />
                </div>
              }
              arrowStyle={{
                color: 'transparent',
              }}
              position={['bottom right', 'bottom left', 'top center']}
            >
              <div
                className="popup-action-container"
                style={{
                  borderColor: theme.enableEdit ? '#474747' : '#C9CCD680',
                  backgroundColor: theme.enableEdit ? '#21222b' : theme.primary,
                  height: 170,
                }}
              >
                {actions?.map((action) => {
                  const text_ = action?.text;

                  return (
                    <div
                      className="action-Item"
                      style={{ height: 42 }}
                      onClick={() => {
                        action.action(item);
                        setPopup({
                          open: false,
                          id: '',
                        });
                      }}
                    >
                      <CustomSvg
                        colors={{ fill: action?.iconColor }}
                        width={20}
                        height={20}
                        svg={action.icon}
                      />
                      <p
                        style={{
                          ...theme.fontConfig.regular,
                          color: action.textColor,
                          ...globalStyles.mL10,
                        }}
                        className="comms-font-size-regular"
                      >
                        {text_}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Popup>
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
          setCreateScheduleDrawerOpen={(val) => {
            setSelectedSchedule(undefined);
            dispatch(clearAppliedFilter());
            setCreateScheduleDrawerOpen(val);
          }}
          reportHeadingLabel={reportHeadingLabel}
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
              headerPaddingLeft={51}
            />
          ) : (
            <EmptyView
              image={SVGS.NoProducts}
              header={'No Schedulers Found.'}
              subHeader={''}
            />
          )}
        </div>
        {toastData()}
      </main>
    );
  };

  return (
    <DrawerWrapper open={drawerOpen} onClose={() => setDrawerOpen(false)}>
      {renderSchedulerView()}
    </DrawerWrapper>
  );
};
