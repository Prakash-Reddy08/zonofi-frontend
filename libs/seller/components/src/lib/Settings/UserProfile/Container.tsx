import React, { useState, useEffect } from 'react';
import UserProfile from './UserProfile';
import {
  getUserData,
  useAppSelector,
  useLazyGetUserV2Query,
  getLinkedWorkspaces,
  getPrincipalWorkspaceDetails,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

const Container = (props) => {
  const [isSaveActive, setIsSaveActive] = useState(false);
  const userData = useAppSelector(getUserData);
  const [fetchUser, userDetails] = useLazyGetUserV2Query();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceData = useAppSelector(getWorkspace);

  const loggedInUserType = useGetLoggedInUserType();
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );

  const sellerId = ['principal', 'cfa'].includes(loggedInUserType)
    ? workspaceData?.id
    : linkedWorkspace?.principalWorkspaceId;

  console.log('sellerId', sellerId)  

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
      sellerWorkspaceId: sellerId,
    });
  }, []);

  React.useEffect(() => {
    setUsername(userDetails?.data?.firstName ?? '');
    setEmailId(userDetails?.data?.email ?? userDetails?.data?.inviteDetails?.inviteDetails?.email ?? '');
  }, [userDetails]);

  useEffect(() => {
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
      userDetails={userDetails}
      setModal={props.setModal}
    />
  );
};

export default Container;
