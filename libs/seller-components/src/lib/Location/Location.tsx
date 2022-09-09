import React, { useEffect, useState, useCallback } from 'react';
import { View, PermissionsAndroid, Platform, Modal } from 'react-native';
//todo
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import { useLinkTo, useIsFocused } from '@react-navigation/native';
import { connect } from 'react-redux';
import { useTheme } from 'react-native-paper';
//todo
import LocationServicesDialogBox from 'react-native-android-location-services-dialog-box';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import _identity from 'lodash/identity';
import _pickBy from 'lodash/pickBy';
// import { BlurView } from 'expo-blur';

import LocationHeader from './LocationHeader';
import LocationFooter from './LocationFooter';
import LocationMapView from './LocationMapView';
import LocationSearchModal from './LocationSearchModal';
import { isWeb, envConfig } from '@zonofi/seller-helpers';
import {
  workspacesOperations,
  sessionOperations,
  userOperations,
} from '@zonofi/seller-store';
import { SuccessWorkspace } from '../SuccessWorkspace';

const GOOGLE_API_KEY = envConfig.getConfigValue('GOOGLE_API_KEY');
const isWebPlatform = isWeb();

// type LocationScreenNavigationProp = StackNavigationProp<
//   RegistrationStackParamList,
//   'Location'
// >;

// type LocationScreenRouteProp = RouteProp<
//   RegistrationStackParamList,
//   'Location'
// >;

// type Props = {
//   route: LocationScreenRouteProp;
//   navigation: LocationScreenNavigationProp;
// };

// type keyType = {
//   long_name: string;
//   short_name: string;
//   types: string[];
// };

// export interface RegionInterface {
//   latitude: number;
//   longitude: number;
// }

