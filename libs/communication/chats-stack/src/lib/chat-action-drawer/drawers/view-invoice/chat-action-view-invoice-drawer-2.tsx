import {
    CreateOrderResponse,
    PoOrderDetailsResponse,
    ProductVariants,
    closeChatActionDrawer,
    dispatch,
    getChatActionDrawer,
    getSelectedPrincipalAccount,
    getWorkspaceId,
    useAppSelector,
    useGetOrderDetailsMutation,
    useGetTrackPODetailsMutation,
    useEditOrderMutation,
    OrderLine,
    showToast,
    UpdateOrderRequest,
    ErrorVariants,
    useGetLoggedInUserType,
    useLazyGetInvoiceDetailsQuery,
    getPrincipalWorkspaceDetails,
    InvoiceLine,
  } from '@zonofi/seller-rtk-store';
  import { TableSkeleton, ThemeContext, WarningModal } from '@zonofi/shared';
  import React, { useContext, useEffect, useMemo, useState } from 'react';
  import './view-order.scss';
  import _, { isEmpty } from 'lodash';
  import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
  import { OrderData, OrderDataLine } from './interface';
  import { DetailsHeader } from './details-header';
  import { SummarySection } from './summary-section';
  import { OrderDetails } from './order-details';
  import { DrawerWrapper } from '../../drawer-wrapper';
  import { OrderEditKeyboardShortcutInfo } from './order-edit-keyboard-shortcut-info';
  import { ChatDetailsHeader } from './chat-details-header';
  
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
    const loggedInUser = useGetLoggedInUserType();
    const [invoiceLines, setInvoiceLines] = useState<InvoiceLine[]>([]);
    
    const [editLineId, setEditLineId] = useState<number | string>(-1);
    const [showWarningModal, setShowWarningModal] = useState(false);
    const [filteredData, setFilteredData] = useState<InvoiceLine[]>([]);
    const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
    const [searchActive, setSearchActive] = useState<boolean>(false);
    const [searchKey, setSearchKey] = useState<string>('');
    const [selectedPoLineId, setSelectedPoLineId] = useState<string>();
    const [getPaymentInvoiceById, response] = useLazyGetInvoiceDetailsQuery();
    const [errorMessage, setErrorMessage] = useState<string>('');

    const actionDrawer = useAppSelector(getChatActionDrawer);
    const { open, entityId: invoiceId, customerId } = actionDrawer;
  
    const workspaceId = useAppSelector(getWorkspaceId);
    const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);;

  React.useEffect(() => {
    getPaymentInvoiceById({
        workspaceId: selectedPrincipal.sellerId,
        inviteId: invoiceId ?? '',
      });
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
  
    const mainComponent = (
      <>
        <main className="order-container">
          {actionDrawer?.onClicNavigation && (
            <ChatDetailsHeader
              goBack={() => {
                actionDrawer?.onClicNavigation &&
                  actionDrawer?.onClicNavigation();
              }}
              isBackShow={true}
              headerText={'Order Details'}
              showClose={false}
            />
          )}
          <DetailsHeader
            data={data}
            onClose={onCloseActionDrawer}
            onOpenKeyboardInfo={() => setShowKeyboardShortcuts(true)}
            hideCloseIcon={hideCloseIcon}
          />
          <SummarySection data={data} />
          {isLoading ? (
            <TableSkeleton columnCount={3} />
          ) : fetchOrderResponse?.isError || fetchPoFileResponse?.isError ? (
            <span
              className="comms-font-size-medium"
              style={{ ...theme.fontConfig.regular, padding: 16 }}
            >
              Something went wrong!
            </span>
          ) : (
            <div/>
            // <OrderDetails
            //   data={data}
            //   customerId={customerId}
            //   allowEdit={allowEdit}
            //   isPO={isPoFile}
            //   editLineId={editLineId}
            //   setEditLineId={setEditLineId}
            //   onSave={onSaveChanges}
            //   onDelete={onDelete}
            //   onAddNewProduct={onAddNewProduct}
            //   onIncrementDecrement={onIncrementDecrement}
            //   saveLoading={saveLoading}
            //   onReplace={onReplace}
            //   filteredData={filteredData}
            //   setFilteredData={setFilteredData}
            //   searchActive={searchActive}
            //   setSearchActive={setSearchActive}
            //   searchKey={searchKey}
            //   setSearchKey={setSearchKey}
            //   orderId={orderId}
            //   onCloseActionDrawer={onCloseActionDrawer}
            //   notifyToBuyerFlag={
            //     data?.notifyToBuyer ||
            //     editOrderResponse?.data?.order?.notifyToBuyer
            //   }
            //   selectedPoLineId={selectedPoLineId}
            //   setSelectedPoLineId={setSelectedPoLineId}
            //   isZoAIScreen={isZoAIScreen}
            //   onOrderAccept={onOrderAccept}
            //   editOrderInParentDrawer={editOrderInParentDrawer}
            // />
          )}
        </main>
        <WarningModal
          open={showWarningModal}
          onClose={() => setShowWarningModal(false)}
          content={'Are you sure, you want to delete this product?'}
          cancelButton={{
            text: editOrderResponse?.isLoading ? 'Please Wait...' : 'Remove',
            onPress: onConfirmDelete,
          }}
          primaryButton={{
            text: 'Cancel',
            onPress: () => {
              setShowWarningModal(false);
            },
          }}
          heading={''}
        />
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
  
  