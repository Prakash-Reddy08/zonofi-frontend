import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  useAppSelector,
  getPrincipalWorkspaceDetails,
  useLazyGetIndividualPaymentsQuery,
  getSelectedCustomerDetails,
  PaymentInvoiceMap,
} from '@zonofi/seller-rtk-store';
import { TableSkeleton, ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import './view-payment.scss';
import { DetailsHeader } from './details-header';
import { SummarySection } from './summary-section';
import { DrawerWrapper } from '../../drawer-wrapper';
import { OrderEditKeyboardShortcutInfo } from '../view-order/order-edit-keyboard-shortcut-info';
import { ChatDetailsHeader } from './chat-details-header';
import { PaymentDetails } from './payment-details';
import _ from 'lodash';

export const ChatActionViewPaymentDrawer: React.FC<{
  isWindowComponent?: boolean;
  hideCloseIcon?: boolean;
  onClosePaymentDetailsWindow?: () => void;
}> = ({
  isWindowComponent,
  hideCloseIcon,
  onClosePaymentDetailsWindow,
}) => {
  const theme = useContext(ThemeContext).theme;
  const [paymentLines, setPaymentLines] = useState<PaymentInvoiceMap[]>([]);
  const [sortBy, setSortBy] = useState('invoiceDate');

  const [showWarningModal, setShowWarningModal] = useState(false);
  const [filteredData, setFilteredData] = useState<PaymentInvoiceMap[]>([]);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [searchActive, setSearchActive] = useState<boolean>(false);
  const [searchKey, setSearchKey] = useState<string>('');
  const [fetch, response] = useLazyGetIndividualPaymentsQuery();
  const [sortDirection, setSortDirection] = useState('DESC');

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { open, entityId: paymentId, customerId } = actionDrawer;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);

  React.useEffect(() => {
    fetch({
      paymentId: paymentId ?? '',
      includeSettlement: true,
      workspaceId: selectedCustomerDetails.id || selectedPrincipal.customerId,
      sellerWorkspaceId: selectedPrincipal?.sellerId,
    });
  }, [paymentId]);

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
    setSearchActive(false);
    setSearchKey('');
    onClosePaymentDetailsWindow && onClosePaymentDetailsWindow();
  };

  useEffect(() => {
    if (response?.data && response?.isSuccess)
      setPaymentLines(response?.data?.paymentInvoiceMap);
  }, [response]);

  const getSortingList = (sortBy: string) => {
    let sortList;
    if (sortDirection === 'DESC') {
      sortList = paymentLines.slice().sort((a, b) => b[sortBy] - a[sortBy]);
    } else {
      sortList = paymentLines.slice().sort((a, b) => a[sortBy] - b[sortBy]);
    }
    setPaymentLines(sortList);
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

  const paymentData = filteredData?.length > 0 ? filteredData : paymentLines;

  const mainComponent = (
    <>
      <main className="payment-container">
        {actionDrawer?.onClickNavigation && (
          <ChatDetailsHeader
            goBack={() => {
              actionDrawer?.onClickNavigation &&
                actionDrawer?.onClickNavigation();
            }}
            isBackShow={true}
            headerText={'Payment Details'}
            showClose={true}
            onClose={onCloseActionDrawer}
          />
        )}
        <DetailsHeader
          data={response?.data}
          onClose={onCloseActionDrawer}
          onOpenKeyboardInfo={() => setShowKeyboardShortcuts(true)}
          hideCloseIcon={
            hideCloseIcon || !_.isUndefined(actionDrawer?.onClickNavigation)
          }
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
          <PaymentDetails
            filteredData={paymentData}
            setFilteredData={setFilteredData}
            searchActive={searchActive}
            setSearchActive={setSearchActive}
            searchKey={searchKey}
            setSearchKey={setSearchKey}
            setSortBy={setSortBy}
            sortDirection={sortDirection}
            setSortDirection={setSortDirection}
            data={
              response?.data?.paymentInvoiceMap
                ? response?.data?.paymentInvoiceMap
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
