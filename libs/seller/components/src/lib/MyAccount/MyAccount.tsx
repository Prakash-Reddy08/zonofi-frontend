import React, { useState, useEffect, useContext, useRef, useMemo } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  useAppSelector,
  getWorkspace,
  useLazyGetWorkspaceQuery,
  getUserData,
  useLazyGetHierarchyListQuery,
  useUpdateWorkspaceDetailsMutation,
  useUpdateUserMutation,
  dispatch,
  showToast,
  ErrorVariants,
  useLazyGetPaymentStatusQuery,
  BillingAndPlanDetailsResponse,
} from '@zonofi/seller-rtk-store';
import { isValidName, isValidPostcode } from '@zonofi/seller-utilities';
import { Text, View, ScrollView, Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  LinearGradientCard,
  NewSwitchTabs,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Button } from 'react-native-paper';
import _ from 'lodash';
import { FirmDetails } from './FirmDetails';
import { UserProfile } from './UserProfile';
import { TimeZoneAndHierarchyDetails } from './TimeZoneAndHierarchyDetails';
import { FirmAddress } from './FirmAddress';
import { FirmLicense } from './FirmLicense';
import './myAccount.scss';
import { display } from '@mui/system';
import { useMyAccount } from './hooks/useMyAccout';
import { Profile } from './Profile';
import { MyPlanCreditsData } from './myPlanCreditsData';
import CompanyDetails from './components/company-details';
import { CompanyEditModal } from './components/company-edit-modal';
import { ContactDetails } from './components/contact-details';
import { ContactEditModal } from './components/contact-edit-modal';
import { OtherDetailsEditModal } from './components/other-details-edit-modal';
import { OtherDetails } from './components/other-details';
import { TopUpPaymentLoader } from './components/top-up-payment-loader';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { TopUpStatusModal } from './components/top-up-status-modal';
import { TopUpModalDetails } from './components/topUpModalDetails';
import { getFormattedAmount } from '@zonofi/common';
import { ManageAccount } from '../ManageAccount/manage-account';

