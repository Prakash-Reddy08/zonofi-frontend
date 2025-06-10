import React, { useContext } from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { useErpDataSyncList } from './hooks/use-erp-data-sync-list';
import { ZoButton } from '@zonofi/zo-components';
import { ERPDataSyncListTable } from './erp-data-sync-list-table';
import { ErpSyncConfigDrawer } from '../erp-sync-config-drawer/erp-sync-config-drawer';

interface ERPDataSyncListProps {
  goToSetup: () => any;
}

export const ERPDataSyncList: React.FC<ERPDataSyncListProps> = ({
  goToSetup,
}) => {
  const { theme } = useContext(ThemeContext);
  const {
    columns,
    getData,
    listErpUploadsAPIResponse,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    onRefreshList,
    openConfigModal,
    toggleConfigModal,
    getStatusTag,
    onDownloadFile,
    downloadFileAPIResponse,
  } = useErpDataSyncList();

  const NewSyncBtn = () => {
    return (
      <div
        className="erp-data-sync-new-btn"
        style={{ ...theme.fontConfig.semiBold }}
        onClick={() => goToSetup()}
      >
        <img
          src={SHARED_SVGS.AddCircle}
          alt="add-circle"
          width={16}
          height={16}
        />
        <span>New Data Sync</span>
      </div>
    );
  };

  const ReloadBtn = () => {
    return (
      <div className="erp-refresh-btn">
        <img src={SHARED_SVGS.RefreshIconBlue} />
        <span
          style={theme.fontConfig.semiBold}
          className="erp-refresh-text"
          onClick={onRefreshList}
        >
          Refresh
        </span>
      </div>
    );
  };

  const ConfigSettingBtn = () => {
    return (
      <div className="erp-config-btn" onClick={toggleConfigModal}>
        <img src={SHARED_SVGS.ConfigSetting} />
      </div>
    );
  };

  return (
    <div className="erp-data-sync-list">
      <div style={{ padding: '0px 14px' }}>
        <CustomHeader
          left={['heading']}
          right={['other', 'break', 'pagination']}
          pagination={{
            startRecord: listErpUploadsAPIResponse?.data?.startRecord ?? 0,
            endRecord: listErpUploadsAPIResponse?.data?.endRecord ?? 0,
            totalRecords: listErpUploadsAPIResponse?.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              (listErpUploadsAPIResponse?.data?.totalRecords ?? 0) / pageSize
            ),
            pageSize: pageSize,
            setPageSize: setPageSize,
          }}
          extraJSXElements={[
            <ReloadBtn />,
            <NewSyncBtn />,
            <ConfigSettingBtn />,
          ]}
          heading={{
            text: 'Data Sync',
          }}
        />
      </div>
      {listErpUploadsAPIResponse?.isLoading ||
      listErpUploadsAPIResponse?.isUninitialized ? (
        <TableSkeleton columnCount={5} />
      ) : listErpUploadsAPIResponse?.data?.records?.length === 0 ||
        listErpUploadsAPIResponse?.isError ? (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoSyncImage}
          heading="No Sync’s Available"
          text={
            'No data syncs yet. Connect with your ERP to automatically fetch and sync business data like orders, invoices, and payments'
          }
          textContainerStyles={{
            width: '570px',
          }}
          button={
            <ZoButton
              onClick={() => {
                goToSetup();
              }}
              label={'New Data Sync'}
              startIcon={
                <img src={SHARED_SVGS.IconPlus} width={20} height={20} />
              }
              style={{
                width: '156px',
                color: '#ffffff',
                fontSize: '14px',
              }}
            />
          }
        />
      ) : (
        // <AllInclusiveTable
        //   columns={columns}
        //   data={getData(listErpUploadsAPIResponse?.data) || []}
        // />

        <ERPDataSyncListTable
          data={listErpUploadsAPIResponse?.data}
          getStatusTag={getStatusTag}
          onDownloadFile={onDownloadFile}
          downloadFileAPIResponse={downloadFileAPIResponse}
        />
      )}
      {openConfigModal && (
        <ErpSyncConfigDrawer
          open={openConfigModal}
          onCloseDrawer={toggleConfigModal}
        />
      )}
    </div>
  );
};
