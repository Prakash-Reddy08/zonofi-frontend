import React, { useEffect, useState } from 'react';
import UserDetailsForm from './UserDetailsForm';
import { AnalyticsService } from '@zonofi/seller-utilities';
import {
  getTeamInvites,
  getUserData,
  useAppSelector,
  useCreateUserMutation,
  useLazyGetTeamInviteQuery,
} from '@zonofi/seller-rtk-store';

const UserDetails = () => {
  const userData = useAppSelector(getUserData);
  const teamInvite = useAppSelector(getTeamInvites)[0];
  const [getTeamInvite] = useLazyGetTeamInviteQuery();
  const [onUpdateUserToServer, userResponse] = useCreateUserMutation();
  let invitedUserName = teamInvite?.name ?? '';
  let invitedUserEmail = teamInvite?.email ?? '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // let workspaceId = userOperations.getUser();
    getTeamInvite();
    // getTeamInvite({ userId: userData.id, workspaceId });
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
    onUpdateUserToServer(userObj);
  };

  useEffect(() => {
    if (userResponse?.isSuccess && userResponse?.data) {
      onSuccess();
    }
  }, [userResponse]);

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

export default UserDetails;
