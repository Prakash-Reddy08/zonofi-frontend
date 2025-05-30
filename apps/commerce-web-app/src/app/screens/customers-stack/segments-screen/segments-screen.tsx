import {
  AppliedSiftFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import React from 'react';
import { useSegments } from './hooks/use-segments';
import {
  EpochScreenType,
  SiftScreenEnum,
  dispatch,
  updateEpochTimeWithScreen,
} from '@zonofi/seller-rtk-store';
import { CreateSegmentDropdown } from '@zonofi/commerce-customers-stack';
import './segments-screen.scss';
import {
  AllInclusiveTable,
  CFA_COMMERCE_ROUTES_VARIABLES,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  TexWithTruncate,
  Tooltip,
} from '@zonofi/shared';
import { GetString, KebabMenu, ZoButton } from '@zonofi/zo-components';
import moment from 'moment';
import { titleTruncate } from '@zonofi/common';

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
    setPageNo,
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
    dateSelectionRange,
    goToCreateSegment,
    navigate,
  } = useSegments();

  const getColumnData = () => {
    return segementsData?.data?.map((item, index) => ({
      sNo: startRecord + index,
      segmentName:
        item?.name?.length > 17 ? (
          <Tooltip title={item?.name}>
            <GetString text={titleTruncate(item?.name, 17)} fontSize={'14px'} />
          </Tooltip>
        ) : (
          item?.name ?? '-'
        ),
      description:
        item?.description?.length > 19 ? (
          <Tooltip title={item?.description}>
            <GetString
              text={titleTruncate(item?.description, 19)}
              fontSize={'14px'}
            />
          </Tooltip>
        ) : (
          item?.description ?? '-'
        ),
      totalCustomers: item?.customerCount ?? '-',
      createdOn: moment(item?.createdDate).format('DD/MM/YYYY').toString(),

      action: (
        <KebabMenu
          options={[
            {
              icon: SHARED_SVGS.EditPencilBlack,
              text: 'Edit',
              onClick: () => {
                navigate(
                  CFA_COMMERCE_ROUTES_VARIABLES.SEGMENT_VIEW_DETAILS(item?.id)
                );
              },
              fontColor: 'black',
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
      <div style={{ paddingRight: '12px', boxSizing: 'border-box' }}>
        <CustomHeader
          left={['newTabs']}
          right={['search', 'calendar', 'break', 'other', 'break', 'pagination']}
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
              minWidth: '155px',
              height: '58px'
            },
            changeHoverState: true,
          }}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalCount,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalCount / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          filter={{
            listInputItemOptions: [],
          }}
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: (val) => {
              dispatch(
                updateEpochTimeWithScreen({
                  startDate: val?.startDate,
                  endDate: val?.endDate,
                  screen: EpochScreenType.SEGMENT_LIST,
                })
              );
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
            placeholderText:
              'Search by Customer Name, Customer Code, Mobile Number',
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
        {segementsData?.isLoading ? (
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
              width: '320px',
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
              width: '320px',
            }}
            button={
              <ZoButton
                startIcon={SHARED_SVGS.PlusIcon}
                onClick={() => {}}
                type='button'
                label={'Create'}
                className="primary-font-semibold"
              />
            }
          />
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
            wrapperClassName={'fixActionColumn'}
          />
        )}
      </div>
    </div>
  );
};
