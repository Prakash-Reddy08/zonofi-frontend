import {
  AppliedSiftFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import React from 'react';
import { useDynamicSegments } from '../hooks/useDynamicSegments';
import {
  CampaignDataProps,
  SiftScreenEnum,
  dispatch,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  CFA_COMMERCE_ROUTES_VARIABLES,
  CustomFooter,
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
import { DualButton, GetString } from '@zonofi/zo-components';
import moment from 'moment';
import { convertUTCtoISTISOString, titleTruncate } from '@zonofi/common';
import { Button } from '@mui/material';
import _ from 'lodash';
import '../create-campaign.scss';
import { minWidth } from '@mui/system';
import { SVGS } from '@zonofi/commerce-design-system';

interface DynamicSegmentsScreenProps {
  onChange: (key: string, val: any) => void;
  dynamicSegmentIds?: string[];
  selectedTab?: number;
  onClose?: () => void;
}

export const DynamicSegmentsScreen: React.FC<DynamicSegmentsScreenProps> = ({
  dynamicSegmentIds,
  onChange,
  selectedTab,
  onClose,
}) => {
  const {
    tabs,
    totalCount,
    startRecord,
    endRecord,
    pageSize,
    pageNo,
    onSelectPage,
    handleKeyEnter,
    onClearSearch,
    segementsData,
    columns,
    isSearchEntered,
    openCalender,
    setOpenCalender,
    dateRange,
    goToCreateSegment,
    navigate,
    actionToastData,
    warningModal,
    setWarningModal,
    updatePreferences,
    getUserViewPreferenceResponse,
  } = useDynamicSegments({ onChange, dynamicSegmentIds, selectedTab });

  const renderColseIcon = () => (
    <div
      className="create-campaign-drawer-header-coin-close-btn"
      style={{ ...globalStyles.mR14 }}
    >
      <SHARED_SVGS.CloseCross
        onClick={() => onClose && onClose()}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
    </div>
  );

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
      sNo: {
        title: `${startRecord + index}`,
        image: (
          <img
            src={
              dynamicSegmentIds && dynamicSegmentIds?.includes(item?.id ?? '')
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
              dynamicSegmentIds &&
              dynamicSegmentIds?.some((id) => item?.id === id)
                ? onChange(
                    'dynamicSegmentIds',
                    dynamicSegmentIds?.filter((x) => x !== item?.id) ?? []
                  )
                : onChange('dynamicSegmentIds', [
                    ...(dynamicSegmentIds ? dynamicSegmentIds : []),
                    item?.id,
                  ]);
            }}
          />
        ),
      },
      segmentName: (
        <div>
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
        <div>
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
    }));
  };

  return (
    <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
      {!_.isUndefined(selectedTab) && (
        <div
          style={{
            boxSizing: 'border-box',
          }}
        >
          <CustomHeader
            left={['heading']}
            right={['search', 'calendar', 'break', 'pagination']}
            heading={{
              text:
                selectedTab === 0
                  ? 'Choose your audiences by dynamic segments'
                  : 'Choose your audiences by Algorithm',
              fontSize: 16,
            }}
            tabs={{
              setSelectedTab: (e) => {
                onChange('selectedTab', e);
              },
              selectedTab: selectedTab ?? 0,
              tabContent: tabs,
              tabButtonContainerStyles: {
                paddingLeft: 0,
                marginLeft: 0,
                paddingBottom: 0,
              },
              tabTextStyle: {
                fontSize: '14px',
                lineHeight: '22px',
              },
              tabButtonStyle: {
                minWidth: 'auto',
                height: '58px',
              },
              tabHeight: 58,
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
                //@ts-ignore
                startDate: dateRange?.startDate,
                //@ts-ignore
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
              onCancelSearch: onClearSearch,
              searchData: [],
              showSearchCard: false,
              isLoading: false,
              showEnterIcon: true,
              placeholderText: 'Search by Segment Name',
            }}
            SiftScreenType={SiftScreenEnum.DYNAMIC_SEGMENTS_REPORTS}
          />
        </div>
      )}
      <div
        className="campaign-dynamic-segments-screen"
        style={{
          flex: 1,
          overflow: 'hidden',
          ...(_.isUndefined(selectedTab) ? { ...globalStyles.mR0 } : {}),
        }}
      >
        <div
          style={{
            boxSizing: 'border-box',
          }}
        >
          <CustomHeader
            left={
              !_.isUndefined(selectedTab) ? ['newTabs'] : ['other', 'heading']
            }
            right={
              _.isUndefined(selectedTab)
                ? ['search', 'calendar', 'break', 'pagination']
                : []
            }
            heading={
              _.isUndefined(selectedTab)
                ? { text: 'Search and Select Dynamic Segments', fontSize: 16 }
                : { text: '' }
            }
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
                //@ts-ignore
                startDate: dateRange?.startDate,
                //@ts-ignore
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
              onCancelSearch: onClearSearch,
              searchData: [],
              showSearchCard: false,
              isLoading: false,
              showEnterIcon: true,
              placeholderText: 'Search by Segment Name',
            }}
            SiftScreenType={SiftScreenEnum.DYNAMIC_SEGMENTS_REPORTS}
            extraJSXElements={[renderColseIcon()]}
          />
        </div>
        <AppliedSiftFilterView />
        <div className="campaign-dynamic-segments-table-view">
          {segementsData?.isLoading ||
          getUserViewPreferenceResponse?.isLoading ? (
            <div className="campaign-dynamic-segments-table-loading-view">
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
        {dynamicSegmentIds && dynamicSegmentIds?.length > 0 && (
          <CustomFooter
            customInnerStyles={{
              paddingLeft: 16,
              paddingRight: 16,
              paddingTop: 8,
              paddingBottom: 8,
            }}
            marginLeft={'0px'}
            left={
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <GetString
                  text={`${dynamicSegmentIds?.length} dynamic segments Selected`}
                  fontColor="#FFFFFF"
                  fontSize="14px"
                  fontStyle="regular"
                  style={{ marginRight: 6 }}
                />
                <div
                  onClick={() => {
                    onChange('dynamicSegmentIds', []);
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
            right={<div />}
          />
        )}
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
    </div>
  );
};
