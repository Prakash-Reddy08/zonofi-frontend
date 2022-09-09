import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { connect } from 'react-redux';
import {
  UserPayload,
  invitesOperations,
  userOperations,
  IRecievedInvites,
} from '@zonofi/seller-store';
import UserDetailsForm from './UserDetailsForm';
import { AnalyticsService } from '@zonofi/seller-helpers';
interface Props {
  onUpdateUserToServer: Function;
  userData: UserPayload;
  getTeamInvite: Function;
  teamInvite: IRecievedInvites;
}

const UserDetails = (props: Props) => {
  const { onUpdateUserToServer, userData, getTeamInvite, teamInvite } = props;
  let invitedUserName = teamInvite?.name ?? '';
  let invitedUserEmail = teamInvite?.email ?? '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let workspaceId = userOperations.getUser();

    getTeamInvite({ userId: userData.id, workspaceId });
  }, []);

  useEffect(() => {
    setName(invitedUserName);
    setEmail(invitedUserEmail);
  }, [teamInvite]);

  const handleNameChange = (userInput: string) => {
    setName(userInput);
  };

  const handleEmailChange = (userInput: string) => {
    setEmail(userInput);
  };

  const updateUserDetails = () => {
    setIsLoading(true);
    let userObj: any = {
      firstName: name,
      id: userData.id,
    };

    if (email) {
      userObj = {
        ...userObj,
        email,
      };
    }

    onUpdateUserToServer({
      userObj: userObj,
      successCallBack: onSuccess,
    });
  };

  const onSuccess = () => {
    setIsLoading(false);
    AnalyticsService.logEvent({
      category: 'Registration',
      action: 'user_registered',
    });
    // if (workspaceId) {
    //   linkTo('/teamInvite');
    // } else {
    //   linkTo('/createfirm');
    // }
  };
  console.log('user', name);

  return (
    <UserDetailsForm
      name={name}
      handleNameChange={handleNameChange}
      email={email}
      handleEmailChange={handleEmailChange}
      isLoading={isLoading}
      updateUserDetails={updateUserDetails}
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
};

export default connect(mapStateToProps, mapDispatchToProps)(UserDetails);
