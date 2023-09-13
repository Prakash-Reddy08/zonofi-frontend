
import React, { useState, useEffect } from 'react';
import UserProfile from './UserProfile';
import { getUserData, useAppSelector, useLazyGetUserQuery, getPrincipalWorkspaceDetails } from '@zonofi/seller-rtk-store';

const Container = (props) => {
  const [isSaveActive, setIsSaveActive] = useState(false);
  const userData = useAppSelector(getUserData);
  const [fetchUser, userDetails] = useLazyGetUserQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const {
    setIsLoading,
    updateUserToServer,
    username,
    setUsername,
    emailId,
    setEmailId,
    contentType,
    setContentType,
  } = props;


  React.useEffect(() => {
    fetchUser({
      includeCFA: true,
      sellerWorkspaceId: selectedPrincipal?.sellerId,
    });
  },[])

  React.useEffect(() => {
    setUsername(userDetails?.data?.firstName ?? '');
    setEmailId(userDetails?.data?.email ?? '');
  },[userDetails])


  useEffect(() => {
    setIsSaveActive(false);
    setIsLoading(false);
  }, [userData]);

  console.log('firstName', )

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
      userDetails={userDetails}
      setModal={props.setModal}
    />
  );
};

export default Container;
