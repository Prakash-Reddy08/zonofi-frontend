import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { connect } from 'react-redux';
import { UserPayload } from '../../State/Ducks/User/Types';
import { userOperations } from '../../State/Ducks/User';
import DetailsForm from './form';
import { invitesOperations } from '../../State/Ducks/Invites';
import { IRecievedInvites } from '../../State/Ducks/Invites/Types';

interface Props {
  onUpdateUserToServer: Function;
  userData: UserPayload;
  getTeamInvite: Function;
  teamInvite: IRecievedInvites;
  navigation: any;
  route: any;
  getDetailsFromGST: Function;
}

const Details = (props: Props) => {
  const {
    onUpdateUserToServer,
    userData,
    getTeamInvite,
    teamInvite,
    route,
  } = props;
  const {
    params: { gst },
  } = route;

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
      const response = await props.getDetailsFromGST({ gst });
      const data = response?.payload?.data || {};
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

  useEffect(() => {
    // setName(invitedUserName);
    // setEmail(invitedUserEmail);
  }, [teamInvite]);

  const handleNameChange = (userInput: string) => {
    setName(userInput);
  };

  const updateUserDetails = () => {
    setIsLoading(true);
    let userObj: any = {
      firstName: name,
      id: userData.id,
    };

    onUpdateUserToServer({
      userObj: userObj,
      successCallBack: onSuccess,
    });
  };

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
      navigation={props.navigation}
      buttonText="Save & Continue"
    />
  );
};

const mapStateToProps = () => {
  let teamInvitesArray = invitesOperations.getAllRecievedTeamInvites();
  return {
    userData: userOperations.getUser(),
    teamInvite: teamInvitesArray[0],
  };
};

const mapDispatchToProps = {
  onUpdateUserToServer: userOperations.updateUserToServer,
  getTeamInvite: invitesOperations.getRecievedTeamInvites,
  getDetailsFromGST: userOperations.getDetailsFromGST,
};

export default connect(mapStateToProps, mapDispatchToProps)(Details);
