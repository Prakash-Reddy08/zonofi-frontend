import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  useAppSelector,
  getWorkspace,
  getUserData,
  useUpdateWorkspaceDetailsMutation,
  useUpdateUserMutation,
  dispatch,
  showToast,
  ErrorVariants,
  useLazyGetPaymentStatusQuery,
  BillingAndPlanDetailsResponse,
  useLazyGetWorkspaceQuery,
  useLazyGetHierarchyListQuery,
} from '@zonofi/seller-rtk-store';
import { isValidName, isValidPostcode } from '@zonofi/seller-utilities';
import { Dimensions } from 'react-native';
import { NewSwitchTabs } from '@zonofi/shared';
import _ from 'lodash';
import './myAccount.scss';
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
import { Credits } from './Credits/Credits';
import { ManagePlans } from './components/manage-plans';

export const MyAccount: React.FC = () => {
  const workspaceData = useAppSelector(getWorkspace);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const hostedPageId = searchParams.get('hostedpage_id');
  const [isSaveActive, setIsSaveActive] = useState(false);
  const workspaceId = workspaceData.id;
  const { user } = workspaceData;
  const userData = useAppSelector(getUserData);
  const [screenWidth, setScreenWidth] = useState(
    Dimensions.get('window').width
  );
  const {
    tabs,
    selectedTab,
    setSelectedTab,
    modalState,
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
  const [fetchWorkspace, workspaceResponse] = useLazyGetWorkspaceQuery();
  const [getHierarchyList] = useLazyGetHierarchyListQuery();
  const [selectedMessageAmount, setSelectedMessageAmount] = useState<
    string | null
  >(null);
  const [paymentStatusReq, paymentStatusRes] = useLazyGetPaymentStatusQuery();

  const [updateWorkspaceDetails, updateWorkspaceDetailsResponse] =
    useUpdateWorkspaceDetailsMutation();
  const [updateUserToServer, updateUserResponse] = useUpdateUserMutation();
  const [details, setDetails] = useState({
    timeZone: '',
    currency: '',
    language: '',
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
    mobile: '',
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

  const retryPayment = () => {
    setPaymentStatusModal(false);
    setIsTopUpModalOpen(true);
  };

  const isGstinDisabled =
    _.isEmpty(workspaceData?.businessDetails?.gstin) ||
    _.isUndefined(workspaceData?.businessDetails?.gstin) ||
    _.isNull(workspaceData?.businessDetails?.gstin) ||
    addressErrorMsg?.gstNumber.isShow
      ? false
      : true;

  const physicalAddress = workspaceData?.businessDetails?.physicalAddress;
  const initialAddress = workspaceData?.address;

  const setFirmDetailsValues = () => {
    setFirmDetails({
      gstin: workspaceData?.businessDetails?.gstin,
      firmEmail: workspaceData?.businessDetails?.companyEmail ?? '',
      firmName: workspaceData?.spaceName ?? '',
      spaceName: workspaceData?.businessDetails?.legalName ?? '',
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
      mobile: workspaceData?.businessDetails?.mobile?.substring(2) ?? '',
    });
    setDetails({
      timeZone: workspaceData?.timeZone ?? '',
      currency: workspaceData?.defaultCurrencyCode ?? undefined,
      language: workspaceData?.isoLanguageCode === 'hi' ? 'Hindi' : 'English',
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
      firmDetails.firmName !== workspaceData?.spaceName ||
      firmDetails.companyRefCode !==
        workspaceData?.businessDetails?.companyRefCode ||
      firmDetails.spaceName !== workspaceData?.businessDetails?.legalName ||
      firmDetails.physicalAddress.postcode !== physicalAddress?.postcode ||
      firmDetails.physicalAddress.formatted !== physicalAddress?.formatted ||
      firmDetails.physicalAddress.city !== physicalAddress?.city ||
      firmDetails.physicalAddress.state !== physicalAddress?.state ||
      details.timeZone !== workspaceData?.timeZone ||
      details.currency !== workspaceData?.defaultCurrencyCode ||
      firmDetaisLanguageConfig !== workspaceData?.isoLanguageCode ||
      _.isNull(physicalAddress)
    ) {
      // setIsworkspaceUpdated(true);
    } else {
      // setIsworkspaceUpdated(false);
    }
  }, [firmDetails, details]);

  useEffect(() => {
    if (userData.firstName !== userDetails.username) {
      // setIsUserUpdated(true);
    } else {
      // setIsUserUpdated(false);
    }
  }, [userDetails]);

  useEffect(() => {
    setFirmDetailsValues();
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
    if (_.isEmpty(firmDetails.firmEmail)) {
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
    } else if (_.isEmpty(firmDetails.physicalAddress.pinCode)) {
      return setErrorMessage('pincode', "Pincode can't be empty.");
    } else if (
      !isValidPostcode(firmDetails.physicalAddress.pinCode) ||
      firmDetails.physicalAddress.pinCode?.length < 6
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
        legalName: firmDetails.spaceName,
        companyRefCode: firmDetails.companyRefCode,
        defaultCurrencyCode: details.currency,
        timeZone: details.timeZone,
        // communicationHierarchy: hierarchy.communicationHierarchy,
        spaceName: firmDetails.firmName,
        companyEmail: firmDetails.firmEmail,
        // routeHierarchy: hierarchy.routeHierarchy,
        ...(firmDetails.gstin && { gstin: firmDetails.gstin }),
        isoLanguageCode: details.language === 'Hindi' ? 'hi' : 'en',
        mobile: firmDetails.mobile ? `091${firmDetails.mobile}` : '',
        // ...(firmDetails?.language
        //   ? { isoLanguageCode: firmDetails.language === 'Hindi' ? 'hi' : 'en' }
        //   : {}),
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
      isoLanguageCode: details.language === 'Hindi' ? 'hi' : 'en',
    });
  };
  const accountBalance = useMemo(() => {
    const data =
      getCreditAndBillilngAPIResponse.data as BillingAndPlanDetailsResponse;
    return data?.accountBalance?.balance || 0;
  }, [getCreditAndBillilngAPIResponse]);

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
      // setIsworkspaceUpdated(false);
      fetchWorkspace();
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
                  // setModal={setModal}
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
                companyName={workspaceData?.spaceName}
                tradeName={workspaceData?.businessDetails?.legalName}
                gstin={workspaceData?.businessDetails?.gstin}
                validTill={workspaceData?.gstValidityEndDate ?? '-'}
                address={
                  workspaceData?.businessDetails?.physicalAddress?.formatted
                }
                email={workspaceData?.businessDetails.companyEmail || '-'}
                referenceCode={workspaceData?.code || '-'}
                onEdit={openCompanyEdit}
                mobile={
                  workspaceData?.businessDetails?.mobile
                    ? `+${workspaceData?.businessDetails?.mobile?.slice(
                        1,
                        workspaceData?.businessDetails?.mobile?.length - 10
                      )} ${workspaceData?.businessDetails?.mobile?.slice(3)}`
                    : ''
                }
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
                name={userData?.firstName}
                phoneNumber={`+${userData?.mobile?.slice(
                  1,
                  userData?.mobile?.length - 10
                )} ${userData?.mobile?.slice(3)}`}
                email={userData?.email}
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
                language={workspaceData?.isoLanguageCode}
              />
            </div>

            {/* </ScrollView> */}
            {/* {renderButton()} */}
          </div>
          <div className="myPlanCredit_sec">
            <MyPlanCreditsData
              setSelectedTab={setSelectedTab}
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
              // setModal={setModal}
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
          selectedOrderAmount={selectedOrderAmount}
          setSelectedOrderAmount={setSelectedOrderAmount}
          totalAvaialbleCredits={accountBalance}
          perOrderPrice={
            getCreditAndBillilngAPIResponse?.data?.planAndSubscriptionDetails
              ?.perOrderPrice || '20'
          }
        />
        spaceName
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
      {selectedTab === 0 ? (
        <div className="my-account-section">
          <div className="cards-container">
            <div className="cardstyle_sec">
              <div className="companyDetails_sec">
                <div className="company-profile">
                  <Profile
                    userData={userData}
                    setDetails={setUserDetails}
                    details={userDetails}
                    setIsSaveActive={setIsSaveActive}
                  />
                </div>

                <CompanyDetails
                  companyName={workspaceData?.spaceName}
                  tradeName={workspaceData?.businessDetails?.legalName}
                  gstin={workspaceData?.businessDetails?.gstin}
                  validTill={workspaceData?.gstValidityEndDate ?? '-'}
                  address={
                    workspaceData?.businessDetails?.physicalAddress?.address1
                  }
                  email={workspaceData?.businessDetails.companyEmail || '-'}
                  referenceCode={workspaceData?.code || '-'}
                  onEdit={openCompanyEdit}
                  mobile={
                    workspaceData?.businessDetails?.mobile
                      ? `+${workspaceData?.businessDetails?.mobile?.slice(
                          1,
                          workspaceData?.businessDetails?.mobile?.length - 10
                        )} ${workspaceData?.businessDetails?.mobile?.slice(3)}`
                      : ''
                  }
                />
              </div>
              <div className="contactDetails_sec">
                <ContactDetails
                  name={user?.firstName || '-'}
                  phoneNumber={`+${user?.mobile?.slice(
                    1,
                    user?.mobile?.length - 10
                  )} ${user?.mobile?.slice(3)}`}
                  email={user?.email}
                  isVerified={true}
                  onEdit={openContactEdit}
                />
              </div>
              <div className="otherDetails_sec">
                <OtherDetails
                  onEdit={openOtherDetailsEdit}
                  timeZone={workspaceData?.timeZone}
                  currency={workspaceData?.defaultCurrencyCode}
                  language={workspaceData?.isoLanguageCode}
                />
              </div>
            </div>
            <div className="myPlanCredit_sec">
              <MyPlanCreditsData
                getCreditAndBillilngAPIResponse={
                  getCreditAndBillilngAPIResponse
                }
                setIsTopUpModalOpen={setIsTopUpModalOpen}
                setSelectedTab={setSelectedTab}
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
            totalAvaialbleCredits={accountBalance}
            selectedOrderAmount={selectedOrderAmount}
            setSelectedOrderAmount={setSelectedOrderAmount}
            perOrderPrice={
              getCreditAndBillilngAPIResponse?.data?.planAndSubscriptionDetails
                ?.perOrderPrice || '20'
            }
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
      ) : selectedTab === 1 ? (
        <ManagePlans />
      ) : selectedTab === 2 ? (
        <>
          <Credits setIsTopUpModalOpen={setIsTopUpModalOpen} />
          <TopUpModalDetails
            isOpen={isTopUpModalOpen}
            onClose={() => setIsTopUpModalOpen(false)}
            onConfirm={(amount) => {
              console.log('Top up with:', amount);
              setIsTopUpModalOpen(false);
              // handle actual top-up logic
            }}
            totalAvaialbleCredits={accountBalance}
            amount={topUpAmount}
            setAmount={setTopUpAmount}
            selectedOrderAmount={selectedOrderAmount}
            setSelectedOrderAmount={setSelectedOrderAmount}
            perOrderPrice={
              getCreditAndBillilngAPIResponse?.data?.planAndSubscriptionDetails
                ?.perOrderPrice || '20'
            }
          />
        </>
      ) : (
        <ManageAccount />
      )}
    </div>
  );
};