const Location = (props) => {
  const { route, isWorkspaceCreationFlowInApp } = props;
  const {
    params: {
      gst,
      name = '',
      neighborhood = '',
      suburb = '',
      apartment = '',
      postcode = '',
      city = '',
      state_district = '',
      state = '',
      country = 'India',
      email = '',
    },
  } = route;

  const firmName = name;
  const firmEmail = email;
  const shortName = name.substring(0, name.indexOf(' '));
  const formatAddress = (s) => (!s ? '' : `${s}, `);
  const firmAddress = `${formatAddress(apartment)}${formatAddress(
    neighborhood
  )}${formatAddress(suburb)}${formatAddress(city)}${formatAddress(
    state
  )}${country}`;

  const isFocused = useIsFocused();
  // let location =
  //   user?.attributes?.location.length > 0
  //     ? JSON.parse(user?.attributes?.location)
  //     : [];
  // let lat = location[0] ?? 0;
  // let lng = location[1] ?? 0;

  const theme = useTheme();
  const { colors } = theme;

  const linkTo = useLinkTo();

  const [userLatitude, setUserLatitude] = useState(0);
  const [userLongitude, setUserLongitude] = useState(0);
  const [userLocationName, setUserLocationName] = useState('');
  const [showMap, setShowMap] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [searchData, setSearchData] = useState([]);
  const [isButtonLoading, setIsButtonLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [workspace, setWorkspace] = useState({});

  useEffect(() => {
    if (userLatitude > 0) {
      setShowMap(true);
      // getUserLocationName(userLatitude, userLongitude);
    } else {
      requestFineLocation();
    }
    // getUserLocation();
  }, [isFocused]);

  const renderModal = () => {
    return (
      <Modal
        visible={showSuccessModal}
        onDismiss={() => setShowSuccessModal(false)}
        animationType="fade"
        transparent={true}
      >
        {/* <BlurView intensity={60} style={styles.ModalBackground}> */}
        <View style={styles.Modal}>
          <SuccessWorkspace
            //@ts-ignore
            workspaceId={workspace.id}
          />
        </View>
        {/* </BlurView> */}
      </Modal>
    );
  };

  const requestFineLocation = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          getUserLocation();
        }
      } else {
        getUserLocation();
      }
    } catch (err) {
      console.log('errrrrrrr', err);
      //
    }
  };

  const getUserLocation = async () => {
    if (!userLatitude || !userLongitude) {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${firmAddress}&key=${GOOGLE_API_KEY}&location_type=ROOFTOP`
      );
      const { lat, lng } =
        response?.data?.results?.[0]?.geometry?.location || {};
      setUserLatitude(lat);
      setUserLongitude(lng);
      setShowMap(true);
    }
  };

  const getUserCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        // getUserLocationName(
        //   position.coords.latitude,
        //   position.coords.longitude,
        // );
        setUserLatitude(position.coords.latitude);
        setUserLongitude(position.coords.longitude);
        setShowMap(true);
      },
      (error) => {
        if (Platform.OS === 'android') {
          LocationServicesDialogBox.checkLocationServicesIsEnabled({
            message:
              "<h2 style='color: #0af13e'>Use Location ?</h2>This app wants to change your device settings:<br/><br/>Use GPS, Wi-Fi, and cell network for location<br/><br/><a href='#'>Learn more</a>",
            ok: 'YES',
            cancel: 'NO',
            enableHighAccuracy: true, // true => GPS AND NETWORK PROVIDER, false => GPS OR NETWORK PROVIDER
            showDialog: true, // false => Opens the Location access page directly
            openLocationServices: true, // false => Directly catch method is called if location services are turned off
            preventOutSideTouch: false, // true => To prevent the location services window from closing when it is clicked outside
            preventBackClick: false, // true => To prevent the location services popup from closing when it is clicked back button
            providerListener: false, // true ==> Trigger locationProviderStatusChange listener when the location state changes
          })
            .then((success) => {
              getUserLocation();
              console.log(success); // success => {alreadyEnabled: false, enabled: true, status: "enabled"}
            })
            .catch((error) => {
              console.log(error.message); // error.message => "disabled"
            });
        }
      },
      { timeout: 20000, maximumAge: 10000 }
    );
  };

  // const getUserLocationName = async (lat, lng) => {
  //   const myLocation = await axios.get(
  //     `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_API_KEY}`,
  //   );
  //   let locationName = myLocation.data.results[0].formatted_address;
  //   let address = myLocation.data.results[0].address_components;
  //   setUserLocationName(locationName);
  //   setUserAddress(address);
  //   // this.map.current.fitToCoordinates(latitude, longitude, {
  //   //   edgePadding: { top: 40, bottom: 40, left: 40, right: 40 }
  //   // });
  // };

  const onRegionChange = useCallback((region) => {
    setUserLatitude(region.latitude);
    setUserLongitude(region.longitude);
    // getUserLocationName(region.latitude, region.longitude);
  }, []);

  const handleSearchInput = async (text) => {
    setSearchInput(text);
    const result = await axios.get(
      `https://maps.googleapis.com/maps/api/place/autocomplete/json?key=${GOOGLE_API_KEY}&input=${text}`
    );
    setSearchData(result.data.predictions);
  };

  const getLatLong = async (id) => {
    setShowModal(false);
    setSearchData([]);
    setSearchInput('');
    const result = await axios.get(
      `https://maps.googleapis.com/maps/api/place/details/json?placeid=${id}&key=${GOOGLE_API_KEY}`
    );
    let lat = result.data.result.geometry.location.lat;
    let lng = result.data.result.geometry.location.lng;
    setUserLatitude(lat);
    setUserLongitude(lng);
    // getUserLocationName(lat, lng);
  };

  const onConfirm = () => {
    setIsButtonLoading(true);
    // let address = {
    //   neighborhood: '',
    //   suburb: '',
    //   city: '',
    //   state_district: '',
    //   state: '',
    //   country: '',
    //   postcode: '',
    //   formatted: '',
    // };
    // userAddress.map((key) => {
    //   if (key.types.includes('neighborhood')) {
    //     address.neighborhood = key.short_name;
    //   } else if (key.types.includes('sublocality_level_2')) {
    //     console.log('32473274', key.short_name);
    //     address.suburb = key.short_name;
    //   } else if (key.types.includes('locality')) {
    //     address.city = key.long_name;
    //   } else if (key.types.includes('administrative_area_level_2')) {
    //     address.state_district = key.short_name;
    //   } else if (key.types.includes('administrative_area_level_1')) {
    //     address.state = key.long_name;
    //   } else if (key.types.includes('country')) {
    //     address.country = key.long_name;
    //   } else if (key.types.includes('postal_code')) {
    //     address.postcode = key.long_name;
    //   }
    //   address.formatted = userLocationName;
    // });
    const address = {
      neighborhood,
      suburb,
      apartment,
      postcode,
      city,
      state_district,
      state,
      country,
    };

    const workspaceObj = {
      address: _pickBy(address, _identity),
      companyName: firmName,
      location: [userLatitude, userLongitude],
      gstin: gst,
      spaceName: shortName,
      companyEmail: firmEmail,
    };
    if (!isWorkspaceCreationFlowInApp) {
      props.writeSessionData({
        param: 'isSuccess',
        value: true,
      });
    }
    props.createWorkspace({
      workspaceObj: workspaceObj,
      successCallBack: onSuccess,
    });
  };

  const onSuccess = (workspace) => {
    setIsButtonLoading(false);
    if (isWebPlatform) {
      setWorkspace(workspace);
      setShowSuccessModal(true);
    } else {
      linkTo(`/workspace/create/workspace-success?workspaceId=${workspace.id}`);
    }

    // props.navigation.navigate('SelectCommunity', {user: user});
  };

  return (
    <View
      style={{
        flex: 1,
        //@ts-ignore
        backgroundColor: colors.bgColor1,
      }}
    >
      <LocationHeader
        goBack={() => {
          props.navigation.goBack();
        }}
      />
      {showMap && (
        <View style={{ flex: 1, backgroundColor: '#24252f' }}>
          <LocationMapView
            //@ts-ignore
            userLatitude={userLatitude}
            userLongitude={userLongitude}
            onRegionChange={onRegionChange}
            onHandleCurrentLocation={getUserCurrentLocation}
          />
          <LocationFooter
            userLocationName={userLocationName}
            onChangeLocation={() => {
              setShowModal(true);
            }}
            firmName={firmName}
            firmAddress={firmAddress}
            onConfirm={onConfirm}
            isButtonLoading={isButtonLoading}
          />
        </View>
      )}
      {showModal && (
        <LocationSearchModal
          isModalVisible={showModal}
          closeModal={() => {
            setShowModal(false);
          }}
          handleSearchInput={handleSearchInput}
          searchText={searchInput}
          onHandleCurrentLocation={() => {
            setShowModal(false);
            setSearchData([]);
            getUserLocation();
          }}
          onClearText={() => {
            setSearchInput('');
            setSearchData([]);
          }}
          searchData={searchData}
          onSelection={getLatLong}
        />
      )}
      {isWebPlatform && showSuccessModal && renderModal()}
    </View>
  );
};

const styles = EStyleSheet.create({
  ModalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.97)',
    paddingBottom: 20,
  },
  Modal: {
    borderRadius: 22,
    width: '547rem',
    margin: 'auto',
    shadowColor: '#000',
    borderWidth: 1,
  },
});

const mapStateToProps = ({ sessionData }) => {
  const isWorkspaceCreationFlowInApp =
    sessionData?.session?.isWorkspaceCreationFlowInApp ?? false;
  return {
    userData: userOperations.getUser(),
    isWorkspaceCreationFlowInApp,
  };
};

const mapDispatchToProps = {
  createWorkspace: workspacesOperations.createWorkspace,
  writeSessionData: sessionOperations.writeSessionData,
};

export default connect(mapStateToProps, mapDispatchToProps)(Location);
