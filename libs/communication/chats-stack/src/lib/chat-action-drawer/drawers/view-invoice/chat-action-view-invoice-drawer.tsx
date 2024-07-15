import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetInvoiceDetailsQuery,
  getPrincipalWorkspaceDetails,
  InvoiceLine,
} from '@zonofi/seller-rtk-store';
import { TableSkeleton, ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import './view-invoice.scss';
import { DetailsHeader } from './details-header';
import { SummarySection } from './summary-section';
import { DrawerWrapper } from '../../drawer-wrapper';
import { OrderEditKeyboardShortcutInfo } from '../view-order/order-edit-keyboard-shortcut-info';
import { ChatDetailsHeader } from './chat-details-header';
import { InvoiceDetails } from './invoice-details';
import _ from 'lodash';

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

  const [showWarningModal, setShowWarningModal] = useState(false);
  const [filteredData, setFilteredData] = useState<InvoiceLine[]>([]);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [searchActive, setSearchActive] = useState<boolean>(false);
  const [searchKey, setSearchKey] = useState<string>('');
  const [getPaymentInvoiceById, response] = useLazyGetInvoiceDetailsQuery();

  const [sortDirection, setSortDirection] = useState('DESC');

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { open, entityId: invoiceId, customerId } = actionDrawer;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  React.useEffect(() => {
    console.log('triggered,invoiceId',)
    getPaymentInvoiceById({
      workspaceId: selectedPrincipal.sellerId,
      inviteId: invoiceId ?? '',
    });
  }, [invoiceId]);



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
      <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
        {mainComponent}
      </DrawerWrapper>
    );
  };

  const windowComponent = (mainComponent: any) => {
    return mainComponent;
  };

  const invoiceData = filteredData?.length > 0 ? filteredData : invoiceLines

  const mainComponent = (
    <>
      <main className="invoice-container">
        
        {actionDrawer?.onClickNavigation && (
          <ChatDetailsHeader
            goBack={() => {
              actionDrawer?.onClickNavigation &&
                actionDrawer?.onClickNavigation();
            }}
            isBackShow={true}
            headerText={'Invoice Details'}
            showClose={true}
            onClose={onCloseActionDrawer}
          />
        )}
        <DetailsHeader
          data={response?.data}
          onClose={onCloseActionDrawer}
          onOpenKeyboardInfo={() => setShowKeyboardShortcuts(true)}
          hideCloseIcon={hideCloseIcon || !_.isUndefined(actionDrawer?.onClickNavigation)}
        />
        <SummarySection data={response?.data} />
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
            data={
              response?.data?.lines
                ? response?.data?.lines
                : []
            }
          />
        )}
      </main>
      <OrderEditKeyboardShortcutInfo
        onClickClose={() => setShowKeyboardShortcuts(false)}
        showKeyboardShortcuts={showKeyboardShortcuts}
      />
    </>
  );

  if (isWindowComponent) {
    return windowComponent(mainComponent);
  }
  return drawerComponent(mainComponent);
};
