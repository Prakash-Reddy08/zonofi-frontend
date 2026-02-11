import React, { useContext } from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  dispatch,
  ListInputItemOptions,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  Tooltip,
} from '@zonofi/shared';
import './dispatch-note-screen.scss';
import useDispatchNote from './hooks/useDispatchNote';
import GetString from './components/getString';
import moment from 'moment';
import GetStatus from './components/getStatus';
import { DispatchNoteDetailDrawer } from '../dispatch-note-detail-drawer/dispatch-note-detail-drawer';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';

export const DispatchNoteTableScreen = () => {
  const { theme } = useContext(ThemeContext);
  const {
    pageNo,
    pageSize,
    searchKey,
    selectedId,
    isOpenDeatilsDrawer,
    columns,
    dispatchNoteListRes,
    dispatchNoteData,
    workspace,
    dateSelectionRange,
    openCalender,
    setOpenCalender,
    setDateSelectionRange,
    getColor,
    onOpenDrawer,
    setPageNo,
    setPageSize,
    setIsOpenDeatilsDrawer,
    fetchDispatchNoteList,
    getDispatchDocuments,
  } = useDispatchNote();

  const getColumnData = () => {
    return dispatchNoteData.map((item) => ({
      // awbLrDocketNo: {
      //   title: (
      //     <GetString
      //       text={item.dispatchDocNumber}
      //       fontColor="#32A7E8"
      //       style={{
      //         textDecoration: 'underline',
      //         textDecorationColor: '#32A7E8',
      //         cursor: 'pointer',
      //       }}
      //     />
      //   ),
      //   isHyperLink: false,
      //   navigate: () => {
      //     onOpenDrawer(item.id);
      //   },
      // },
      awbLrDocketNo: (
        <span
          onClick={() => onOpenDrawer(item.id)}
          style={{
            fontFamily: theme.fontConfig.regular.fontFamily,
            cursor: 'pointer',
          }}
          className="dispatch-doc-number"
        >
          {item.dispatchDocNumber}
        </span>
      ),

      date: (
        <GetString
          text={moment(item.dispatchDate).format('D MMM YYYY')}
          fontColor="#414854"
        />
      ),
      // customer: <GetString text={item.customerName || '-'} showAvatar={true} />,
      customer: (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ZoAvatar
            title={item.customerName ?? ''}
            shape="round"
            variant={AvatarSizeVariants.LARGE}
          />

          {/* <Tooltip
            title={item.customerName ?? '-'}
            componentsProps={{
              tooltip: {
                sx: { fontSize: '12px', padding: '5px 10px' },
              },
            }}
          > */}
          <span
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: '16px',
              color: '#454545',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: 180,
              display: 'inline-block',
            }}
          >
            {item.customerName ?? '-'}
          </span>
          {/* </Tooltip> */}
        </div>
      ),
      transporter: <GetString text={item.transporterName || '-'} />,
      vehicleDetails: (
        <div className="vehicledetails-container">
          <span className="vehicledetails-container-title">
            {item?.driverName || '-'}
          </span>
          {(item?.driverPhone && item?.vehicleNumber) ||
          !item?.transporterName ? (
            <span className="vehicledetails-container-below">
              <span className="vehicledetails-container-below-vehicleno primary-font-regular">
                {item?.vehicleNumber}
              </span>
              {item?.driverPhone && item?.vehicleNumber && (
                <span className="vehicledetails-container-below-vehicleno primary-font-regular">
                  •
                </span>
              )}
              <span className="vehicledetails-container-below-vehicleno primary-font-regular">
                {item?.driverPhone ? `+91 ${item.driverPhone}` : ''}
              </span>
            </span>
          ) : (
            item?.driverName && (
              <span
                className="vehicledetails-container-below-vehicleno primary-font-regular"
                style={{ color: '#000' }}
              >
                -
              </span>
            )
          )}
        </div>
      ),
      // status: (
      //   <GetStatus
      //     text={item.status}
      //     bgColor={getColor(item.status.toLocaleUpperCase()).bgColor}
      //     fontColor={getColor(item.status.toLocaleUpperCase()).fontColor}
      //   />
      // ),
      // phone: <GetString text={item.driverPhone || '-'} />,

      // deliveryDate: (
      //   <GetString
      //     text={
      //       item.deliveryDate
      //         ? moment(item.deliveryDate).format('DD/MM/YYYY')
      //         : '-'
      //     }
      //   />
      // ),
      // boxsWeight: (
      //   <GetString text={`${item.numOfBoxes} & ${item.totalWeightINKg}Kg`} />
      // ),
      download: item.docs !== null && (
        <div className="create-dispatch-download-icon">
          <img
            alt="download-icon"
            src={SHARED_SVGS.DownloadBlue}
            style={{ cursor: 'pointer' }}
            onClick={() => {
              getDispatchDocuments('dispatch', item.id);
            }}
          />
        </div>
      ),
    }));
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        overflow: 'hidden',
      }}
    >
      <div style={{ padding: '0px 16px' }}>
        <CustomHeader
          left={['heading']}
          right={[
            'search',
            'columns',
            'calendar',
            'filter',
            'break',
            'pagination',
          ]}
          heading={{ text: 'Dispatch Note', fontSize: 16 }}
          pagination={{
            pageNo: pageNo,
            setPageNo: setPageNo,
            startRecord: dispatchNoteListRes.data?.startRecord ?? 0,
            endRecord: dispatchNoteListRes.data?.endRecord ?? 0,
            totalRecords: dispatchNoteListRes.data?.totalRecords ?? 0,
            lastPage: Math.ceil(
              (dispatchNoteListRes?.data?.totalRecords || 0) / pageSize
            ),
            setPageSize: setPageSize,
            pageSize: pageSize,
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.customers,
              ListInputItemOptions.dispatchStatus,
            ],
          }}
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
            open: openCalender,
            setOpen: setOpenCalender,
          }}
          search={{
            handleKeyEnter: () => {},
            searchData: [],
            placeholderText: 'Search by AWB/LR/Docket No',
            onCancelSearch: () => {
              dispatch(updateSearchKey(''));
              fetchDispatchNoteList({ workspaceId: workspace.id });
            },
          }}
          // extraJSXElements={[<CreatePriceList />]}
        />
        <AppliedSmartFilterView />
      </div>
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
        {dispatchNoteListRes.isFetching ||
        dispatchNoteListRes?.isUninitialized ? (
          <div style={{ height: '100vh', display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : dispatchNoteData?.length === 0 ? (
          searchKey ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoSearchResultsImage}
              heading={'No Search Results Found'}
              text={
                'We couldn’t find any dispatch note matching your search. Try a different keyword.'
              }
              textContainerStyles={{
                width: '320px',
              }}
            />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoDispatchImage}
              heading={'No Dispatch Notes Available'}
              text="You don’t have any dispatch notes yet."
            />
          )
        ) : (
          <AllInclusiveTable
            customStyles={{
              borderTop: '1px solid #EEEFF2',
              borderBottom: '1px solid #EEEFF2',
            }}
            columns={columns}
            data={getColumnData() || []}
            wrapperClassName={'fixActionColumn dispatch-data-table'}
          />
        )}
      </div>
      <DispatchNoteDetailDrawer
        dispatchId={selectedId}
        open={isOpenDeatilsDrawer}
        onClose={() => setIsOpenDeatilsDrawer(!isOpenDeatilsDrawer)}
      />
    </div>
  );
};

export default DispatchNoteTableScreen;
