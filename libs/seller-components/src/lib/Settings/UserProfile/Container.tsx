import { AlertMessage } from '../../../Common/Components/AlertMessage';
import { isValidEmail, isValidName } from '../../../Common/Utils';
import React, { useState, useEffect } from 'react';

import UserProfile from './UserProfile';

const Container = (props) => {
  const [username, setUsername] = useState('');
  const [emailId, setEmailId] = useState('');
  const [contentType, setContentType] = useState('');
  const [isSaveActive, setIsSaveActive] = useState(false);

  const { userData, throwError, setIsLoading, updateUserToServer } = props;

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

  const saveUserProfile = async () => {
    setIsLoading(true);

    if (!isValidName(username)) {
      AlertMessage('INVALID NAME', 'Please enter a valid name');
    } else if (!isValidEmail(emailId)) {
      AlertMessage('INVALID EMAIL', 'Please enter a valid email');
    } else {
      const userObj: any = {
        email: emailId,
        firstName: username,
        contentType: contentType,
      };

      const response = await props.updateUserToServer({
        userObj: userObj,
      });
      console.log('response', response);

      if (response?.status !== 200) {
        setUserProfileInitialValues();
        throwError();
      }
    }

    setIsLoading(false);
  };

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
      onSaveClick={saveUserProfile}
      profilePic={userData?.profilePic ?? ''}
      updateUserToServer={updateUserToServer}
      userData={userData}
    />
  );
};

export default Container;
