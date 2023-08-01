import { AlertMessage } from '../../AlertMessage';
import { isValidEmail, isValidName } from '@zonofi/seller-utilities';
import React, { useState, useEffect } from 'react';
import UserProfile from './UserProfile';

const Container = (props) => {
  const [isSaveActive, setIsSaveActive] = useState(false);

  const {
    userData,
    throwError,
    setIsLoading,
    updateUserToServer,
    username,
    setUsername,
    emailId,
    setEmailId,
    contentType,
    setContentType,
  } = props;

  const setUserProfileInitialValues = () => {
    setUsername(userData?.firstName ?? '');
    setEmailId(userData?.email ?? '');
    
    setContentType(userData?.avatar?.mimeType ?? '');
  };

  useEffect(() => {
    setUserProfileInitialValues();
    setIsSaveActive(false);
    setIsLoading(false);
  }, [userData]);

  return (
    <UserProfile
      username={username}
      emailId={emailId}
      phone={userData?.mobile ?? ''}
      setUsername={setUsername}
      setEmailId={setEmailId}
      setContentType={setContentType}
      isSaveActive={isSaveActive}
      setIsSaveActive={setIsSaveActive}
      profilePic={userData?.profilePic ?? ''}
      updateUserToServer={updateUserToServer}
      userData={userData}
    />
  );
};

export default Container;
