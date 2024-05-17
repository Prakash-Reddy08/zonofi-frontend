import React, { useState, useEffect, useContext } from 'react';
import { Text, View, ScrollView, ActivityIndicator } from 'react-native';
import { Snackbar, Button, useTheme } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import LoadingOverlay from '../LoadingOverlay';
import Header from './Header';
import AddCustomer from './AddCustomer';
import AddressDetails from './AddressDetails';
import ContactPerson from './ContactPerson';
import FirmDetails from './FirmDetails';
import { AlertMessage } from '../AlertMessage';
import {
  isValidPhone,
  isValidName,
  AnalyticsService,
} from '@zonofi/seller-utilities';
import {
  getCustomerList,
  getSentPrincipalInvites,
  getWorkspace,
  useAppSelector,
  useGetAllCountriesQuery,
  useGetAllStatesQuery,
  useSendPrincipalInviteMutation,
  useUpdateMobileNumberMutation,
} from '@zonofi/seller-rtk-store';
import { useLinkTo, useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradientCard, ThemeContext } from '@zonofi/shared';
import { isWeb } from '@zonofi/common';

const Container = (props) => {
  const totalSteps = 3;
  const navigation = useNavigation();
  const linkTo = useLinkTo();
  const route = useRoute() as any;
  const theme2 = useTheme() as any;
  const { colors, fonts, fontSize } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const inviteId = route?.params?.id ?? '';
  const customerData = useAppSelector(getCustomerList);
  const inviteList = useAppSelector(getSentPrincipalInvites) ?? [];
  const inviteDetails = inviteList.find((x) => x.id === inviteId);
  const [addCustomer, addCustomerResponse] = useSendPrincipalInviteMutation();
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = workspace?.id;
  const [editCustomerDetails, editCustomerResponse] =
    useUpdateMobileNumberMutation();
  const customerDetails = inviteId
    ? {
        ...customerData[inviteId],
        ...inviteDetails,
      }
    : undefined;
  // On web, if steps are to be persisted, we can store state in redux
  // For now, keeping the logic bare minimum
  const [currentStep, setCurrentStep] = useState(1);
  const [headerTitle, setHeaderTitle] = useState('Add Customer');
  const [error, setError] = useState(false);

  // Step 1
  const [firmName, setFirmName] = useState(customerDetails?.companyName ?? '');
  // Step 2
  const [customerName, setCustomerName] = useState(customerDetails?.name ?? '');
  const [customerMobile, setCustomerMobile] = useState(
    customerDetails?.phone ?? ''
  );
  const [customerEmail, setCustomerEmail] = useState(
    customerDetails?.email ?? ''
  );
  // Step 3
  const [gstNumber, setGstNumber] = useState(customerDetails?.gstin ?? '');
  const [distributorCode, setDistributorCode] = useState(
    customerDetails?.distributorCode ?? ''
  );

  const [territory, setTerritory] = useState('');
  const [zone, setZone] = useState('');
  const [region, setRegion] = useState('');
  const pageNo = route?.params?.pageNo ?? 1;
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState(customerDetails?.postalCode ?? '');
  const states = useGetAllStatesQuery();
  const countries = useGetAllCountriesQuery();
  const [statesData, setStatesData] = useState([]);
  const [countriesData, setCountriesData] = useState([]);
  let validName = isValidName(firmName);
  let validMobileNo = isValidPhone(customerMobile);

  useEffect(() => {
    if (states.isSuccess && states.data) {
      setStatesData(states.data);
    }
    if (countries.isSuccess && countries.data) {
      setCountriesData(countries.data);
    }
  }, [states, countries]);

  useEffect(() => {
    setCity(customerDetails?.cityName);
    setState(getStateById(customerDetails?.stateId));
    setCountry(getCountryById(customerDetails?.countryId));
    if (customerDetails?.physicalAddress) {
      setAddressLine1(JSON.parse(customerDetails?.physicalAddress)?.address1);
      setAddressLine2(JSON.parse(customerDetails?.physicalAddress)?.address2);
    }
  }, [statesData, countriesData]);

  const goBack = () => {
    if (isWeb()) {
      window.history.back();
    } else {
      navigation.goBack();
    }
  };

  const getStateById = (id) => {
    const state = statesData.filter((item) => id === item.id);
    return state[0]?.name;
  };

  const getCountryById = (id) => {
    const country = countriesData.filter((item) => id === item.id);
    return country[0]?.name;
  };

  const getStateIdByName = (name) => {
    const state = statesData.filter((item) => name === item.name);
    return state[0]?.id;
  };

  const getCountryIdByName = (name) => {
    const country = countriesData.filter((item) => name === item.name);
    return country[0]?.id;
  };

  const onAddCustomer = async () => {
    let inviteDetailsObj;
    if (customerEmail !== '') {
      inviteDetailsObj = {
        email: customerEmail,
        name: customerName,
        gstin: gstNumber,
        businessPAN: 'string',
        distributorCode: distributorCode,
        companyName: firmName,
        physicalAddress: {
          address1: addressLine1,
          address2: addressLine2,
        },
        postalCode: pincode,
        stateId: getStateIdByName(state),
        countryId: getCountryIdByName(country),
        cityName: city,
      };
    } else {
      inviteDetailsObj = {
        name: customerName,
        gstin: gstNumber,
        businessPAN: 'string',
        distributorCode: distributorCode,
        companyName: firmName,
        physicalAddress: {
          address1: addressLine1,
          address2: addressLine2,
        },
        postalCode: pincode,
        stateId: getStateIdByName(state),
        countryId: getCountryIdByName(country),
        cityName: city,
      };
    }

    if (validName && validMobileNo) {
      await addCustomer({
        phone: `091${customerMobile}`,
        // invitedUserId: "string",
        senderWorkspaceId: workspaceId,
        customerDetails: inviteDetailsObj,
        inviteStatus: 'sent',
      });
    } else {
      if (!validName) {
        AlertMessage(
          '',
          `Company or trade name should have minimum three letter`,
          false
        );
      } else {
        AlertMessage('', `invalid Mobile No`, false);
      }
    }
  };

  useEffect(() => {
    if (addCustomerResponse.isSuccess && addCustomerResponse.data) {
      workspace.isInZonoMoney && linkTo('/admin/payments/customers/list');
      AlertMessage(
        '',
        `${addCustomerResponse.data?.companyName} customer is added to the customer master`,
        true
      );
    } else {
      console.log(addCustomerResponse.error);
    }
  }, [addCustomerResponse]);

  const editCustomer = async () => {
    let inviteDetailsObj;
    if (customerEmail !== '') {
      inviteDetailsObj = {
        email: customerEmail,
        name: customerName,
        gstin: gstNumber,
        // businessPAN: 'string',
        distributorCode: distributorCode,
        companyName: firmName,
        physicalAddress: {
          address1: addressLine1,
          address2: addressLine2,
        },
        postalCode: pincode,
        stateId: getStateIdByName(state),
        countryId: getCountryIdByName(country),
        cityName: city,
      };
    } else {
      inviteDetailsObj = {
        name: customerName,
        gstin: gstNumber,
        // businessPAN: 'string',
        distributorCode: distributorCode,
        companyName: firmName,
        physicalAddress: {
          address1: addressLine1,
          address2: addressLine2,
        },
        postalCode: pincode,
        stateId: getStateIdByName(state),
        countryId: getCountryIdByName(country),
        cityName: city,
      };
    }

    if (validName && validMobileNo) {
      await editCustomerDetails({
        senderWorkspaceId: workspaceId,
        inviteId: customerDetails?.id,
        phone: `091${customerMobile}`,
        ...inviteDetailsObj,
      });
    } else {
      if (!validName) {
        AlertMessage(
          '',
          `Company or trade name should have minimum three letter`,
          false
        );
      } else {
        AlertMessage('', `invalid Mobile No`, false);
      }
    }
  };

  useEffect(() => {
    if (editCustomerResponse.isSuccess) {
      workspace.isInZonoMoney && linkTo('/admin/payments/customers/list');
    }
  }, [editCustomerResponse]);

  const onSelectCluster = (item) => {
    setZone(item);
  };

  const addCustomersProps = {
    firmName,
    setFirmName,
  };

  const contactPersonProps = {
    customerName,
    setCustomerName,
    customerMobile,
    setCustomerMobile,
    customerEmail,
    setCustomerEmail,
    setHeaderTitle,
  };

  const firmDetailsProps = {
    gstNumber,
    setGstNumber,
    distributorCode,
    setDistributorCode,
    territory,
    setTerritory,
    zone,
    setZone,
    region,
    setRegion,
    setHeaderTitle,
  };

  const addressDetailsProps = {
    addressLine1,
    setAddressLine1,
    addressLine2,
    setAddressLine2,
    state,
    setState,
    country,
    setCountry,
    pincode,
    setPincode,
    statesData,
    countriesData,
    city,
    setCity,
  };

  const renderError = () => (
    <Snackbar visible={error} onDismiss={() => setError(false)}>
      Something went wrong, please try again.
    </Snackbar>
  );

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <Header goBack={goBack} />
      <LinearGradientCard cardStyle={styles.modalContent}>
        <ScrollView
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          contentContainerStyle={[styles.container, props.containerStyle]}
        >
          <AddCustomer {...addCustomersProps} />
          <ContactPerson {...contactPersonProps} isEditable={!inviteId} />
          <FirmDetails
            {...firmDetailsProps}
            onSelectCluster={onSelectCluster}
          />
          <AddressDetails {...addressDetailsProps} />
          {true ? (
            <LinearGradient
              colors={['#4481B4', '#22415A']}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 0.0, x: 1.0 }}
              style={styles.linearGradient}
            >
              <Button
                uppercase={false}
                style={[styles.loginButton]}
                // disabled={isButtonEnable}
                onPress={() => {
                  if (inviteId) {
                    editCustomer();
                  } else {
                    onAddCustomer();
                  }
                  AnalyticsService.logEvent({
                    category: 'Principal Invite',
                    action: 'create_firm_submitted',
                  });
                }}
              >
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}
                >
                  {inviteId ? 'Save Customer' : 'Add Customer'}
                </Text>
              </Button>
              <View style={{ position: 'absolute', right: 60, top: 5 }}>
                {(addCustomerResponse?.isLoading ||
                  editCustomerResponse?.isLoading) && (
                  <ActivityIndicator size="large" color="#fff" />
                )}
              </View>
            </LinearGradient>
          ) : (
            <View style={styles.linearGradient}>
              <Button
                uppercase={false}
                disabled
                style={[styles.loginButton, { backgroundColor: 'grey' }]}
              >
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}
                >
                  Add Customer
                </Text>
              </Button>
            </View>
          )}
        </ScrollView>
        {error && renderError()}
        {(addCustomerResponse?.isLoading ||
          editCustomerResponse?.isLoading) && <LoadingOverlay />}
      </LinearGradientCard>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: '25rem',
    paddingTop: '20rem',
  },
  loginButton: {
    // marginTop: 84,
    width: isWeb() ? '511rem' : '360rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginVertical: '30rem',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '99%',
    height: '89%',
    borderRadius: 4,
    marginHorizontal: 10,
    position: 'relative',
    zIndex: 0,
    marginTop: 25,
  },
});

export default Container;