export const MyAccount: React.FC = () => {
  const workspaceData = useAppSelector(getWorkspace);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sellerWorkspaceId = searchParams.get('workspaceId');
  const hostedPageId = searchParams.get('hostedpage_id');
  const [isSaveActive, setIsSaveActive] = useState(false);
  const [fetchWorkspace, workspaceResponse] = useLazyGetWorkspaceQuery();
  const workspaceId = workspaceData.id;
  const { user } = workspaceData;
  const userData = useAppSelector(getUserData);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [modal, setModal] = useState<boolean>(false);
  const [showState, setShowState] = useState(false);
  const [getHierarchyList] = useLazyGetHierarchyListQuery();
  const [isUserUpdated, setIsUserUpdated] = useState(false);
  const [isworkspaceUpdated, setIsworkspaceUpdated] = useState(false);
  const [screenWidth, setScreenWidth] = useState(
    Dimensions.get('window').width
  );
  const {
    tabs,
    selectedTab,
    setSelectedTab,
    modalState,
    setModalState,
    onCloseModal,
    openCompanyEdit,
    openContactEdit,
    openOtherDetailsEdit,
    getCreditAndBillilngAPICall,
    getCreditAndBillilngAPIResponse,
  } = useMyAccount();
  useEffect(() => {
    const handleScreenResize = () => {
      setScreenWidth(Dimensions.get('window').width);
    };
    Dimensions.addEventListener('change', handleScreenResize);
  }, []);

  const [addressErrorMsg, setAddressErrorMsg] = useState({
    userName: { isShow: false, msg: '' },
    emailId: { isShow: false, msg: '' },
    gstNumber: { isShow: false, msg: '' },
    address: { isShow: false, msg: '' },
    pincode: { isShow: false, msg: '' },
    city: { isShow: false, msg: '' },
    firmEmail: { isShow: false, msg: '' },
    state: { isShow: false, msg: '' },
    firmName: { isShow: false, msg: '' },
  });

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('');
  const [paymentProcessing, setPaymentProcessing] = useState<boolean>(false);
  const [paymentSuccess, setPaymentSuccess] = useState<boolean>(false);
  const [paymentStatusModal, setPaymentStatusModal] = useState<boolean>(false);
  const [selectedOrderAmount, setSelectedOrderAmount] = useState<string | null>(
    null
  );
  const [selectedMessageAmount, setSelectedMessageAmount] = useState<
    string | null
  >(null);
  const [paymentStatusReq, paymentStatusRes] = useLazyGetPaymentStatusQuery();

  const [updateWorkspaceDetails, updateWorkspaceDetailsResponse] =
    useUpdateWorkspaceDetailsMutation();
  const [updateUserToServer, updateUserResponse] = useUpdateUserMutation();
  const [hierarchy, setHierarchy] = useState({
    communicationHierarchy: '',
    routeHierarchy: '',
  });
  const [effects, setEffects] = useState({
    showCurrency: false,
    showTimeZone: false,
    showHierarchy: false,
    showRoutesHierarchy: false,
  });
  const [details, setDetails] = useState({
    timeZone: '',
    currency: '',
  });
  const [firmDetails, setFirmDetails] = useState({
    gstin: '',
    firmEmail: '',
    firmName: '',
    spaceName: '',
    companyRefCode: '',
    physicalAddress: {
      postcode: '',
      city: '',
      state: '',
      neighborhood: '',
      formatted: '',
      suburb: '',
      pinCode: '',
    },
    language: '',
  });
  const [userDetails, setUserDetails] = useState({
    username: user?.firstName,
    emailId: user?.email,
    contentType: '',
    phone: user?.mobile,
  });

  const validateEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailPattern.test(email);
  };

  const validateGSTNumber = (gstNumber) => {
    const regex =
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;
    const trimmedGSTNumber = gstNumber.replace(/\s/g, '');
    if (regex.test(trimmedGSTNumber)) {
      return true;
    } else {
      return false;
    }
  };

  const retryPayment = () => {
    setPaymentStatusModal(false);
    setIsTopUpModalOpen(true);
  };

  const isGstinDisabled =
    (_.isEmpty(workspaceData?.businessDetails?.gstin) ||
      _.isUndefined(workspaceData?.businessDetails?.gstin) ||
      _.isNull(workspaceData?.businessDetails?.gstin) ||
      addressErrorMsg?.gstNumber.isShow) &&
    workspaceResponse?.isSuccess &&
    !_.isEmpty(workspaceResponse?.data)
      ? false
      : true;

  const physicalAddress = workspaceData?.businessDetails?.physicalAddress;
  const initialAddress = workspaceData?.address;

  const setFirmDetailsValues = () => {
    setFirmDetails({
      gstin: workspaceData?.businessDetails?.gstin,
      firmEmail: workspaceData?.businessDetails?.companyEmail ?? '',
      firmName: workspaceData?.businessDetails?.legalName ?? '',
      spaceName: workspaceData?.spaceName ?? '',
      companyRefCode: workspaceData?.code ?? '',
      physicalAddress: {
        postcode: physicalAddress?.postcode ?? initialAddress?.postcode,
        city: physicalAddress?.city ?? initialAddress?.city ?? '',
        state: physicalAddress?.state ?? initialAddress?.state ?? '',
        neighborhood:
          physicalAddress?.neighborhood ?? initialAddress?.neighborhood ?? '',
        formatted:
          (physicalAddress?.formatted || workspaceData?.address?.address1) ??
          '',
        suburb: physicalAddress?.suburb ?? initialAddress?.suburb ?? '',
        pinCode: physicalAddress?.pincode ?? '',
      },
      language: workspaceData?.isoLanguageCode === 'en' ? 'English' : 'Hindi',
    });
    setDetails({
      timeZone: workspaceData?.timeZone ?? '',
      currency: workspaceData?.defaultCurrencyCode ?? undefined,
    });
  };

  useEffect(() => {
    if (hostedPageId) {
      setPaymentProcessing(true);
      const pollApi = async () => {
        try {
          await paymentStatusReq({
            params: {
              hostedPageId: hostedPageId!,
              sellerWorkspaceId: workspaceId!,
            },
          });
        } catch (error) {
          console.error('Polling error:', error);
        }
      };

      pollApi();
      //@ts-ignore
      intervalRef.current = setInterval(pollApi, 3000);

      // Set timeout to stop polling after 60 seconds
      //@ts-ignore
      timeoutRef.current = setTimeout(() => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        setPaymentProcessing(false);
        setPaymentSuccess(false);
        setPaymentStatusModal(true);
      }, 60000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [hostedPageId, workspaceId]);

  useEffect(() => {
    if (paymentStatusRes?.data?.status === 'paid') {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setPaymentProcessing(false);
      setPaymentSuccess(true);
      setPaymentStatusModal(true);
    }
  }, [paymentStatusRes]);

  useEffect(() => {
    const firmDetaisLanguageConfig =
      firmDetails.language === 'English' ? 'en' : 'hi';
    if (
      firmDetails.gstin !== workspaceData?.businessDetails?.gstin ||
      firmDetails.firmEmail !== workspaceData?.businessDetails?.companyEmail ||
      firmDetails.firmName !== workspaceData?.businessDetails?.legalName ||
      firmDetails.companyRefCode !==
        workspaceData?.businessDetails?.companyRefCode ||
      firmDetails.spaceName !== workspaceData?.spaceName ||
      firmDetails.physicalAddress.postcode !== physicalAddress?.postcode ||
      firmDetails.physicalAddress.formatted !== physicalAddress?.formatted ||
      firmDetails.physicalAddress.city !== physicalAddress?.city ||
      firmDetails.physicalAddress.state !== physicalAddress?.state ||
      details.timeZone !== workspaceData?.timeZone ||
      details.currency !== workspaceData?.defaultCurrencyCode ||
      firmDetaisLanguageConfig !== workspaceData?.isoLanguageCode ||
      _.isNull(physicalAddress)
    ) {
      setIsworkspaceUpdated(true);
    } else {
      setIsworkspaceUpdated(false);
    }
  }, [firmDetails, details]);

  useEffect(() => {
    if (userData.firstName !== userDetails.username) {
      setIsUserUpdated(true);
    } else {
      setIsUserUpdated(false);
    }
  }, [userDetails]);

  useEffect(() => {
    setFirmDetailsValues();
    setIsSaveActive(false);
  }, []);

  const setErrorMessage = (key: string, msg: string) => {
    setAddressErrorMsg({
      ...addressErrorMsg,
      [key]: { msg: msg, isShow: true },
    });
    return false;
  };

  const isValidate = () => {
    if (_.isEmpty(userDetails?.username)) {
      return setErrorMessage('userName', "Name can't be empty.");
    } else if (userDetails?.username?.length <= 2) {
      return setErrorMessage('userName', 'Please Enter atleast 3 characters.');
    } else if (_.isEmpty(userDetails?.emailId)) {
      return setErrorMessage('emailId', "Email id can't be empty.");
    } else if (!validateEmail(userDetails?.emailId)) {
      return setErrorMessage('emailId', 'Please enter a valid email.');
    } else {
      return true;
    }
  };

  const areCompanyDetailsValid = () => {
    if (_.isEmpty(firmDetails.gstin)) {
      return setErrorMessage('gstNumber', "Gst Number can't be empty.");
    } else if (_.isEmpty(firmDetails.firmEmail)) {
      return setErrorMessage('firmEmail', "Firm Email can't be empty.");
    } else if (!validateEmail(firmDetails.firmEmail)) {
      return setErrorMessage('firmEmail', 'Please enter a valid email.');
    } else if (_.isEmpty(firmDetails.firmName)) {
      return setErrorMessage('firmName', "Firm Name can't be empty.");
    } else if (!isValidName(firmDetails.firmName)) {
      return setErrorMessage('firmName', 'Please enter a valid name.');
    } else if (_.isEmpty(firmDetails?.physicalAddress?.formatted)) {
      return setErrorMessage('address', "Address can't be empty.");
    } else if (firmDetails?.physicalAddress?.formatted?.length <= 3) {
      return setErrorMessage('address', 'Address must be 4 characters.');
    } else if (_.isEmpty(firmDetails.physicalAddress.postcode)) {
      return setErrorMessage('pincode', "Pincode can't be empty.");
    } else if (
      !isValidPostcode(firmDetails.physicalAddress.postcode) ||
      firmDetails.physicalAddress.postcode?.length < 6
    ) {
      return setErrorMessage('pincode', 'Please enter a valid pincode.');
    } else if (_.isEmpty(firmDetails.physicalAddress.city)) {
      return setErrorMessage('city', "City can't be empty.");
    } else if (!isValidName(firmDetails.physicalAddress.city)) {
      return setErrorMessage('city', 'Please enter a valid city name.');
    } else if (_.isEmpty(firmDetails.physicalAddress.state)) {
      return setErrorMessage('state', "State can't be empty.");
    } else {
      return true;
    }
  };
  const saveFirmDetails = async () => {
    if (areCompanyDetailsValid()) {
      updateWorkspaceDetails({
        physicalAddress: firmDetails.physicalAddress,
        workspaceId,
        legalName: firmDetails.firmName,
        companyRefCode: firmDetails.companyRefCode,
        defaultCurrencyCode: details.currency,
        timeZone: details.timeZone,
        communicationHierarchy: hierarchy.communicationHierarchy,
        spaceName: firmDetails.spaceName,
        companyEmail: firmDetails.firmEmail,
        routeHierarchy: hierarchy.routeHierarchy,
        gstin: firmDetails.gstin,
        ...(firmDetails?.language
          ? { isoLanguageCode: firmDetails.language === 'Hindi' ? 'hi' : 'en' }
          : {}),
      });
    }
  };

  const saveUserProfile = async () => {
    if (isValidate()) {
      const userObj = {
        email: userDetails.emailId,
        firstName: userDetails.username,
        contentType: userDetails.contentType,
      };
      updateUserToServer(userObj);
    }
  };
  const saveOtherDetails = () => {
    updateWorkspaceDetails({
      workspaceId,
      defaultCurrencyCode: details.currency,
      timeZone: details.timeZone,
    });
  };
  const {
    planAndSubscriptionDetails,
    accountBalance,
    messageConsumption,
    orderConsumption,
  } = useMemo(() => {
    const data =
      getCreditAndBillilngAPIResponse.data as BillingAndPlanDetailsResponse;
    return {
      ...data,
    };
  }, [getCreditAndBillilngAPIResponse.data]);

  const address = useMemo(() => {
    const addressObj = workspaceData?.businessDetails?.physicalAddress;
    const address = `${addressObj?.address1}, ${addressObj?.address2 ?? ''}, ${
      addressObj?.city
    }, ${addressObj?.state} - ${addressObj?.pincode}`;
    return address;
  }, [workspaceData?.businessDetails?.physicalAddress]);

  useEffect(() => {
    if (
      updateWorkspaceDetailsResponse?.data &&
      updateWorkspaceDetailsResponse?.isSuccess &&
      !updateUserResponse?.isError
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Details updated successfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      onCloseModal();
      setIsworkspaceUpdated(false);
    } else if (updateWorkspaceDetailsResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Please try again!',
          responseStatus: 'SOMETHING WENT WRONG',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [updateWorkspaceDetailsResponse]);

  useEffect(() => {
    if (updateUserResponse?.data && updateUserResponse?.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Details updated successfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      onCloseModal();
      setIsUserUpdated(false);
    } else if (updateUserResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Please try again!',
          responseStatus: 'SOMETHING WENT WRONG',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [updateUserResponse]);

  const renderButton = () => {
    const gradientColor = isSaveActive
      ? Object.values(theme.gradientButton)
      : ['#999', '#999'];
    return (
      <LinearGradient
        colors={gradientColor}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={styles.linearGradient}
      >
        <Button
          uppercase={false}
          style={[styles.button]}
          disabled={!isSaveActive}
          onPress={() => {
            if (isUserUpdated && isworkspaceUpdated) {
              saveUserProfile();
              saveFirmDetails();
            } else if (isUserUpdated) {
              saveUserProfile();
            } else if (isworkspaceUpdated) {
              saveFirmDetails();
            }
          }}
        >
          <Text
            style={{
              color: colors.white.color,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            }}
          >
            Save Changes
          </Text>
        </Button>
      </LinearGradient>
    );
  };

  useEffect(() => {
    fetchWorkspace();
    getHierarchyList({ workspaceId: workspaceId });
  }, []);

  useEffect(() => {
    console.log('paymentProcessing: ', paymentProcessing);
    console.log('paymentSuccess: ', paymentSuccess);
  }, [paymentProcessing, paymentSuccess]);

  const myAccountSection = () => {
    return (
      <div className="myAccountSection">
        <div className="cards-container">
          <div className="cardstyle_sec">
            {/* <ScrollView
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          contentContainerStyle={[styles.container]}
          scrollEnabled={
            (effects.showCurrency && !_.isEmpty(details.currency)) ||
              (effects.showHierarchy &&
                !_.isEmpty(hierarchy.communicationHierarchy)) ||
              (effects.showRoutesHierarchy &&
                !_.isEmpty(hierarchy.routeHierarchy)) ||
              (showState && !_.isEmpty(firmDetails.physicalAddress.state)) ||
              (effects.showTimeZone && !_.isEmpty(details.timeZone)) ||
              modal
              ? false
              : true
          }
        > */}
            <div className="companyDetails_sec">
              <div className="company-profile">
                <Profile
                  userData={userData}
                  setDetails={setUserDetails}
                  details={userDetails}
                  setIsSaveActive={setIsSaveActive}
                  setModal={setModal}
                />
              </div>
              {/* <FirmDetails
              firmDetails={firmDetails}
              setFirmDetails={setFirmDetails}
              setIsSaveActive={setIsSaveActive}
              addressErrorMsg={addressErrorMsg}
              setAddressErrorMsg={setAddressErrorMsg}
              screenWidth={screenWidth}
              isGstinDisabled={isGstinDisabled}
            />
            <FirmAddress
              workspaceData={workspaceData}
              firmDetails={firmDetails}
              setFirmDetails={setFirmDetails}
              setEffects={setEffects}
              setIsSaveActive={setIsSaveActive}
              setShowState={setShowState}
              showState={showState}
              addressErrorMsg={addressErrorMsg}
              setAddressErrorMsg={setAddressErrorMsg}
              screenWidth={screenWidth}
            />
            <FirmLicense
              workspaceData={workspaceData}
              screenWidth={screenWidth}
            /> */}
              <CompanyDetails
                companyName={workspaceData?.businessDetails?.legalName}
                tradeName={workspaceData?.spaceName}
                gstin={workspaceData?.businessDetails?.gstin}
                validTill={workspaceData?.gstValidityEndDate ?? '-'}
                address={address}
                email={workspaceData?.businessDetails.companyEmail || '-'}
                referenceCode={workspaceData?.code || '-'}
                onEdit={openCompanyEdit}
              />
            </div>
            <div className="contactDetails_sec">
              {/* <UserProfile
              setIsSaveActive={setIsSaveActive}
              userDetails={userDetails}
              setUserDetails={setUserDetails}
              setModal={setModal}
              addressErrorMsg={addressErrorMsg}
              setAddressErrorMsg={setAddressErrorMsg}
              screenWidth={screenWidth}
            /> */}
              <ContactDetails
<<<<<<< HEAD
                name={user?.firstName || '-'}
                phoneNumber={`+${user?.mobile?.slice(
                  1,
                  user?.mobile?.length - 10
                )} ${user?.mobile?.slice(3)}`}
                email={user?.email}
=======
                name={spaceName}
                phoneNumber={`+${userData?.mobile?.slice(
                  1,
                  userData?.mobile?.length - 10
                )} ${userData?.mobile?.slice(3)}`}
                email={userData?.email}
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                isVerified={true}
                onEdit={openContactEdit}
              />
            </div>
            <div className="otherDetails_sec">
              {/* <TimeZoneAndHierarchyDetails
              workspaceData={workspaceData}
              setEffects={setEffects}
              setDetails={setDetails}
              details={details}
              setHierarchy_={setHierarchy}
              setShowState={setShowState}
              setIsSaveActive={setIsSaveActive}
              screenWidth={screenWidth}
            /> */}
              <OtherDetails
                onEdit={openOtherDetailsEdit}
                timeZone={workspaceData?.timeZone}
                currency={workspaceData?.defaultCurrencyCode}
              />
            </div>

            {/* </ScrollView> */}
            {/* {renderButton()} */}
          </div>
          <div className="myPlanCredit_sec">
            <MyPlanCreditsData
              getCreditAndBillilngAPIResponse={getCreditAndBillilngAPIResponse}
              setIsTopUpModalOpen={setIsTopUpModalOpen}
            />
          </div>
        </div>
        {modalState.isOpen &&
          (modalState.modalType === 'CompanyEdit' ? (
            <CompanyEditModal
              firmDetails={firmDetails}
              setFirmDetails={setFirmDetails}
              setIsSaveActive={setIsSaveActive}
              addressErrorMsg={addressErrorMsg}
              setAddressErrorMsg={setAddressErrorMsg}
              screenWidth={screenWidth}
              isGstinDisabled={isGstinDisabled}
              isOpen={true}
              onClose={onCloseModal}
              onSave={saveFirmDetails}
              isSaving={updateWorkspaceDetailsResponse?.isLoading}
            />
          ) : modalState.modalType === 'ContactEdit' ? (
            <ContactEditModal
              setIsSaveActive={setIsSaveActive}
              userDetails={userDetails}
              setUserDetails={setUserDetails}
              setModal={setModal}
              addressErrorMsg={addressErrorMsg}
              setAddressErrorMsg={setAddressErrorMsg}
              isOpen={true}
              onClose={onCloseModal}
              onSave={saveUserProfile}
              isSaving={updateUserResponse?.isLoading}
            />
          ) : modalState.modalType === 'OtherEdit' ? (
            <OtherDetailsEditModal
              isOpen={true}
              onClose={onCloseModal}
              setDetails={setDetails}
              details={details}
              onSave={saveOtherDetails}
              isSaving={updateWorkspaceDetailsResponse?.isLoading}
            />
          ) : null)}

        <TopUpModalDetails
          isOpen={isTopUpModalOpen}
          onClose={() => setIsTopUpModalOpen(false)}
          onConfirm={(amount) => {
            console.log('Top up with:', amount);
            setIsTopUpModalOpen(false);
            // handle actual top-up logic
          }}
          amount={topUpAmount}
          setAmount={setTopUpAmount}
          availableMessageCredits={getFormattedAmount(
            accountBalance?.find((x) => x?.balanceType === 'consumptions')
              ?.amount
          )}
          availableOrderCredits={getFormattedAmount(
            accountBalance?.find((x) => x?.balanceType === 'transactions')
              ?.amount
          )}
          selectedOrderAmount={selectedOrderAmount}
          setSelectedOrderAmount={setSelectedOrderAmount}
          selectedMessageAmount={selectedMessageAmount}
          setSelectedMessageAmount={setSelectedMessageAmount}
        />
        {paymentProcessing && <TopUpPaymentLoader />}
        {paymentStatusModal && (
          <TopUpStatusModal
            paymentSuccess={paymentSuccess}
            closeModal={() => {
              setPaymentStatusModal(false);
              navigate('/admin/myAccount/firmDetails', { replace: true });
            }}
            onClickSuccess={() => {
              setPaymentStatusModal(false);
              navigate('/admin/myAccount/firmDetails', { replace: true });
              getCreditAndBillilngAPICall();
            }}
            retryPayment={retryPayment}
            selectedMessageAmount={selectedMessageAmount}
            selectedOrderAmount={selectedOrderAmount}
          />
        )}
      </div>
    );
  };

  const renderTab = () => {
    switch (selectedTab) {
      case 0:
        return myAccountSection();
      case 1:
        return <ManageAccount />;
      default:
        return null;
    }
  };

  return (
    <div className="account-page">
      <div className="tabs-wrapper">
        <NewSwitchTabs
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          tabs={tabs}
          tabButtonContainerStyles={{
            paddingLeft: 0,
          }}
        />
        <div className="horizontal-line"></div>
      </div>
      {renderTab()}
    </div>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    borderRadius: '5rem',
    marginVertical: '30rem',
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    width: 281,
  },
  button: {
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  cardStyle: {
    // marginLeft: 10,
    // marginTop: 10,
    // paddingHorizontal: 20,
    width: '50%',
    height: '99%',
    maxWidth: '110vw',
    maxHeight: '89.5vh',
    // maxWidth: '110vh',
    borderRadius: 4,
    position: 'relative',
    zIndex: 0,
  },
  // container: {

  // },
});
