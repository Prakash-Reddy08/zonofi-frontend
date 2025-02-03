import React, { useState, useContext, useEffect } from 'react';
import { OnboardingForm } from './OnboardingForm';
import {
  ThemeContext,
  Theme,
  ListingPageBaseLayout,
  Modal,
} from '@zonofi/shared';
import { OnboardingCorousel } from './OnboardingCorousel';
import { SuccessScreen } from './SuccessScreen';
import { OnboardingSuccessModalCotent } from './SuccessModal';
import { Toast, ToastType } from '@zonofi/seller-design-system';
import './style.scss';
import {
  LinkToWhatsAppAccountDrawer,
  WhatsappAddWabaAccountDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import { WhatsAppAccountManager } from './whatsapp-account-manager-screen';
import { useWhatsappManager } from './hooks/use-whatsapp-manager';

interface Props {}

type sKey = 'container' | 'left' | 'right';

const getStyles = (theme: Theme): Record<sKey, React.CSSProperties> => ({
  container: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  left: {
    flex: 1,
    display: 'flex',
  },
  right: {
    overflow: 'scroll',
    margin: 40,
    display: 'flex',
    flexDirection: 'column',
    background: '#FFFFFF',
    boxShadow: '0px 1px 12px #BFC0C2',
    border: '1px solid #ECF0F5',
    borderRadius: 12,
    flex: 0.3,
  },
});

export const WhatsAppOnboardingScreen: React.FC<Props> = () => {

  const {
    phoneNumber,
    setPhoneNumber,
    onFetchQR,
    isFetchQRLoading,
    isEdit,
    setIsEdit,
    inputDisabled,
    setInputDisabled,
    wahaLinkQRCode,
    setWahaLinkQRCode,
    connectedUserData,
    isDataLoading,
    wabaColumns,
    wahaColumns,
    wabaAccountDetails, 
    onChange,
    handleConnectWabaAccount,
    isSuccess,
    fetchDeletedUserEntry,
    makeWabaAsDefaultApi,
    disconnectWahaUser,
    updateWahaQrCodeApi,
    isLinkWhatsappOpen, 
    setIsLinkWhatsappOpen,
    isQrConnectfetched
  } = useWhatsappManager();

  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);
  const [isOnboarded, setIsOnboarded] = useState(false);

  const [isToastOpen, setIsToastOpen] = useState(false);
  const [showError, setShowError] = React.useState<boolean>(false);

  // Whatsapp-WABA-Drawer States
  const [isShowBackgroundBlur, setIsShowBackGroundBlur] = useState(false);
  const [isWabaDrawerOpen, setIsWabaDrawerOpen] = useState(false);
  const [value, setValue] = useState<any>('Redington');
  const [disabled, setDisabled] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // const handleError = () => {
  //   setIsShowBackGroundBlur(false);
  //   setIsToastOpen(true);
  //   setTimeout(() => setIsToastOpen(false), 1500);
  // };

  // const handleSuccess = () => {
  //   setIsShowBackGroundBlur(false);
  //   setTimeout(() => setIsOnboarded(true), 500);
  //   // setIsOpen(true);
  // };

  // Whatsapp-WABA-Drawer-Handler-Functions
  // const handleDrawerOpen = () => {
  //   setIsWabaDrawerOpen(false);
  // };

  // const onLinkWhatsappClose = () => {
  //   setIsLinkWhatsappOpen(false);
  // };

  // const handleBackgrounBlur = () => {
  //   setTimeout(() => setIsShowBackGroundBlur(true), 100);
  // };

  const options = [
    {
      label: 'Redington',
      value: 'Redington',
    },
    {
      label: 'example',
      value: 'example',
    },
  ];



  const handleShowError = () => {
    setShowError((prev) => !prev);
  };

  const handleCreateProject = () => {};

  useEffect(() => {
    const baseLayoutComponent = document.getElementById('base-layout');
    if (isShowBackgroundBlur)
      baseLayoutComponent.style.setProperty('filter', 'blur(4px)');
    else {
      baseLayoutComponent.style.setProperty('filter', 'blur(0px)');
    }
    return () => {
      baseLayoutComponent.style.setProperty('filter', 'blur(0px)');
    };
  }, [isShowBackgroundBlur]);

  return (
    <>
      {/* {isOnboarded ? (
        <SuccessScreen />
      ) : (
        <ListingPageBaseLayout colors={Object.values(['#ECF0F5', '#ECF0F5'])}>
          <div style={styles.container}>
            <section data-name="left" style={styles.left}>
              <OnboardingCorousel />
            </section>
            <section data-name="right">
              <OnboardingForm
                handleError={handleError}
                handleSuccess={handleSuccess}
                handleBackgrounBlur={handleBackgrounBlur}
              />
            </section>
          </div>
        </ListingPageBaseLayout>
      )}
      <Modal
        open={isOpen}
        onClickClose={onClose}
        customModalStyle={{
          paddingHorizontal: 40,
          paddingTop: 80,
          paddingBottom: 40,
        }}
        modalContent={<OnboardingSuccessModalCotent onPress={onClose} />}
      /> */}
      <WhatsAppAccountManager
        isWabaOpen={isWabaDrawerOpen}
        isLinkWhatsappOpen={isLinkWhatsappOpen}
        setIsWabaOpen={setIsWabaDrawerOpen}
        setIsLinkWhatsappOpen={setIsLinkWhatsappOpen}
        connectedUserData={connectedUserData}
        isDataLoading={isDataLoading}
        wahaColumns={wahaColumns}
        wabaColumns={wabaColumns}
        fetchDeletedUserEntry={fetchDeletedUserEntry}
        makeWabaAsDefaultApi={makeWabaAsDefaultApi}
        disconnectWahaUser={disconnectWahaUser}
        updateWahaQrCodeApi={updateWahaQrCodeApi}
      />
      <WhatsappAddWabaAccountDrawer
        disabled={disabled}
        handleConnect={handleConnectWabaAccount}
        handleCreate={handleCreateProject}
        showError={showError}
        handleShowError={handleShowError}
        isLoading={isLoading}
        isOpen={isWabaDrawerOpen}
        onClose={() => {
          setIsWabaDrawerOpen(false);
        }}
        wabaAccountDetails={wabaAccountDetails}
        onChange={onChange}
        options={options}
        isSuccess={isSuccess}
        value={value}
        width="56%"
      />
      <LinkToWhatsAppAccountDrawer
        isOpen={isLinkWhatsappOpen}
        onClose={() => {
          setIsLinkWhatsappOpen(false);
        }}
        mobileNumber={phoneNumber}
        setMobileNumber={setPhoneNumber}
        onFetchQR={onFetchQR}
        isLoading={isFetchQRLoading}
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        inputDisabled={inputDisabled}
        setInputDisabled={setInputDisabled}
        wahaLinkQRCode={wahaLinkQRCode}
        setWahaLinkQRCode={setWahaLinkQRCode}
        updateWahaQrCodeApi={updateWahaQrCodeApi}
        isQrConnectfetched={isQrConnectfetched}
      />
      {/* <Toast
        open={isToastOpen}
        setToast={setIsToastOpen}
        title={'Error!'}
        description={'Something went wrong, Please try again.'}
        toastType={ToastType.ERROR}
      /> */}
    </>
  );
};
