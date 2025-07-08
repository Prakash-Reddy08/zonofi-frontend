import React from 'react';
import './beat-plan-screen.scss';
import { useBeatPlan } from './hooks/use-beat-plan-screen';
import {
  BeatPlanCalendarView,
  BeatPlanHeaderTools,
} from '@zonofi/beat-plans-stack';
import {
  BeatPlanViewType,
  SiftScreenEnum,
  dispatch,
  updateActionToastDataVisibility,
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
import { titleTruncate } from '@zonofi/common';
import _ from 'lodash';

export const BeatPlanScreen: React.FC = () => {
  const {
    teamMembersList,
    routesList,
    beatPlanByRoute,
    beatPlanByTeamMember,
    pageSize,
    onSelectPage,
    pageNo,
    getUserViewPreferenceResponse,
    beatPlanViewType,
    setBeatPlanViewType,
    beatPlansListViewData,
    totalCount,
    fetchBeatPlanByRoute,
    fetchBeatPlanByTeamMember,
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
  } = useBeatPlan();

  const renderHeaderLeftContent = () => {
    return (
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        {['Periodic', 'Non Periodic']?.map((option) => (
          <div
            className={`beat-plan-periodic-button primary-font-regular ${
              (option === 'Periodic' && isPeriodic) ||
              (option === 'Non Periodic' && !isPeriodic)
                ? 'beat-plan-periodic-button-selected'
                : 'beat-plan-periodic-button-default'
            }`}
            onClick={() => {
              if (option === 'Non Periodic') {
                setIsPeriodic(false);
              } else {
                setIsPeriodic(true);
              }
            }}
          >
            {option}
          </div>
        ))}
        {isPeriodic && (
          <>
            <div
              style={{
                height: 24,
                width: 1,
                ...globalStyles.mL12,
                ...globalStyles.mR12,
                backgroundColor: '#BFBFBF',
              }}
            />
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
                <ArrowForwardIos
                  fontSize="small"
                  sx={{ width: 16, height: 16 }}
                />
              </button>
            </div>
          </>
        )}
      </div>
    );
  };

  const getColumnData = () => {
    return beatPlansListViewData?.data?.map((item, index) => ({
      teamMembers: (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            cursor: 'pointer',
          }}
        >
          <Avatar cfa size={32} title={item?.employeeName ?? 'N/A'} />
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
              ...globalStyles.mL8,
            }}
          >
            <Hoverable>
              {(hovered) => (
                <GetString
                  onClick={() => {
                    navigateToBeatPlanDetails(item?.id);
                  }}
                  text={
                    item?.employeeName && !_.isEmpty(item?.employeeName)
                      ? titleTruncate(item?.employeeName, 35)
                      : '<Not-Available>'
                  }
                  fontSize="14px"
                  style={{
                    cursor: 'pointer',
                    ...(hovered
                      ? {
                          color: '#32A7E8',
                          textDecoration: 'underline',
                          textDecorationColor: '#32A7E8',
                        }
                      : {}),
                  }}
                />
              )}
            </Hoverable>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.alignItemsCenter,
              }}
            >
              <GetString
                text={item?.employeeName ?? '<Not-Available>'}
                fontColor="#8C8C8C"
                fontSize="12px"
              />
              <GetString
                text={`• ${item?.userType ?? ''}`}
                fontSize="12px"
                style={{ ...globalStyles.mL4 }}
                fontColor="#8C8C8C"
              />
            </div>
          </div>
        </div>
      ),
      frequency: item?.frequency,
      dateRange: getRange({
        startDate: item?.startDate,
        endDate: item?.endDate,
      }),
      routes: item?.routeCount ?? '-',
      customers: item?.customerCount ?? '-',

      actions: (
        <KebabMenu
          options={[
            {
              icon: SHARED_SVGS.EditIcon,
              text: 'Edit',
              onClick: () => {
                navigateToBeatPlanDetails(item?.id);
              },
              fontColor: 'black',
            },
            {
              icon: SHARED_SVGS?.TrashIcon,
              size: 16,
              text: 'Delete',
              onClick: () => {
                setWarningModal({
                  open: true,
                  heading: `Delete Beat Plan`,
                  description: `Are you sure you want to delete ${item?.employeeName} beat plan?`,
                  onClick: () => {
                    onDeleteBeatPlan(item?.id);
                  },
                  varient: 'delete',
                });
              },
              fontColor: '#DD360C',
            },
          ]}
          styles={{ width: '104px' }}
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
    <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
      <FieldsOpsHeader />
      <div className="beat-plan-screen">
        {beatPlanViewType === BeatPlanViewType.CALENDAR_VIEW ? (
          <BeatPlanCalendarView
            eventsByRoute={beatPlanByRoute?.data}
            eventsByMember={beatPlanByTeamMember?.data}
            teamMembersList={teamMembersList}
            routesList={routesList}
            onFetchByRoute={fetchBeatPlanByRoute}
            onFetchByMember={fetchBeatPlanByTeamMember}
            routesData={routesData}
            teamMemberData={teamMemberData}
            beatPlanViewType={beatPlanViewType}
            setBeatPlanViewType={setBeatPlanViewType}
          />
        ) : (
          <div
            style={{
              ...globalStyles.pR12,
              ...globalStyles.pL12,
              boxSizing: 'border-box',
            }}
          >
            <CustomHeader
              left={['other']}
              right={[
                'search',
                'break',
                'pagination',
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
              extraJSXElements={[renderHeaderLeftContent()]}
            />
            <AppliedSiftFilterView />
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
                            CFA_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_CUSTOMER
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
                  wrapperClassName={'fixActionColumn customer-data-table'}
                />
              )}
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
      </div>
    </div>
  );
};
