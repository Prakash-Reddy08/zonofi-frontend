import React, { useState, useContext, useEffect } from 'react';
import {
  ThemeContext,
  Theme,
  WarningModal,
  SHARED_PNGS,
  ALL_ROUTES,
} from '@zonofi/shared';
import './style.scss';
import {
  LinkToWhatsAppAccountDrawer,
  WabaAddNewAccountDrawer,
  WhatsappAddWabaAccountDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import { WhatsAppAccountManager } from './whatsapp-account-manager-screen';
import { useWhatsappManager } from './hooks/use-whatsapp-manager';
import { MultiToast, WabaDetailsDrawer } from '@zonofi/seller-design-system';
import {
  MultiToastType,
  dispatch,
  getShowChecklistSidebar,
  updateActionToastDataVisibility,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useLocation, useNavigate } from 'react-router-dom';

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
    isListDataLoading,
    wabaColumns,
    wabaCloudAccountCatalogColumn,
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
    isQrConnectfetched,
    wabaResponse,
    seIsQrConnectfetched,
    warningModal,
    setWarningModal,
    actionToastData,
    errorHandler,
    setErrorHandler,
    deleteWabaAccountApi,
    deleteWabaAccountApiResponse,
    reSyncWhatsappCatalogue,
    toggleWhatsappCatalogue,
    onRefreshTemplate,
    apiResponseData,
    onChangeList,
    wabaTemplateList,
    editFBM,
    setEditFBM,
    editCatalogue,
    setEditCatalogue,
    errorMsg,
    setErrorMsg,
    onSyncCatalogue,
    onSaveCatalogue,
    onSaveFbm,
    isCatalogueSyncLoading,
    isFbmLoading,
  } = useWhatsappManager();

  const navigate = useNavigate();
  const location = useLocation();
  const locationStates = location?.state;
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);
  const [isOnboarded, setIsOnboarded] = useState(false);

  const [isToastOpen, setIsToastOpen] = useState(false);
  const [openWabaDetailsDrawer, setOpenWabaDetailsDrawer] = useState(false);

  // Whatsapp-WABA-Drawer States
  const [isShowBackgroundBlur, setIsShowBackGroundBlur] = useState(false);
  const [isWabaDrawerOpen, setIsWabaDrawerOpen] = useState(false);
  const [value, setValue] = useState<any>('Redington');
  const [disabled, setDisabled] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isAddNewWabaDrawerOpen, setIsAddNewWabaDrawerOpen] =
    useState<boolean>(false);
  const shouldChecklistSidebarBeRendered = useAppSelector(
    getShowChecklistSidebar
  );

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
  const wabaTypeOptions = [
    {
      label: 'Co-existence',
      value: 'Co-existence',
    },
    {
      label: 'Cloud API',
      value: 'Cloud API',
    },
  ];

  const handleCreateProject = () => {
    setIsAddNewWabaDrawerOpen(true);
    setIsWabaDrawerOpen(false);
  };

  useEffect(() => {
    setErrorHandler({
      text: '',
      message: '',
    });
  }, [isWabaDrawerOpen]);

  useEffect(() => {
    const baseLayoutComponent = document.getElementById('layout');
    console.log('baseLayout div element : ', baseLayoutComponent);
    if (isShowBackgroundBlur)
      baseLayoutComponent.style.setProperty('filter', 'blur(4px)');
    else {
      baseLayoutComponent.style.setProperty('filter', 'blur(0px)');
    }
    return () => {
      baseLayoutComponent.style.setProperty('filter', 'blur(0px)');
    };
  }, [isShowBackgroundBlur]);

  useEffect(() => {
    if (
      locationStates &&
      locationStates?.openDrawer &&
      locationStates.openDrawer === 'add'
    ) {
      setIsAddNewWabaDrawerOpen(true);
      navigate(ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path, {
        state: {
          ...locationStates,
          openDrawer: null,
        },
        replace: true,
      });
    }
  }, [location]);

  return (
    <>
      <WhatsAppAccountManager
        isWabaOpen={isWabaDrawerOpen}
        isLinkWhatsappOpen={isLinkWhatsappOpen}
        setIsWabaOpen={setIsWabaDrawerOpen}
        setIsLinkWhatsappOpen={setIsLinkWhatsappOpen}
        connectedUserData={connectedUserData}
        isDataLoading={isDataLoading}
        wahaColumns={wahaColumns}
        wabaColumns={wabaColumns}
        wabaCloudAccountCatalogColumn={wabaCloudAccountCatalogColumn}
        fetchDeletedUserEntry={fetchDeletedUserEntry}
        makeWabaAsDefaultApi={makeWabaAsDefaultApi}
        disconnectWahaUser={disconnectWahaUser}
        updateWahaQrCodeApi={updateWahaQrCodeApi}
        setWarningModal={setWarningModal}
        deleteWabaAccountApi={deleteWabaAccountApi}
        deleteWabaAccountApiResponse={deleteWabaAccountApiResponse}
        reSyncWhatsappCatalogue={reSyncWhatsappCatalogue}
        toggleWhatsappCatalogue={toggleWhatsappCatalogue}
        setOpenWabaDetailsDrawer={setOpenWabaDetailsDrawer}
        onRefreshTemplate={onRefreshTemplate}
      />
      <WhatsappAddWabaAccountDrawer
        disabled={disabled}
        handleConnect={handleConnectWabaAccount}
        handleCreate={handleCreateProject}
        isLoading={isLoading}
        isOpen={isWabaDrawerOpen}
        onClose={() => {
          setIsWabaDrawerOpen(false);
        }}
        wabaAccountDetails={wabaAccountDetails}
        onChange={onChange}
        options={options}
        wabaTypeOptions={wabaTypeOptions}
        isSuccess={isSuccess}
        value={value}
        width="56%"
        wabaResponse={wabaResponse}
        errorHandler={errorHandler}
      />

      <WabaAddNewAccountDrawer
        isOpen={isAddNewWabaDrawerOpen}
        onClose={() => {
          setIsAddNewWabaDrawerOpen(false);
        }}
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
        seIsQrConnectfetched={seIsQrConnectfetched}
        actionToastData={actionToastData}
      />
      <WarningModal
        open={warningModal?.open}
        onClose={() => setWarningModal({ ...warningModal, open: false })}
        heading={warningModal?.heading}
        content={warningModal?.description}
        primaryButton={{
          text: warningModal?.varient === 'delete' ? 'Remove' : 'Disconnect',
          onPress: () => {
            warningModal?.onClick && warningModal?.onClick();
            setWarningModal({ ...warningModal, open: false });
          },
        }}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setWarningModal({ ...warningModal, open: false }),
        }}
        warningIcon={
          warningModal?.varient === 'delete'
            ? SHARED_PNGS.Delete
            : SHARED_PNGS.Disconnect
        }
      />

      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
      {openWabaDetailsDrawer && (
        <WabaDetailsDrawer
          isOpen={openWabaDetailsDrawer}
          onClose={() => {
            setOpenWabaDetailsDrawer(false);
          }}
          apiResponseData={apiResponseData}
          data={wabaTemplateList}
          editFBM={editFBM}
          setEditFBM={setEditFBM}
          editCatalogue={editCatalogue}
          setEditCatalogue={setEditCatalogue}
          errorMsg={errorMsg}
          setErrorMsg={setErrorMsg}
          onChange={onChangeList}
          isFbmLoading={isFbmLoading}
          onSaveFbm={onSaveFbm}
          isDataLoading={isListDataLoading}
          isCatalogueSyncLoading={isCatalogueSyncLoading}
          onSaveCatalogue={onSaveCatalogue}
          onSyncCatalogue={onSyncCatalogue}
        />
      )}
    </>
  );
};
