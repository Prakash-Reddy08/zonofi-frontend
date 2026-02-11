import {
  AppliedSiftFilterView,
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import React from 'react';
import { useSegments } from './hooks/use-segments';
import {
  EpochScreenType,
  SiftScreenEnum,
  dispatch,
  updateActionToastDataVisibility,
  updateEpochTimeWithScreen,
} from '@zonofi/seller-rtk-store';
import { CreateSegmentDropdown } from '@zonofi/commerce-customers-stack';
import './segments-screen.scss';
import {
  AllInclusiveTable,
  CFA_COMMERCE_ROUTES_VARIABLES,
  CustomSvg,
  EmptyViewNew,
  Hoverable,
  SHARED_PNGS,
  SHARED_SVGS,
  SuccessModal,
  TableSkeleton,
  TexWithTruncate,
  Tooltip,
  WarningModal,
  globalStyles,
} from '@zonofi/shared';
import { GetString, KebabMenu } from '@zonofi/zo-components';
import moment from 'moment';
import { convertUTCtoISTISOString, titleTruncate } from '@zonofi/common';
import { Button } from '@mui/material';
import _ from 'lodash';

export const SegmentsScreen: React.FC = () => {
  const {
    tabs,
    setSelectedTab,
    selectedTab,
    totalCount,
    startRecord,
    endRecord,
    pageSize,
    pageNo,
    onSelectPage,
    handleKeyEnter,
    loggedInUser,
    popup,
    setPopup,
    selectedAction,
    setSelectedAction,
    onClearSearch,
    segementsData,
    columns,
    isSearchEntered,
    openCalender,
    setOpenCalender,
    dateRange,
    goToCreateSegment,
    navigate,
    onDeleteSegment,
    actionToastData,
    warningModal,
    setWarningModal,
    updatePreferences,
    getUserViewPreferenceResponse,
  } = useSegments();

  const getSegmentTitle = (name: string, id: string) => (
    <Hoverable>
      {(hovered) => (
        <GetString
          text={titleTruncate(name, 35)}
          fontSize={'14px'}
          onClick={() => {
            navigate(CFA_COMMERCE_ROUTES_VARIABLES.SEGMENT_VIEW_DETAILS(id));
          }}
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
  );

  const getColumnData = () => {
    return segementsData?.data?.map((item, index) => ({
      sNo: startRecord + index,
      segmentName: (
        <div className="segment-name">
          {item?.name?.length > 35 ? (
            <Tooltip title={item?.name} style={{ zIndex: 99999999999 }}>
              {getSegmentTitle(item?.name, item.id)}
            </Tooltip>
          ) : (
            getSegmentTitle(item?.name, item.id)
          )}
        </div>
      ),

      description: (
        <div className="segment-description">
          {item?.description?.length > 55 ? (
            <TexWithTruncate
              title={item?.description}
              truncateValue={55}
              fontSize={14}
            />
          ) : (
            <GetString text={item?.description ?? '-'} fontSize={'14px'} />
          )}
        </div>
      ),
      type: item?.automationType === 'ALGO' ? 'Algorithm' : 'Custom Rule',
      totalCustomers: item?.customerCount ?? '-',
      createdOn: item?.createdDate
        ? moment(convertUTCtoISTISOString(item?.createdDate))
            .format('DD/MM/YYYY')
            .toString()
        : '-',
      updatedOn:
        item?.updatedDate && !_.isNull(item?.updatedDate)
          ? moment(convertUTCtoISTISOString(item?.updatedDate))
              .format('DD/MM/YYYY')
              .toString()
          : '-',
      refreshedOn:
        item?.segmentLastRefreshedAt && !_.isNull(item?.segmentLastRefreshedAt)
          ? moment(convertUTCtoISTISOString(item?.segmentLastRefreshedAt))
              ?.format('DD MMM, hh:mm A')
              .toString()
          : '-',
      action: (
        <KebabMenu
          options={[
            {
              icon: SHARED_SVGS.EditIconNew,
              text: 'Edit',
              onClick: () => {
                navigate(CFA_COMMERCE_ROUTES_VARIABLES.SEGMENT_EDIT(item?.id));
              },
              fontColor: 'black',
            },
            {
              icon: SHARED_SVGS.DeleteIcon,
              text: 'Delete',
              onClick: () => {
                setWarningModal({
                  open: true,
                  heading: `Delete Segment`,
                  description: `Are you sure you want to proceed delete ${item?.name}?`,

                  onClick: () => {
                    onDeleteSegment(item?.id);
                  },
                  varient: 'delete',
                });
              },
              fontColor: '#DD360C',
              className: 'custom-kabab-option delete-item',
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
    <div className="dynamic-segments-screen">
      <div
        style={{
          ...globalStyles.pR12,
          ...globalStyles.pL12,
          boxSizing: 'border-box',
        }}
      >
        <CustomHeader
          left={['newTabs']}
          right={[
            'search',
            'calendar',
            'break',
            'other',
            'break',
            'pagination',
          ]}
          tabs={{
            setSelectedTab: (e) => {
              setSelectedTab(e);
            },
            selectedTab: selectedTab,
            tabContent: tabs,
            tabButtonContainerStyles: {
              paddingLeft: 0,
              marginLeft: 0,
              paddingBottom: 0,
            },
            tabTextStyle: {
              fontSize: '16px',
              lineHeight: '22px',
            },
            tabButtonStyle: {
              // minWidth: '195px',
              // height: '58px',
            },
            // tabHeight: 58,
            changeHoverState: true,
          }}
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
          calendar={{
            dateSelectionRange: {
              startDate: dateRange?.startDate,
              endDate: dateRange?.endDate,
            },
            setDateSelectionRange: (val) => {
              updatePreferences({
                dateRange: {
                  startDate: val.startDate.toString(),
                  endDate: val.endDate.toString(),
                },
              });
            },
            open: openCalender,
            setOpen: setOpenCalender,
          }}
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
          SiftScreenType={SiftScreenEnum.INVOICE_REPORTS}
          extraJSXElements={
            loggedInUser !== 'distributor'
              ? [
                  <CreateSegmentDropdown
                    popup={popup}
                    setPopup={setPopup}
                    setSelectedAction={setSelectedAction}
                    selectedAction={selectedAction}
                    goToCreateSegment={goToCreateSegment}
                  />,
                ]
              : []
          }
        />
      </div>
      <AppliedSiftFilterView />
      <div className="dynamic-segments-table-view">
        {segementsData?.isLoading ||
        getUserViewPreferenceResponse?.isLoading ? (
          <div className="dynamic-segments-table-loading-view">
            <TableSkeleton columnCount={5} />
          </div>
        ) : segementsData?.data?.length === 0 && isSearchEntered ? (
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
        ) : segementsData?.data?.length === 0 ? (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoSegmentsImage}
            heading={'No Dynamic Segments Added Yet'}
            text={
              'Create your own segments using pre-filled filters to better understand your customers.'
            }
            textContainerStyles={{
              width: '380px',
            }}
            button={
              <div className="create-customer-button">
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
                    goToCreateSegment();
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
                    text="Create"
                    fontSize="14px"
                    fontStyle="semibold"
                    fontColor="#fff"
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

      {actionToastData.visibility && (
        <SuccessModal
          open={actionToastData.visibility}
          onClose={() => dispatch(updateActionToastDataVisibility(false))}
          heading={actionToastData.title}
          content={actionToastData.description}
          primaryButton={{
            text: 'Done',
            onPress: () => {
              dispatch(updateActionToastDataVisibility(false));
            },
          }}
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
    </div>
  );
};
