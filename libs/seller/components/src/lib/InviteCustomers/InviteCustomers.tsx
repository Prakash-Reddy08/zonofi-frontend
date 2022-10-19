import React, { useState, useEffect } from 'react';
import { Text, View, ScrollView, ActivityIndicator } from 'react-native';
import { connect } from 'react-redux';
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
  isWeb,
  isValidPhone,
  isValidName,
  AnalyticsService,
} from '@zonofi/seller-helpers';
import {
  invitesOperations,
  userOperations,
  useAppSelector,
  getCustomerState,
} from '@zonofi/seller-store';
import { ProfileImage } from '@zonofi/seller-components';

const Container = (props) => {
  const totalSteps = 3;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const customerData = useAppSelector(getCustomerState);
  const customerDetails = {
    ...customerData?.data[props.route?.params?.id ?? ''],
    ...props.customerDetails,
  };
  const { userData, updateUserToServer } = props;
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
    customerDetails?.phone?.slice(3) ?? ''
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
  const [isLoading, setIsLoading] = useState(false);
  const pageNo = props?.route?.params?.pageNo ?? 1;
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState(customerDetails?.postalCode ?? '');
  const [statesData, setStatesData] = useState([]);
  const [countriesData, setCountriesData] = useState([]);
  const [contentType, setContentType] = useState('');
  const [isSaveActive, setIsSaveActive] = useState(false);

  let validName = isValidName(firmName);
  let validMobileNo = isValidPhone(customerMobile);

  useEffect(() => {
    getStatesList();
    getCountriesList();
  }, []);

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
      props.navigation.goBack();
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

  const getStatesList = async () => {
    const response: any = await props.getStates();
    setStatesData(response);
  };

  const getCountriesList = async () => {
    const response: any = await props.getCountries();
    setCountriesData(response);
  };

  const onAddCustomer = async () => {
    setIsLoading(true);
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
      const response = await props.addCustomer({
        phone: `091${customerMobile}`,
        // invitedUserId: "string",
        senderWorkspaceId: props.workspaceId,
        inviteDetails: inviteDetailsObj,
        inviteStatus: 'sent',
      });
      setIsLoading(false);
      if (response?.payload?.data?.success) {
        // TODO: Replace this with linkTo
        props.navigation.navigate('customers', {
          customerAdded: true,
          pageNo: pageNo,
        });
        AlertMessage(
          '',
          `${response?.payload?.data?.companyName} customer is added to the customer master`,
          true
        );
      } else {
        console.log(response);
      }
    } else {
      if (!validName) {
        AlertMessage(
          '',
          `Company or trade name should have minimum three letter`,
          false
        );
        setIsLoading(false);
      } else {
        AlertMessage('', `invalid Mobile No`, false);
        setIsLoading(false);
      }
    }
  };

  const editCustomer = async () => {
    setIsLoading(true);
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
      await props.editCustomer({
        inviteId: props.customerDetails?.id,
        phone: `091${customerMobile}`,
        inviteDetails: inviteDetailsObj,
      });
      props.navigation.goBack();
      setIsLoading(false);
    } else {
      if (!validName) {
        AlertMessage(
          '',
          `Company or trade name should have minimum three letter`,
          false
        );
        setIsLoading(false);
      } else {
        AlertMessage('', `invalid Mobile No`, false);
        setIsLoading(false);
      }
    }
  };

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
      <ScrollView
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="always"
        contentContainerStyle={[styles.container, props.containerStyle]}
      >
        <ProfileImage
          userData={userData}
          setContentType={setContentType}
          setIsSaveActive={setIsSaveActive}
          updateUserToServer={updateUserToServer}
        />

        <AddCustomer {...addCustomersProps} />
        <ContactPerson
          {...contactPersonProps}
          isEditable={props.route?.params?.id}
        />
        <FirmDetails {...firmDetailsProps} onSelectCluster={onSelectCluster} />
        <AddressDetails {...addressDetailsProps} />
        {true ? (
          <LinearGradient
            colors={['#50c9ff', '#007ab2']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={styles.linearGradient}
          >
            <Button
              uppercase={false}
              style={[styles.loginButton]}
              // disabled={isButtonEnable}
              onPress={() => {
                if (props.route?.params?.id) {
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
                {props.route?.params?.id ? 'Save Customer' : 'Add Customer'}
              </Text>
            </Button>
            <View style={{ position: 'absolute', right: 60, top: 5 }}>
              {isLoading && <ActivityIndicator size="large" color="#fff" />}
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
      {props.isLoading && <LoadingOverlay />}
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
});

interface ActionProps {
  addCustomer: Function;
}

interface StateProps {
  isLoading: Boolean;
  workspaceId: string;
}

const mapStateToProps = (state, props) => {
  let id = props.route?.params?.id ?? '';
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  let customerDetails = invitesOperations.getSentPrincipalInviteById(id);
  return {
    isLoading: invitesOperations.isSentPrincipalInvitesLoading(),
    workspaceId,
    userData: user,
    customerDetails,
  } as StateProps;
};

const mapDispatchToProps = {
  addCustomer: invitesOperations.sendPrincipalInvite,
  editCustomer: invitesOperations.editCustomer,
  getStates: invitesOperations.getStates,
  getCountries: invitesOperations.getCountries,
  updateUserToServer: userOperations.updateUserToServer,
} as ActionProps;

export default connect(mapStateToProps, mapDispatchToProps)(Container);
