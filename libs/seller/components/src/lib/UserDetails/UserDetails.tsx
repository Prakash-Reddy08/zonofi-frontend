import React, { useEffect, useState } from 'react';
import UserDetailsForm from './UserDetailsForm';
import { AnalyticsService } from '@zonofi/seller-utilities';
import {
  getTeamInvites,
  getUserId,
  useAppSelector,
  useCreateUserMutation,
  useLazyGetTeamInviteQuery,
} from '@zonofi/seller-rtk-store';

const UserDetails = () => {
  const userId = useAppSelector(getUserId);
  const teamInvite = useAppSelector(getTeamInvites)[0];
  const [getTeamInvite] = useLazyGetTeamInviteQuery();
  const [onUpdateUserToServer, userResponse] = useCreateUserMutation();
  const invitedUserName = teamInvite?.name ?? '';
  const invitedUserEmail = teamInvite?.email ?? '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getTeamInvite();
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
      id: userId,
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
