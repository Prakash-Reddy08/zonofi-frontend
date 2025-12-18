import React from 'react';
import './chat-action-create-order.scss';
import { CreateOrderWorkbookV2 } from '../../../create-order-workbook-v2/create-order-workbook-v2';
import { CreateOrderWorkbook } from '../../../create-order-workbook/create-order-workbook';
import { ChatActionCreateOrderFooter } from './components/chat-action-create-order-footer';
import { ChatActionCreateOrderHeader } from './components/chat-action-create-order-header';
import { useChatActionCreateOrder } from './hooks/use-chat-action-create-order';
import { ChatActionCreateOrderAllProducts } from './tabs/all-products';
import { CreateOrderRecommendedProducts } from './tabs/recommended-products';
import { OrderSuccess } from './components/order-success';
import { UploadedMediaDrawer } from './components/uploaded-media-drawer/uploaded-media-drawer';
import { UploadedMediaDrawerToggle } from './components/uploaded-media-drawer-toggle/uploaded-media-drawer-toggle';
import { WarningModal } from '@zonofi/shared';
import { DualDrawer } from '@zonofi/seller-design-system';
import { triggerToastMessage } from './utils/utils';
import { ParsingLoader } from './components/parsing-loader/parsing-loader';

const primaryDrawerWidth = '65%';
const getCategoryStyles = (category: string) => {
  switch (category) {
    case 'Masala':
      return { backgroundColor: '#ceeaf9', color: '#164b68' };
    case 'Sprinkler':
      return { backgroundColor: '#e3d0ff', color: '#3f1b73' };
    case 'Chaat':
      return { backgroundColor: '#ffebc2', color: '#734d00' };
    default:
      return { backgroundColor: '#D3D3D3', color: '#333333' };
  }
};
const MemorizedUploadedMediaDrawer = React.memo(
  UploadedMediaDrawer,
  (oldProps, newProps) => {
    const areAllTabsSame =
      oldProps.tabs.length === newProps?.tabs?.length &&
      oldProps?.tabs?.every(
        (tab, index) => tab.tabName === newProps?.tabs?.[index]?.tabName
      );
    const isCurrentTabSame = oldProps?.tab === newProps?.tab;
    const areReferenceFilesSame =
      oldProps.referenceFiles.length === newProps?.referenceFiles?.length &&
      oldProps?.referenceFiles?.every((file, index) => {
        if (file?.url) {
          try {
            const urlObj = new URL(file?.url);
            const pathname = urlObj.pathname;
            const oldFileName = pathname.substring(
              pathname.lastIndexOf('/') + 1
            );
            const newUrlObj = new URL(newProps?.referenceFiles?.[index]?.url);
            const newPathname = newUrlObj.pathname;
            const newFileName = newPathname.substring(
              newPathname.lastIndexOf('/') + 1
            );
            return oldFileName === newFileName;
          } catch (e) {
            return false;
          }
        } else {
          return (
            file?.parsedOutput ===
            newProps?.referenceFiles?.at(index)?.parsedOutput
          );
        }
      });
    return isCurrentTabSame && areReferenceFilesSame && areAllTabsSame;
  }
);
export const ChatActionCreateOrder: React.FC = () => {
  const {
    isOpen,
    tabs,
    tab,
    setTab,
    referenceTab,
    setReferenceTab,
    referenceTabs,
    isReferenceDrawerOpen,
    toggleClick,
    referenceFiles,
    isMicrophonePopupVisible,
    closeMicrophonePopup,
    toggleMicrophonePopup,
    onCloseDrawer,
    onCheckout,
    isCheckingOut,
    orderSummary,

    callCartAPI,
    productsInCart,
    cartAPIResponse,
    onDelete,
    onReplace,
    onChangeQuantity,
    editOrderResponse,
    handleAddToCart,
    handleRemoveFromCart,
    handleChangeQuantity,
    addToCartAPIResponse,
    campaignId,
    onImageUploadSearch,
    imageUploadOpen,
    onImageUploadClick,
    onCloseImageUpload,
    fileDetails,
    isFileError,
    footerRef,
    checkoutScreenData,
    onUploadSelectedFile,
    isUploadingFile,
    onApplyOrderLevelDiscount,
    onApplyLineLevelDiscount,
    applyingDiscount,
    onDeleteUnmapped,
    onReplaceUnMappedProduct,
    triggerFooterKeyboardEvent,
    footerFocusedAction,
    setTriggerFooterKeyboardEvents,
    setFooterFocusedAction,
    refOrderNumber,
    onCancelUpload,
    onCancel,
    isCancellingOrder,
    onCancelConfirmation,
    showCancelPopup,
    setShowCancelPopup,
    onChangePrice,
    handleDownloadXLSX,
    orderNotes,
    setOrderNotes,
    shippingAddress,
    otherDetails,
    updateDetails,
    isPublishingToBot,
    selectedPriceList,
    setSelectedPriceList,
  } = useChatActionCreateOrder();

  return (
    <>
      <DualDrawer
        isOpen={isOpen}
        onClose={onCloseDrawer}
        primaryDrawerComponent={
          checkoutScreenData.showScreen ? (
            <OrderSuccess
              channelName={checkoutScreenData.channelName}
              orderId={checkoutScreenData.orderId}
              primaryBtnClick={onCloseDrawer}
              productQuantity={checkoutScreenData.productsQuantity}
              onClose={onCloseDrawer}
              type={checkoutScreenData.type}
            />
          ) : (
            <div className="chat-action-create-order-drawer">
              <div className="chat-action-create-order">
                <ChatActionCreateOrderHeader
                  tabs={tabs}
                  tab={tab}
                  setTab={setTab}
                  isMicrophonePopupVisible={isMicrophonePopupVisible}
                  closeMicrophonePopup={closeMicrophonePopup}
                  toggleMicrophonePopup={toggleMicrophonePopup}
                  onCloseDrawer={onCloseDrawer}
                  onImageUploadSearch={onImageUploadSearch}
                  onImageUploadClick={onImageUploadClick}
                  onCloseImageUpload={onCloseImageUpload}
                  onUploadSelectedFile={onUploadSelectedFile}
                  onCancelUpload={onCancelUpload}
                  fileDetails={fileDetails}
                  isFileError={isFileError}
                  imageUploadOpen={imageUploadOpen}
                  isUploadingFile={isUploadingFile}
                  refOrderNumber={refOrderNumber}
                  handleDownloadXLSX={handleDownloadXLSX}
                />
                <div className="divider" />
                {tab === 0 ? (
                  <CreateOrderWorkbookV2
                    callCartAPI={callCartAPI}
                    productsInCart={productsInCart}
                    cartAPIResponse={cartAPIResponse}
                    onDelete={onDelete}
                    onReplace={onReplace}
                    orderNotes={orderNotes}
                    setOrderNotes={setOrderNotes}
                    otherDetails={otherDetails}
                    updateDetails={updateDetails}
                    shippingAddress={shippingAddress}
                    onChangeQuantity={onChangeQuantity}
                    editOrderResponse={editOrderResponse}
                    footerRef={footerRef}
                    onDeleteUnmapped={onDeleteUnmapped}
                    onApplyLineLevelDiscount={onApplyLineLevelDiscount}
                    onCloseDrawer={onCloseDrawer}
                    onReplaceUnMappedProduct={onReplaceUnMappedProduct}
                    triggerFooterKeyboardEvent={triggerFooterKeyboardEvent}
                    footerFocusedAction={footerFocusedAction}
                    setTriggerFooterKeyboardEvents={
                      setTriggerFooterKeyboardEvents
                    }
                    setFooterFocusedAction={setFooterFocusedAction}
                    onChangePrice={onChangePrice}
                    replaceUnmappedProductAPIResponse={addToCartAPIResponse}
                    triggerToastMessage={triggerToastMessage}
                    selectedPriceList={selectedPriceList}
                    setSelectedPriceList={setSelectedPriceList}
                  />
                ) : tab === 1 && campaignId ? (
                  <CreateOrderRecommendedProducts
                    getCategoryStyles={getCategoryStyles}
                    productsInCart={productsInCart}
                    handleAddToCart={handleAddToCart}
                    handleRemoveFromCart={handleRemoveFromCart}
                    handleChangeQuantity={handleChangeQuantity}
                    callCartAPI={callCartAPI}
                    editOrderResponse={editOrderResponse}
                    addToCartAPIResponse={addToCartAPIResponse}
                  />
                ) : (
                  <ChatActionCreateOrderAllProducts
                    getCategoryStyles={getCategoryStyles}
                    productsInCart={productsInCart}
                    handleAddToCart={handleAddToCart}
                    handleRemoveFromCart={handleRemoveFromCart}
                    handleChangeQuantity={handleChangeQuantity}
                    editOrderResponse={editOrderResponse}
                    addToCartAPIResponse={addToCartAPIResponse}
                    selectedPriceList={selectedPriceList}
                    setSelectedPriceList={setSelectedPriceList}
                  />
                )}
                <ChatActionCreateOrderFooter
                  onCheckout={onCheckout}
                  isCheckingOut={isCheckingOut}
                  orderSummary={orderSummary}
                  footerRef={footerRef}
                  applyDiscount={onApplyOrderLevelDiscount}
                  applyingDiscount={applyingDiscount}
                  cartAPIResponse={cartAPIResponse}
                  callCartAPI={callCartAPI}
                  footerFocusedAction={footerFocusedAction}
                  setFooterFocusedAction={setFooterFocusedAction}
                  triggerFooterKeyboardEvent={triggerFooterKeyboardEvent}
                  setTriggerFooterKeyboardEvents={
                    setTriggerFooterKeyboardEvents
                  }
                  onCancel={onCancelConfirmation}
                  isCancellingOrder={isCancellingOrder}
                />
              </div>
              {isPublishingToBot && <ParsingLoader />}
            </div>
          )
        }
        secondaryDrawerComponent={
          <MemorizedUploadedMediaDrawer
            tabs={referenceTabs}
            setTab={setReferenceTab}
            tab={referenceTab}
            referenceFiles={referenceFiles}
          />
        }
        secondaryDrawerToggle={
          <UploadedMediaDrawerToggle
            onClick={toggleClick}
            isOpen={isReferenceDrawerOpen}
          />
        }
        haveSecondaryDrawer={true}
        isSecondaryDrawerOpen={isReferenceDrawerOpen}
        width={
          isReferenceDrawerOpen
            ? '90%'
            : `calc(${primaryDrawerWidth} - calc(10% - 68px))`
        }
        primaryDrawerWidth={isReferenceDrawerOpen ? primaryDrawerWidth : '100%'}
        secondaryDrawerWidth="25%"
      />
      <WarningModal
        open={showCancelPopup}
        onClose={() => {
          setShowCancelPopup(false);
        }}
        heading={'Cancel Order'}
        content={
          'Are you sure you want to Cancel Order? This action is irreversible.'
        }
        cancelButton={{
          text: 'No',
          onPress: () => {
            setShowCancelPopup(false);
          },
        }}
        primaryButton={{
          text: 'Yes',
          onPress: () => {
            onCancel();
          },
        }}
      />
    </>
  );
};
