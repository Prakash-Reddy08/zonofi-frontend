import React, { useState, useEffect, useContext } from 'react';
import { AlertMessage } from '../AlertMessage';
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
} from '@zonofi/seller-rtk-store';
import {
  ErrorVariants,
  isValidEmail,
  isValidName,
  isValidPostcode,
  isValidState,
} from '@zonofi/seller-utilities';
import { Text, ScrollView } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { LinearGradientCard, ThemeContext, colors } from '@zonofi/shared';
import { Button } from 'react-native-paper';
import _ from 'lodash';
import { FirmDetails } from './FirmDetails';
import { UserProfile } from './UserProfile';
import { TimeZoneAndHierarchyDetails } from './TimeZoneAndHierarchyDetails';

export const MyAccount: React.FC = () => {
  const workspaceData = useAppSelector(getWorkspace);
  const [isSaveActive, setIsSaveActive] = useState(false);
  const [fetchWorkspace] = useLazyGetWorkspaceQuery();
  const workspaceId = workspaceData.id;
  const userData = useAppSelector(getUserData);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [modal, setModal] = useState<boolean>(false);
  const [showState, setShowState] = useState(false);
  const [getHierarchyList] = useLazyGetHierarchyListQuery();
  const [isUserUpdated, setIsUserUpdated] = useState(false);
  const [isworkspaceUpdated, setIsworkspaceUpdated] = useState(false);
  const [addressErrorMsg, setAddressErrorMsg] = useState({
    address: { isShow: false, msg: '' },
    pincode: { isShow: false, msg: '' },
    city: { isShow: false, msg: '' },
    firmEmail: { isShow: false, msg: '' },
    state: { isShow: false, msg: '' },
    firmName: { isShow: false, msg: '' },
  });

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
    physicalAddress: {
      postcode: '',
      city: '',
      state: '',
      neighborhood: '',
      formatted: '',
      suburb: '',
    },
  });
  const [userDetails, setUserDetails] = useState({
    username: userData?.firstName,
    emailId: '',
    contentType: '',
  });

  const validateEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailPattern.test(email);
  };

  const physicalAddress = workspaceData?.businessDetails?.physicalAddress;
  const initialAddress = workspaceData?.address;

  const setFirmDetailsValues = () => {
    setFirmDetails({
      gstin: workspaceData?.businessDetails?.gstin,
      firmEmail: workspaceData?.businessDetails?.companyEmail ?? '',
      firmName: workspaceData?.businessDetails?.companyName ?? '',
      spaceName: workspaceData?.spaceName ?? '',
      physicalAddress: {
        postcode: physicalAddress?.postcode ?? initialAddress?.postcode,
        city: physicalAddress?.city ?? initialAddress?.city ?? '',
        state: physicalAddress?.state ?? initialAddress?.state ?? '',
        neighborhood:
          physicalAddress?.neighborhood ?? initialAddress?.neighborhood ?? '',
        formatted: physicalAddress?.formatted ?? '',
        suburb: physicalAddress?.suburb ?? initialAddress?.suburb ?? '',
      },
    });
    setDetails({
      timeZone: workspaceData?.timeZone ?? '',
      currency: workspaceData?.defaultCurrencyCode ?? '',
    });
  };

  useEffect(() => {
    if (
      firmDetails.gstin !== workspaceData?.businessDetails?.gstin ||
      firmDetails.firmEmail !== workspaceData?.businessDetails?.companyEmail ||
      firmDetails.firmName !== workspaceData?.businessDetails?.companyName ||
      firmDetails.spaceName !== workspaceData?.spaceName ||
      firmDetails.physicalAddress.postcode !== physicalAddress?.postcode ||
      firmDetails.physicalAddress.formatted !== physicalAddress?.formatted ||
      firmDetails.physicalAddress.city !== physicalAddress?.city ||
      firmDetails.physicalAddress.state !== physicalAddress?.state ||
      details.timeZone !== workspaceData?.timeZone ||
      details.currency !== workspaceData?.defaultCurrencyCode ||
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

  const saveFirmDetails = async () => {
    if (_.isEmpty(firmDetails.firmName)) {
      setAddressErrorMsg({
        ...addressErrorMsg,
        firmName: { msg: "Firm Name can't be empty.", isShow: true },
      });
    } else if (!isValidName(firmDetails.firmName)) {
      setAddressErrorMsg({
        ...addressErrorMsg,
        firmName: { msg: 'Please enter a valid name.', isShow: true },
      });
    } else if (_.isEmpty(firmDetails.firmEmail)) {
      setAddressErrorMsg({
        ...addressErrorMsg,
        firmEmail: { msg: "Firm Email can't be empty.", isShow: true },
      });
    } else if (!validateEmail(firmDetails.firmEmail)) {
      setAddressErrorMsg({
        ...addressErrorMsg,
        firmEmail: { msg: 'Please enter a valid email.', isShow: true },
      });
    } else if (_.isEmpty(firmDetails?.physicalAddress?.formatted)) {
      setAddressErrorMsg({
        ...addressErrorMsg,
        address: { msg: "Address can't be empty.", isShow: true },
      });
    } else if (firmDetails?.physicalAddress?.formatted?.length < 3) {
      setAddressErrorMsg({
        ...addressErrorMsg,
        address: { msg: 'Address must be 4 characters.', isShow: true },
      });
    } else if (_.isEmpty(firmDetails.physicalAddress.postcode)) {
      setAddressErrorMsg({
        ...addressErrorMsg,
        pincode: { msg: "Pincode can't be empty.", isShow: true },
      });
    } else if (
      !isValidPostcode(firmDetails.physicalAddress.postcode) ||
      firmDetails.physicalAddress.postcode?.length < 6
    ) {
      setAddressErrorMsg({
        ...addressErrorMsg,
        pincode: { msg: 'Please enter a valid pincode', isShow: true },
      });
    } else if (_.isEmpty(firmDetails.physicalAddress.city)) {
      setAddressErrorMsg({
        ...addressErrorMsg,
        city: { msg: "City can't be empty.", isShow: true },
      });
    } else if (!isValidName(firmDetails.physicalAddress.city)) {
      setAddressErrorMsg({
        ...addressErrorMsg,
        city: { msg: 'Please enter a valid city name', isShow: true },
      });
    } else if (_.isEmpty(firmDetails.physicalAddress.state)) {
      setAddressErrorMsg({
        ...addressErrorMsg,
        state: { msg: "State can't be empty.", isShow: true },
      });
    } else {
      updateWorkspaceDetails({
        physicalAddress: firmDetails.physicalAddress,
        workspaceId,
        companyName: firmDetails.firmName,
        defaultCurrencyCode: details.currency,
        timeZone: details.timeZone,
        communicationHierarchy: hierarchy.communicationHierarchy,
        spaceName: firmDetails.spaceName,
        companyEmail: firmDetails.firmEmail,
        routeHierarchy: hierarchy.routeHierarchy,
        gstin: firmDetails.gstin,
      });
    }
  };

  const saveUserProfile = async () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (userDetails.username.length < 2) {
      AlertMessage('INVALID NAME', 'Please enter a valid name');
    } else if (!emailPattern.test(userDetails.emailId)) {
      AlertMessage('INVALID EMAIL', 'Please enter a valid email');
    } else {
      const userObj = {
        email: userDetails.emailId,
        firstName: userDetails.username,
        contentType: userDetails.contentType,
      };
      updateUserToServer(userObj);
    }
  };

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
      ? ['#4481B4', '#22415A']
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

  return (
    <LinearGradientCard cardStyle={[styles.cardStyle]}>
      <ScrollView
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
      >
        <UserProfile
          setIsSaveActive={setIsSaveActive}
          userDetails={userDetails}
          setUserDetails={setUserDetails}
          setModal={setModal}
        />
        <FirmDetails
          workspaceData={workspaceData}
          firmDetails={firmDetails}
          setFirmDetails={setFirmDetails}
          setEffects={setEffects}
          setIsSaveActive={setIsSaveActive}
          setShowState={setShowState}
          showState={showState}
          addressErrorMsg={addressErrorMsg}
          setAddressErrorMsg={setAddressErrorMsg}
        />
        <TimeZoneAndHierarchyDetails
          workspaceData={workspaceData}
          setEffects={setEffects}
          setDetails={setDetails}
          details={details}
          setHierarchy_={setHierarchy}
          setShowState={setShowState}
          setIsSaveActive={setIsSaveActive}
        />
      </ScrollView>
      {renderButton()}
    </LinearGradientCard>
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
    marginLeft: 10,
    marginRight: 'auto',
    marginTop: 10,
    paddingHorizontal: 20,
    width: '98.6%',
    height: '99%',
    borderRadius: 4,
    position: 'relative',
    zIndex: 0,
  },
});
