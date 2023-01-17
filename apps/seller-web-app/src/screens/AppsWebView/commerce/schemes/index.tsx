import React, { useState } from 'react';
import { PrincipalHeader } from '@zonofi/seller-components';
import {
  authenticationTokenOperations,
  getSelectedPrincipal,
  linkedWorkspacesOperations,
  useAppSelector,
  userOperations,
  dispatch,
  workspacesOperations,
} from '@zonofi/seller-store';
import { View } from 'react-native';
import IframeComm from 'react-iframe-comm';
import { connect } from 'react-redux';
import { envConfig } from '@zonofi/seller-helpers';
import { useLinkTo } from '@react-navigation/native';

interface CommerceSchemesProps {
  token: string;
  route: any;
}

const CommerceSchemes: React.FC<CommerceSchemesProps> = ({ token, route }) => {
  const linkTo = useLinkTo();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const commerceAppUrl = envConfig.getConfigValue('COMMERCE_ENDPOINT');
  const [buttonVariant, setButtonVariant] = useState('CreateScheme');

  //const commerceAppUrl = 'http://localhost:4200/';
  const linkedWorkspace =
    //@ts-ignore
    linkedWorkspacesOperations.getLinkedWorkspaceById(selectedPrincipal?.id);

  const onReceiveMessage = (event) => {
    const data = event?.data;
    if (data?.tokenExpired) {
      dispatch(userOperations.logout());
    } else if (data?.schemesList) {
      setButtonVariant('CreateScheme');
    } else if (data?.createScheme) {
      setButtonVariant('CreatingScheme');
    } else {
      setButtonVariant('');
    }
  };

  const attributes = {
    src:
      buttonVariant === 'CreateScheme'
        ? `${commerceAppUrl}schemes?token=${token}&swid=${linkedWorkspace?.principalWorkspaceId}&cwid=${linkedWorkspace?.clientWorkspaceId}&oid=${route?.params?.orderId}&refid=${selectedPrincipal.referenceNumber}&cid=${selectedPrincipal.inviteId}&pid=${selectedPrincipal.id}`
        : buttonVariant === 'CreatingScheme'
          ? `${commerceAppUrl}create-schemes?token=${token}&swid=${linkedWorkspace?.principalWorkspaceId}&cwid=${linkedWorkspace?.clientWorkspaceId}&oid=${route?.params?.orderId}&refid=${selectedPrincipal.referenceNumber}&cid=${selectedPrincipal.inviteId}&pid=${selectedPrincipal.id}`
          : `${commerceAppUrl}schemes?token=${token}&swid=${linkedWorkspace?.principalWorkspaceId}&cwid=${linkedWorkspace?.clientWorkspaceId}&oid=${route?.params?.orderId}&refid=${selectedPrincipal.referenceNumber}&cid=${selectedPrincipal.inviteId}&pid=${selectedPrincipal.id}`,
    width: '100%',
    height: '100%',
    frameBorder: 0,
  };

  return (
    <View style={{ flex: 1 }}>
      <View
        style={{
          zIndex: 999,
          height: 73,
          padding: 5,
          backgroundColor: '#2D2F39',
        }}
      >
        <PrincipalHeader
          PrincipalTabSearch=""
          buttonVariant={buttonVariant}
          setButtonVariant={setButtonVariant}
        />
      </View>

      <IframeComm
        attributes={attributes}
        handleReceiveMessage={onReceiveMessage}
      />
    </View>
  );
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(
    user?.workspaceId
  );
  const token = authenticationTokenOperations.getAllTokens().token;

  return {
    workspaceData,
    token,
  };
};
export default connect(mapStateToProps, null)(CommerceSchemes);
