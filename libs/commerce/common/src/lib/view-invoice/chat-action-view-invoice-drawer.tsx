import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  useAppSelector,
  useLazyGetInvoiceDetailsQuery,
  getPrincipalWorkspaceDetails,
  useLazyGetDocumentsQuery,
  InvoiceLine,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import {
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  downloadFile,
  globalStyles,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import './view-invoice.scss';
import { DetailsHeader } from './details-header';
import { SummarySection } from './summary-section';
import { DrawerWrapper } from '../drawer-wrapper';
import { ChatDetailsHeader } from './chat-details-header';
import { InvoiceDetails } from './invoice-details';
import _ from 'lodash';
import { InvoiceMediaWrapper } from './chat-action-view-invoice-media-wrapper';
import moment from 'moment';
import InvoiceStatusTags from '../invoice-status-tags/invoice-status-tags';

export const ChatActionViewInvoiceDrawer: React.FC<{
  isWindowComponent?: boolean;
  hideCloseIcon?: boolean;
  isZoAIScreen?: boolean;
  onInvoiceAccept?: (id: string) => void;
  onCloseInvoiceDetailsWindow?: () => void;
}> = ({
  isWindowComponent,
  hideCloseIcon,
  isZoAIScreen,
  onInvoiceAccept,
  onCloseInvoiceDetailsWindow,
}) => {
  const theme = useContext(ThemeContext).theme;
  const [invoiceLines, setInvoiceLines] = useState<InvoiceLine[]>([]);
  const [sortBy, setSortBy] = useState('invoiceDate');
  const [getUploadedMedia, getUploadedMediaResponse] =
    useLazyGetDocumentsQuery();
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [filteredData, setFilteredData] = useState<InvoiceLine[]>([]);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [searchActive, setSearchActive] = useState<boolean>(false);
  const [searchKey, setSearchKey] = useState<string>('');
  const [getPaymentInvoiceById, response] = useLazyGetInvoiceDetailsQuery();

  const [sortDirection, setSortDirection] = useState('DESC');
  const [downloadingFileId, setDownloadingFileId] = useState(-1);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { open, entityId: invoiceId, customerId } = actionDrawer;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);

  React.useEffect(() => {
    getPaymentInvoiceById({
      workspaceId: selectedPrincipal.sellerId || workspaceId,
      inviteId: invoiceId ?? '',
    });
  }, [invoiceId]);

  React.useEffect(() => {
    if (actionDrawer?.entityId) {
      getUploadedMedia({
        workspaceId: selectedPrincipal.sellerId || workspaceId,
        documentType: 'invoice',
        entityId: actionDrawer?.entityId,
        subType: 'invoice_copy',
      });
    }
  }, []);

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
    setSearchActive(false);
    setSearchKey('');
    onCloseInvoiceDetailsWindow && onCloseInvoiceDetailsWindow();
  };

  useEffect(() => {
    if (response?.data && response?.isSuccess)
      setInvoiceLines(response?.data?.lines);
  }, [response]);

  const getSortingList = (sortBy: string) => {
    let sortList;
    if (sortDirection === 'DESC') {
      sortList = invoiceLines.slice().sort((a, b) => b[sortBy] - a[sortBy]);
    } else {
      sortList = invoiceLines.slice().sort((a, b) => a[sortBy] - b[sortBy]);
    }
    setInvoiceLines(sortList);
  };

  useEffect(() => {
    getSortingList(sortBy);
  }, [sortBy, sortDirection]);

  const downloadInvoiceFile = (
    src: string,
    fileIndex: number,
    mediaType: 'image' | 'file',
  ) => {
    setDownloadingFileId(fileIndex);
    const fileName = src.substring(src.lastIndexOf('/') + 1, src.indexOf('?'));
    const fileExtension = fileName.substring(fileName.lastIndexOf('.') + 1);
    console.log(fileName, fileExtension);
    if (src.length > 0) {
      if (mediaType === 'image') {
        downloadFile(src, `${response?.data?.docNumber ?? ''}.${fileExtension}`)
          ?.then(() => {
            setDownloadingFileId(-1);
          })
          ?.catch(() => {
            setDownloadingFileId(-1);
          });
      } else if (mediaType === 'file') {
        downloadFile(src, fileName);
      }
    }
  };

  useEffect(() => {
    const drawerKeyboardHandler = (event: KeyboardEvent) => {
      if (event.code === 'Escape') {
        event.preventDefault();
        if (showWarningModal) {
          setShowWarningModal(false);
        } else if (showKeyboardShortcuts) {
          setShowKeyboardShortcuts(false);
        } else if (searchActive) {
          setSearchKey('');
          setSearchActive(false);
        } else {
          onCloseActionDrawer();
        }
      }
    };
    document.addEventListener('keydown', drawerKeyboardHandler);
    return () => {
      document.removeEventListener('keydown', drawerKeyboardHandler);
    };
  }, [open, showWarningModal, showKeyboardShortcuts, searchActive, searchKey]);

  const drawerComponent = (mainComponent: any) => {
    return (
      <DrawerWrapper open={open} onClose={onCloseActionDrawer} width="50%">
        {mainComponent}
      </DrawerWrapper>
    );
  };

  const windowComponent = (mainComponent: any) => {
    return mainComponent;
  };

  const invoiceData = filteredData?.length > 0 ? filteredData : invoiceLines;

  const mainComponent = (
    <main className="invoice-container">
      {actionDrawer?.onClickNavigation && (
        <ChatDetailsHeader
          goBack={() => {
            actionDrawer?.onClickNavigation &&
              actionDrawer?.onClickNavigation();
          }}
          isBackShow={true}
          headerText={
            <div
              className="sub-title primary-font-semibold"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <div
                className="sub-title-item"
                style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
              >
                <SHARED_SVGS.DateIcon />
                <span className="comms-font-size-regular">
                  {moment(response?.data?.invoiceDate).format('MMM D, hh:mm')}
                </span>
              </div>
              <div
                className="sub-title-item"
                style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
              >
                <SHARED_SVGS.ThreadIcon />
                {response?.data?.docNumber && (
                  <span
                    style={theme.fontConfig.semiBold}
                    className="comms-font-size-regular"
                  >
                    {`Invoice No: ${response?.data?.docNumber || '-'}`}
                  </span>
                )}
              </div>
              {response?.data?.invoiceStatus && (
                <InvoiceStatusTags
                  invoiceStatus={response?.data?.invoiceStatus}
                />
              )}
            </div>
          }
          showClose={true}
          onClose={onCloseActionDrawer}
        />
      )}
      <DetailsHeader
        data={response?.data}
        onClose={onCloseActionDrawer}
        hideCloseIcon={
          hideCloseIcon || !_.isUndefined(actionDrawer?.onClickNavigation)
        }
        hideSubtitle
      />
      <SummarySection data={response?.data} />
      <div
        style={{
          ...globalStyles.mL16,
          ...globalStyles.mR16,
        }}
      >
        {getUploadedMediaResponse?.data?.map((item, index) => {
          return (
            <InvoiceMediaWrapper
              src={item?.url}
              downloadInvoiceFile={(src, mediaType) =>
                downloadInvoiceFile(src, index, mediaType)
              }
              details={item}
              key={index}
              isDownloading={downloadingFileId === index}
              index={index + 1}
              docNumber={response?.data?.docNumber ?? ''}
            />
          );
        })}
      </div>

      {response?.isLoading ? (
        <TableSkeleton columnCount={3} />
      ) : response?.isError ? (
        <span
          className="comms-font-size-medium"
          style={{ ...theme.fontConfig.regular, padding: 16 }}
        >
          Something went wrong!
        </span>
      ) : (
        <InvoiceDetails
          filteredData={invoiceData}
          setFilteredData={setFilteredData}
          searchActive={searchActive}
          setSearchActive={setSearchActive}
          searchKey={searchKey}
          setSearchKey={setSearchKey}
          setSortBy={setSortBy}
          sortDirection={sortDirection}
          setSortDirection={setSortDirection}
          data={response?.data?.lines ? response?.data?.lines : []}
        />
      )}
    </main>
  );

  if (isWindowComponent) {
    return windowComponent(mainComponent);
  }
  return drawerComponent(mainComponent);
};
