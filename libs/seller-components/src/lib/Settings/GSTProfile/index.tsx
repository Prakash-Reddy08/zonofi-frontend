import React, {useState, useEffect} from 'react';

import GSTProfile from './GSTProfile'

const Container = props => {
  const [gstUsername, setGSTUsername] = useState('')
  const [gstPassword, setGSTPassword] = useState('')
  const [isSaveActive, setIsSaveActive] = useState(false);
  const [isSandBox, setIsSandBox] = useState();

  const {
    workspaceData,
    workspaceId,
    getWorkspace,
    throwError,
    setIsLoading,
  } = props;

  const setGSTProfileInitialValues = () => {
    setGSTUsername(workspaceData?.businessDetails?.gstPortalUserName  ?? '');
    setGSTPassword('');
    setIsSandBox(workspaceData?.businessDetails?.isSandBox  ?? false)
  }

  useEffect(() => {
    setGSTProfileInitialValues();
    setIsSaveActive(false);
    setIsLoading(false);
  }, [workspaceData]);

  const saveGSTProfile = async () => {
    setIsLoading(true);
    const response = await props.updateWorkspaceCredentials({
      workspaceId,
      gstPortalUserName: gstUsername,
      gstPortalPassword: gstPassword,
      isSandBox: isSandBox,
    })

    if(response?.status === 200) {
      getWorkspace();
    }
    else {
      setGSTProfileInitialValues();
      throwError();
    }
  }

  return (
    <GSTProfile
      gstUsername={gstUsername}
      setGSTUsername={setGSTUsername}
      gstPassword={gstPassword}
      setGSTPassword={setGSTPassword}
      isSaveActive={isSaveActive}
      setIsSaveActive={setIsSaveActive}
      onSaveClick={saveGSTProfile}
      isSandBox={isSandBox}
      setIsSandBox={setIsSandBox}
    />
  )
}

export default Container;
