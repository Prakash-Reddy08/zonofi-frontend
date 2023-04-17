import React, { useEffect, useState } from 'react';
import DetailsForm from './form';
import {
  getUserData,
  useAppSelector,
  useCreateUserMutation,
  useLazyGetGSTDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';

interface Props {
  route: any;
}

const Details = (props: Props) => {
  const { route } = props;
  const {
    params: { gst },
  } = route;
  const navigation = useNavigation();
  const userData = useAppSelector(getUserData);
  const [onUpdateUserToServer, userResponse] = useCreateUserMutation();
  const [getDetailsFromGST, response] = useLazyGetGSTDetailsQuery();
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [suburb, setSubUrb] = useState('');
  const [apartment, setApartment] = useState('');
  const [postcode, setPostCode] = useState('');
  const [city, setCity] = useState('');
  const [state_district, setStateDistrict] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('');

  useEffect(() => {
    async function getDetails() {
      setIsLoading(true);
      await getDetailsFromGST(gst);
      const data = response?.data || {};
      if (data) {
        setName(data.lgnm || '');
        setEmail('');
        setNeighborhood(data.address?.neighborhood || '');
        setSubUrb(data.address?.suburb || '');
        setApartment(data.address?.apartment || '');
        setPostCode(data.address?.postcode || '');
        setCity(data.address?.city || '');
        setStateDistrict(data.address?.state_district || '');
        setState(data.address?.state || '');
        setCountry(data.address?.country || 'India');
      }
      setIsLoading(false);
    }
    getDetails();
  }, [gst]);

  // useEffect(() => {
  //   // setName(invitedUserName);
  //   // setEmail(invitedUserEmail);
  // }, [teamInvite]);

  const handleNameChange = (userInput: string) => {
    setName(userInput);
  };

  const updateUserDetails = () => {
    setIsLoading(true);
    let userObj: any = {
      firstName: name,
      id: userData.id,
    };
    onUpdateUserToServer(userObj);
  };

  useEffect(() => {
    if (userResponse?.isSuccess && userResponse?.data) {
      onSuccess();
    }
  }, [userResponse]);

  const onSuccess = () => {
    setIsLoading(false);
    // if (workspaceId) {
    //   linkTo('/teamInvite');
    // } else {
    //   linkTo('/createfirm');
    // }
  };
  console.log('user', name);

  return (
    <DetailsForm
      setEmail={setEmail}
      email={email}
      gst={gst}
      name={name}
      neighborhood={neighborhood}
      suburb={suburb}
      apartment={apartment}
      postcode={postcode}
      city={city}
      state_district={state_district}
      state={state}
      country={country}
      setName={setName}
      setNeighborhood={setNeighborhood}
      setSubUrb={setSubUrb}
      setApartment={setApartment}
      setPostCode={setPostCode}
      setCity={setCity}
      setStateDistrict={setStateDistrict}
      setState={setState}
      setCountry={setCountry}
      isLoading={isLoading}
      updateUserDetails={updateUserDetails}
      navigation={navigation}
      buttonText="Save & Continue"
    />
  );
};

export default Details;
