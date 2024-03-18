import { Drawer, Skeleton } from '@mui/material';
import {
  InvoiceLine,
  dispatch,
  getChatActionDrawer,
  getConfigByTableKey,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  ChatActionType,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  colors,
  downloadFile,
  getFormattedAmount,
  getFormattedDate,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Avatar } from '../../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import { isEmpty, isNull, isUndefined } from 'lodash';
import moment from 'moment';
import { InvoiceMediaWrapper } from './chat-action-view-invoice-media-wrapper';
import './chat-action-view-invoice.scss';
import { useNavigate } from 'react-router-dom';

export const ChatActionViewInvoiceDrawer: React.FC<any> = () => {
  const theme = useContext(ThemeContext).theme;
  const navigate = useNavigate();

  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId, customerId } = currentChannel || {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const loggedInUserType = useGetLoggedInUserType();

  const [downloadingFileId, setDownloadingFileId] = useState(-1);

  const [getUploadedMedia, getUploadedMediaResponse] =
    useLazyGetDocumentsQuery();
  const [fetchInvoiceDetails, fetchInvoiceDetailsResponse] =
    useLazyGetInvoiceDetailsQuery();

  const openOrderDetails = (index) => {
    const orderId = fetchInvoiceDetailsResponse?.data?.orderIds[index];
    if (orderId) {
      let link = '';
      if (loggedInUserType === 'distributor') {
        link = CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
          orderId,
          selectedPrincipal?.spaceName
        );
      } else {
        link = `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(
          orderId
        )}?customerId=${customerId}`;
      }
      window.open(link, '_blank');
    }
  };

  const onCloseActionDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PRICES,
        suggestions: [],
        orderId: null,
        customerId: undefined,
        timetoken: '',
      })
    );
  };

  const columnConfig = useAppSelector(
    getConfigByTableKey('chatActionViewInvoice')
  );

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    SHARED_SVGS.SortIcon,
    () => {}
  );

  const getRowCellDataMap = (data: InvoiceLine[]) => {
    return data.map((line) => {
      return {
        skuCode: (
          <div onClick={() => {}}>
            <span
              style={{
                color: theme.enableEdit ? theme.text.primary : theme.secondary,
                textDecorationLine: 'underline',
                textDecorationColor: theme.secondary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {!isEmpty(line?.skuCode) ? line?.skuCode : line?.sku ?? '-'}
            </span>
          </div>
        ),
        productTitle: (
          <span
            style={{
              color: theme.text.primary,
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {(line?.productTitle || line?.name) ?? '-'}
          </span>
        ),
        batchAndExpiryDate: (
          <div style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <span
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {line?.batchCode}
            </span>
            <span
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {!isNull(line?.expiryDate) && !isUndefined(line?.expiryDate)
                ? getFormattedDate(line?.expiryDate)
                : '-'}
            </span>
          </div>
        ),

        pts: line?.listPrice ?? '-',
        orderedQuantity: line?.orderedQuantity ?? '-',
        invoicedQuantity: line?.invoicedQuantity ?? '-',
        taxAmount: line?.taxApplied ?? '-',
        invoicedAmount: line?.lineTotalWithTax ?? '-',
      };
    });
  };

  const downloadInvoiceFile = (
    src: string,
    fileIndex: number,
    mediaType: 'image' | 'file'
  ) => {
    setDownloadingFileId(fileIndex);
    const fileName = src.substring(src.lastIndexOf('/') + 1, src.indexOf('?'));
    const fileExtension = fileName.substring(fileName.lastIndexOf('.') + 1);
    console.log(fileName, fileExtension);
    if (src.length > 0) {
      if (mediaType === 'image') {
        downloadFile(
          src,
          `${fetchInvoiceDetailsResponse?.data?.docNumber}.${fileExtension}`
        )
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

  const renderInvoiceSummary = () => {
    return (
      <div className="invoice-sub-heading">
        <div className="invoice-sub-heading-item">
          <COMMS_SVGS.DateSkyBg className="invoice-sub-heading-item-icon" />
          {fetchInvoiceDetailsResponse?.isFetching ? (
            <Skeleton
              animation="wave"
              variant="text"
              sx={{ fontSize: 12, marginBottom: '5px' }}
              width={150}
            />
          ) : (
            <span style={theme.fontConfig.semiBold}>
              {moment(fetchInvoiceDetailsResponse?.data?.invoiceDate).format(
                'D MMM YYYY, hh:mm'
              )}
            </span>
          )}
        </div>
        <div className="invoice-sub-heading-item">
          <COMMS_SVGS.ThreadOrangeBg className="invoice-sub-heading-item-icon" />

          {fetchInvoiceDetailsResponse?.isFetching ? (
            <Skeleton
              animation="wave"
              variant="text"
              sx={{ fontSize: 12, marginBottom: '5px' }}
              width={150}
            />
          ) : (
            fetchInvoiceDetailsResponse?.data?.docNumber && (
              <div style={theme.fontConfig.semiBold}>
                {`Invoice No: ${
                  fetchInvoiceDetailsResponse?.data?.docNumber ?? '-'
                }`}
              </div>
            )
          )}
        </div>
      </div>
    );
  };

  const renderInvoiceDetails = () => {
    return fetchInvoiceDetailsResponse?.isError ? (
      <span style={{ ...theme.fontConfig.regular, padding: 14, flex: 1 }}>
        Something went wrong!
      </span>
    ) : (
      <>
        <div className="invoice-summary">
          <div className="invoice-summary-item">
            <span
              className="invoice-summary-item-title comms-font-size-small"
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
              }}
            >
              Due Date
            </span>
            <span
              className="invoice-summary-item-value comms-font-size-regular"
              style={{
                ...theme.fontConfig.medium,
              }}
            >
              {fetchInvoiceDetailsResponse?.isFetching ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 12, marginBottom: '5px' }}
                  width={120}
                />
              ) : (
                getFormattedDate(fetchInvoiceDetailsResponse?.data?.dueDate)
              )}
            </span>
          </div>
          <div
            style={{
              width: '2px',
              marginRight: 10,
              backgroundColor: colors.gray.opacity20,
            }}
          />
          <div className="invoice-summary-item">
            <span
              className="invoice-summary-item-title comms-font-size-small"
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
              }}
            >
              Total Invoice Value
            </span>
            <span
              className="invoice-summary-item-value comms-font-size-regular"
              style={{
                ...theme.fontConfig.medium,
              }}
            >
              {fetchInvoiceDetailsResponse?.isFetching ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 12, marginBottom: '5px' }}
                  width={120}
                />
              ) : (
                getFormattedAmount(
                  fetchInvoiceDetailsResponse?.data?.invoiceAmount
                )
              )}
            </span>
          </div>
          <div
            style={{
              width: '2px',
              marginRight: 10,
              backgroundColor: colors.gray.opacity20,
            }}
          />
          <div className="invoice-summary-item">
            <span
              className="invoice-summary-item-title comms-font-size-small"
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
              }}
            >
              Invoiced Orders
            </span>
            <span
              className="invoice-summary-item-value comms-font-size-regular"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                whiteSpace: 'pre-wrap',
                ...theme.fontConfig.medium,
              }}
            >
              {fetchInvoiceDetailsResponse?.isFetching ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 12, marginBottom: '5px' }}
                  width={120}
                />
              ) : fetchInvoiceDetailsResponse?.data?.refOrderNumbers ? (
                fetchInvoiceDetailsResponse?.data?.refOrderNumbers?.map(
                  (refNum, index) => {
                    return (
                      <span
                        style={{
                          ...theme.fontConfig.regular,
                          color: colors.steelBlue.color,
                        }}
                        className="invoice-order-link comms-font-size-regular"
                        onClick={() => openOrderDetails(index)}
                      >
                        {refNum}
                      </span>
                    );
                  }
                )
              ) : (
                '-'
              )}
            </span>
          </div>
        </div>

        <div className="divider" />
        <div className="invoice-upload-preview">
          <div className="invoice-upload-preview-item">
            <span
              className="invoice-upload-preview-item-title comms-font-size-small"
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
              }}
            >
              Note
            </span>
            <span
              className="invoice-upload-preview-item-value comms-font-size-regular"
              style={{
                ...theme.fontConfig.regular,
              }}
            >
              {fetchInvoiceDetailsResponse?.isFetching ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 12, marginBottom: '5px' }}
                  width={120}
                />
              ) : fetchInvoiceDetailsResponse?.data?.description &&
                fetchInvoiceDetailsResponse?.data?.description?.length !== 0 ? (
                fetchInvoiceDetailsResponse?.data?.description
              ) : (
                '-'
              )}
            </span>
          </div>
          <div className="invoice-upload-preview-item">
            <span
              className="invoice-upload-preview-item-title comms-font-size-small"
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
              }}
            >
              Invoice Image / Document
            </span>
            <div className="invoice-upload-preview-files">
              {getUploadedMediaResponse?.isFetching ||
              getUploadedMediaResponse?.isLoading ? (
                <>
                  <Skeleton
                    sx={{ height: 120, width: 120 }}
                    animation="wave"
                    variant="rectangular"
                  />
                  <Skeleton
                    sx={{ height: 120, width: 120 }}
                    animation="wave"
                    variant="rectangular"
                  />
                </>
              ) : getUploadedMediaResponse?.data?.length === 0 ? (
                <span
                  style={{ ...theme.fontConfig.regular }}
                  className="comms-font-size-regular"
                >
                  No files uploaded
                </span>
              ) : (
                getUploadedMediaResponse?.data?.map((item, index) => {
                  return (
                    <InvoiceMediaWrapper
                      src={item?.url}
                      downloadInvoiceFile={(src, mediaType) =>
                        downloadInvoiceFile(src, index, mediaType)
                      }
                      key={index}
                      isDownloading={downloadingFileId === index}
                      index={index + 1}
                      docNumber={fetchInvoiceDetailsResponse?.data?.docNumber}
                    />
                  );
                })
              )}
            </div>
          </div>
        </div>
        {/* <div style={{ paddingRight: 10 }}>
          <CustomHeader left={[]} right={[]} />
        </div>
        {fetchInvoiceDetailsResponse?.isFetching ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(
              fetchInvoiceDetailsResponse?.data?.lines ?? []
            )}
          />
        )} */}
      </>
    );
  };

  useEffect(() => {
    if (actionDrawer?.invoiceId) {
      fetchInvoiceDetails({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        inviteId: actionDrawer?.invoiceId,
      });
      getUploadedMedia({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        documentType: 'invoice',
        entityId: actionDrawer?.invoiceId,
        subType: 'invoice_copy',
      });
    }
  }, []);

  return (
    <Drawer
      open={actionDrawer?.open}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <div className="chat-drawer-main">
        <div className="header">
          <div className="title">
            <div className="invoice-heading" style={theme.fontConfig.regular}>
              <span
                className="invoice-heading-text"
                style={theme.fontConfig.regular}
              >
                Invoice Details of
              </span>
              <Avatar size="mini" title={channelName} id={id} emoji={emojiId} />
              {` ${channelName}`}
            </div>
            {renderInvoiceSummary()}
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseActionDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div className="divider" />
        <div className="contents">
          <div className="invoice-list-container">{renderInvoiceDetails()}</div>
        </div>
      </div>
    </Drawer>
  );
};
