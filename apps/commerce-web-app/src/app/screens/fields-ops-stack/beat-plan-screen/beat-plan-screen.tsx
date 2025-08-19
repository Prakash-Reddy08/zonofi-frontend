import React, { useMemo } from 'react';
import './beat-plan-screen.scss';
import { useBeatPlan } from './hooks/use-beat-plan-screen';
import {
  BeatPlanCalendarView,
  BeatPlanHeaderTools,
  MultiRouteSelect,
} from '@zonofi/beat-plans-stack';
import {
  BeatPlanViewType,
  SiftScreenEnum,
  dispatch,
  updateActionToastDataVisibility,
  updateColumnToggleState,
  EpochScreenType,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  CustomSvg,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
  Avatar,
  Hoverable,
  WarningModal,
  ToastNew,
  CFA_COMMERCE_APP_ROUTES,
  ChipsListItem,
  Chips,
  CustomPopUp,
} from '@zonofi/shared';
import {
  AppliedSiftFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { FieldsOpsHeader } from '../fields-ops-header/fields-ops-header';
import './beat-plan-screen.scss';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import { Button } from '@mui/material';
import { GetString, KebabMenu } from '@zonofi/zo-components';
import { getCalculatedAmount, titleTruncate } from '@zonofi/common';
import _ from 'lodash';
import moment from 'moment';

export const BeatPlanScreen: React.FC = () => {
  const {
    teamMembersList,
    routesList,
    beatPlanByRoute,
    pageSize,
    onSelectPage,
    pageNo,
    getUserViewPreferenceResponse,
    beatPlanViewType,
    setBeatPlanViewType,
    beatPlansListViewData,
    totalCount,
    fetchBeatPlanByRoute,
    teamMemberData,
    routesData,
    startRecord,
    endRecord,
    columns,
    handleKeyEnter,
    onClearSearch,
    updatePreferences,
    isPeriodic,
    setIsPeriodic,
    currentMonth,
    isSearchEntered,
    prevMonth,
    nextMonth,
    getRange,
    goToCustomers,
    navigateToBeatPlanDetails,
    actionToastData,
    warningModal,
    setWarningModal,
    onDeleteBeatPlan,
    navigate,
    searchText,
    dispalySearchResult,
    selectedRouteIds,
    setSelectedRouteIds,
    selectedFolderId,
    setSelectedFolderId,
    additionalColumns,
    setBeatPlanListConfig,
    beatPlanListConfig,
    isBeatPlanHover,
    setIsBeatPlanHover,
  } = useBeatPlan();

  const renderHeaderLeftContent = () => {
    return (
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <div className="beat-plan-date-nav">
          <button
            className="beat-plan-date-nav-arrow"
            onClick={prevMonth}
            style={{ marginRight: -3 }}
          >
            <ArrowBackIos fontSize="small" sx={{ width: 16, height: 16 }} />
          </button>

          <span className="beat-plan-date-month-year primary-font-regular">
            {currentMonth.format('MMMM YYYY')}
          </span>

          <button className="beat-plan-date-nav-arrow" onClick={nextMonth}>
            <ArrowForwardIos fontSize="small" sx={{ width: 16, height: 16 }} />
          </button>
        </div>
        <div
          style={{
            height: 24,
            width: 1,
            ...globalStyles.mL12,
            ...globalStyles.mR12,
            backgroundColor: '#BFBFBF',
          }}
        />

        <MultiRouteSelect
          options={routesData}
          showRoutes={true}
          selectedRouteIds={selectedRouteIds}
          setSelectedRouteIds={setSelectedRouteIds}
          selectedFolderId={selectedFolderId}
          setSelectedFolderId={setSelectedFolderId}
        />
      </div>
    );
  };

  const COLORS = [
    '#B784FF', // purple
    '#008069', // teal
    '#FFD93D', // yellow
    '#FF6B6B', // red
    '#4ECDC4', // mint
    '#FFA500', // orange
    '#6A5ACD', // slate
  ];

  const teamColors = useMemo(() => {
    const data = beatPlansListViewData?.data || [];
    const uniqueNames = Array.from(
      new Set(data.map((item) => item.teamMemberName || '<Unknown>')),
    );
    return uniqueNames.reduce<Record<string, string>>((map, name, idx) => {
      map[name] = COLORS[idx % COLORS.length];
      return map;
    }, {});
  }, [beatPlansListViewData]);

  const getColumnData = () => {
    return beatPlansListViewData?.data?.map((item, index) => {
      const dynamicSegments: ChipsListItem[] =
        item?.dynamicSegments && item?.dynamicSegments.length > 0
          ? item.dynamicSegments.map((segment) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: segment.segmentName,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];
      const segments: ChipsListItem[] =
        item?.customerGroupSegments && item?.customerGroupSegments.length > 0
          ? item.customerGroupSegments.map((segment) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: segment.name,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];

      const tmName = item.teamMemberName || '<Not-Available>';
      const tmColor = teamColors[tmName] || '#000';

      const getListPopupup = (
        items: { title: string; value: any }[],
        id: string,
      ) => {
        const renderListItem = (title: string, value: any) => (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
            }}
          >
            <GetString
              text={title}
              fontSize="14px"
              fontColor="#32A7E8"
              style={{
                textDecoration: 'underline',
                textDecorationColor: '#32A7E8',
              }}
            />
            <GetString text={value} fontSize="14px" fontColor="#8C8C8C" />
          </div>
        );
        return items?.length > 2 ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              gap: 8,
            }}
          >
            <>
              {items?.slice(0, 2)?.map((i) => renderListItem(i.title, i.value))}
            </>
            <CustomPopUp
              icon={
                <GetString
                  text={`+ ${items?.length - 2}`}
                  fontSize="14px"
                  fontColor="#32A7E8"
                />
              }
              open={isBeatPlanHover.id === id && isBeatPlanHover.open}
              event="click"
              arrow={false}
              onOpen={() => setIsBeatPlanHover({ id, open: true })}
              onClose={() => setIsBeatPlanHover({ id: '', open: false })}
              content={
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexColumn,
                    gap: 8,
                  }}
                >
                  {items?.map((i) => renderListItem(i.title, i.value))}
                </div>
              }
            />
          </div>
        ) : (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              gap: 8,
            }}
          >
            {items?.map((i) => renderListItem(i.title, i.value))}
          </div>
        );
      };

      return {
        date: item?.scheduleDate
          ? moment(item?.scheduleDate).format('DD/MM/YYYY')
          : '-',
        route: item?.customerGroupRoutes?.[0]?.name ?? '-',
        customer: (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              cursor: 'pointer',
            }}
          >
            <Avatar cfa size={32} title={item?.customerName ?? 'N/A'} />
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
                ...globalStyles.mL8,
              }}
            >
              <GetString
                text={
                  item?.customerName && !_.isEmpty(item?.customerName)
                    ? titleTruncate(item?.customerName, 35)
                    : '<Not-Available>'
                }
                fontSize="14px"
              />

              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.alignItemsCenter,
                }}
              >
                <GetString
                  text={item?.customerCompanyName ?? '<Not-Available>'}
                  fontColor="#8C8C8C"
                  fontSize="12px"
                />
                <GetString
                  text={`• ${item?.customerPhone ?? ''}`}
                  fontSize="12px"
                  style={{ ...globalStyles.mL4 }}
                  fontColor="#8C8C8C"
                />
              </div>
            </div>
          </div>
        ),
        dynamicSegment: <Chips tags={dynamicSegments} limit={2} />,
        segment: <Chips tags={segments} limit={2} />,
        teamMembers: (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              cursor: 'pointer',
            }}
          >
            <div style={{ color: tmColor }}>
              <SHARED_SVGS.AvatarNew />
            </div>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
                ...globalStyles.mL8,
              }}
            >
              <GetString
                text={
                  item?.teamMemberName && !_.isEmpty(item?.teamMemberName)
                    ? titleTruncate(item?.teamMemberName, 35)
                    : '<Not-Available>'
                }
                fontSize="14px"
              />

              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.alignItemsCenter,
                }}
              >
                <GetString
                  text={item?.teamMemberPhone ?? '<Not-Available>'}
                  fontColor="#8C8C8C"
                  fontSize="12px"
                />
              </div>
            </div>
          </div>
        ),
        actualVisitDate:
          item?.visit?.[0]?.checkInTime &&
          !_.isEmpty(item?.visit?.[0]?.checkInTime)
            ? moment(item?.visit?.[0]?.checkInTime)?.format(
                'DD/MM/YYYY, hh:mm A',
              )
            : '',
        status:
          item?.visit?.[0]?.checkInTime &&
          !_.isEmpty(item?.visit?.[0]?.checkInTime) ? (
            <GetString
              text={'Visited'}
              fontSize="12px"
              style={{
                backgroundColor: '#CCEFE0',
                padding: '4px 8px',
                borderRadius: '4px',
              }}
            />
          ) : (
            ''
          ),
        reason: '-',
        orders: getListPopupup(
          item?.order?.map((i) => ({
            title: i?.refOrderNumber,
            value: getCalculatedAmount(i?.totalWithTax?.toString()),
          })) ?? [],
          item?.id,
        ),
        payments: getListPopupup(
          item?.payment?.map((i) => ({
            title: i?.paymentRefCode,
            value: getCalculatedAmount(i?.amountPaid?.toString()),
          })) ?? [],
          item?.id,
        ),
      };
    });
  };

  return (
    <>
      {beatPlanViewType === BeatPlanViewType.CALENDAR_VIEW ? (
        <BeatPlanCalendarView
          eventsByRoute={beatPlanByRoute?.data}
          isDataLoading={beatPlanByRoute?.isLoading}
          routesList={routesList}
          onFetchByRoute={fetchBeatPlanByRoute}
          routesData={routesData}
          beatPlanViewType={beatPlanViewType}
          setBeatPlanViewType={setBeatPlanViewType}
          FieldsOpsHeader={FieldsOpsHeader}
        />
      ) : (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColumn,
            flex: 1,
            overflow: 'hidden',
          }}
        >
          <FieldsOpsHeader />
          <div className="beat-plan-screen">
            <CustomHeader
              left={['other']}
              right={[
                'search',
                'break',
                'filter',
                'break',
                'pagination',
                'break',
                'columns',
                'break',
                'customComponent',
              ]}
              pagination={{
                startRecord: startRecord,
                endRecord: endRecord,
                totalRecords: totalCount,
                setPageNo: (number) => {
                  updatePreferences({ pageNo: number });
                },
                pageNo: pageNo,
                lastPage: Math.ceil(totalCount / pageSize),
                pageSize: pageSize,
                setPageSize: onSelectPage,
              }}
              filter={{
                listInputItemOptions: [],
              }}
              customComponents={[
                <BeatPlanHeaderTools
                  beatPlanViewType={beatPlanViewType}
                  setBeatPlanViewType={setBeatPlanViewType}
                  showCreateBeatPlans={false}
                />,
              ]}
              search={{
                handleKeyEnter: handleKeyEnter,
                renderSearchCard: () => null,
                onCancelSearch: onClearSearch,
                searchData: [],
                showSearchCard: false,
                isLoading: false,
                showEnterIcon: true,
                placeholderText: 'Search by Segment Name',
              }}
              SiftScreenType={SiftScreenEnum.BEAT_PLANS_SCREEN}
              columnsFilter={{
                columns: additionalColumns,
                setColumns: (val) => {
                  setBeatPlanListConfig({
                    ...beatPlanListConfig,
                    [val.key]: {
                      ...beatPlanListConfig[val.key],
                      isVisible: !beatPlanListConfig[val.key]?.isVisible,
                    },
                  });
                },
              }}
              extraJSXElements={[renderHeaderLeftContent()]}
            />
            <AppliedSiftFilterView
              epochScreenType={EpochScreenType.BEAT_PLANS}
            />
            {searchText && dispalySearchResult && (
              <div className="beat-plan-count-result-container">
                <span className="beat-plan-count-result-container-text primary-font-regular">
                  {beatPlansListViewData?.data?.length} result found{' '}
                </span>
                <span
                  onClick={onClearSearch}
                  className="beat-plan-count-result-container-clear primary-font-regular"
                >
                  clear
                </span>
              </div>
            )}

            <div className="beat-plan-list-table-view">
              {beatPlansListViewData?.isLoading ? (
                <div className="dynamic-segments-table-loading-view">
                  <TableSkeleton columnCount={5} />
                </div>
              ) : beatPlansListViewData?.data?.length === 0 &&
                isSearchEntered ? (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoSearchResultsImage}
                  heading={'No Search Results Found'}
                  text={
                    'We couldn’t find any segments matching your search. Try a different keyword.'
                  }
                  textContainerStyles={{
                    width: '380px',
                  }}
                  button={null}
                />
              ) : beatPlansListViewData?.data?.length === 0 ? (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoRoutes}
                  heading={'No Beat Plans'}
                  text={'We do not found any beat plans scheduled this month'}
                  textContainerStyles={{
                    width: '380px',
                  }}
                  button={
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenterJcCenter,
                      }}
                    >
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
                          navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN);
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
                          text="Create by Routes"
                          fontSize="14px"
                          fontStyle="semibold"
                          fontColor="#fff"
                        />
                      </Button>
                      <GetString
                        text="or"
                        fontSize="12px"
                        fontColor="#8C8C8C"
                        style={{
                          ...globalStyles.mL12,
                          ...globalStyles.mR12,
                        }}
                      />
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
                          navigate(
                            CFA_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_CUSTOMER,
                          );
                        }}
                        sx={{
                          color: '#32A7E8',
                          textTransform: 'none',
                          border: '1px solid #32A7E8',
                          backgroundColor: 'transparent',
                          borderColor: '#32A7E8',
                          padding: '12px 16px',
                          '&:hover': {
                            color: '#32A7E8',
                            backgroundColor: 'transparent',
                            borderColor: '#32A7E8',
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
                          text="Create by Customers"
                          fontSize="14px"
                          fontStyle="semibold"
                          fontColor="#32A7E8"
                        />
                      </Button>
                    </div>
                  }
                />
              ) : (
                <AllInclusiveTable
                  columns={columns}
                  data={getColumnData() || []}
                  overrideCellWidth={true}
                  customStyles={{
                    borderTop: '1px solid #EEEFF2',
                    borderBottom: '1px solid #EEEFF2',
                  }}
                  wrapperClassName={'customer-data-table'}
                />
              )}
            </div>
          </div>
        </div>
      )}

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
        warningIcon={SHARED_PNGS.DeleteFolder}
      />
    </>
  );
};
