import React, { useState } from 'react';
import { PrincipalHeader } from '@zonofi/seller-components';
import {
  authenticationTokenOperations,
  getSelectedPrincipal,
  linkedWorkspacesOperations,
  useAppSelector,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import { View } from 'react-native';
import IframeComm from 'react-iframe-comm';
import { connect } from 'react-redux';
import { envConfig } from '@zonofi/seller-helpers';

interface OrderScreenProps {
  workspaceData: any;
  token: string;
  route: any;
}

const CommerceOrderAppWebView: React.FC<OrderScreenProps> = ({
  workspaceData,
  token,
  route,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [detailsData, setDetailsData] = useState();
  // const commerceAppUrl = envConfig.getConfigValue('COMMERCE_ENDPOINT');
  const commerceAppUrl = 'http://localhost:4200/'
  const [buttonVariant, setButtonVariant] = useState('CreateOrder');

  const linkedWorkspace =
    //@ts-ignore
    linkedWorkspacesOperations.getLinkedWorkspaceById(selectedPrincipal?.id);

  const onReceiveMessage = (event) => {
    const data = event?.data;
    if (data?.orderListScreen) {
      setButtonVariant('CreateOrder');
    } else if (
      data?.commerceWeb &&
      !['WaitingForCNF', 'Billed'].includes(data?.commerceWeb?.data?.status)
    ) {
      setDetailsData(data?.commerceWeb);
      setButtonVariant('SubmitOrder');
    } else if (data?.emptyOrderScreen) {
      setButtonVariant('EmptyOrder');
    }
  };
  const getUrl = (variant: string) => {
    switch (variant) {
      case 'CreateOrder':
        if (
          !(route?.params?.createOrder ?? false) ||
          buttonVariant === 'OrderUpdated'
        ) {
          return `${commerceAppUrl}?token=${token}&swid=${linkedWorkspace?.principalWorkspaceId}&cwid=${linkedWorkspace?.clientWorkspaceId}&oid=${route?.params?.orderId}&refid=${selectedPrincipal.referenceNumber}`;
        } else {
          return `${commerceAppUrl}empty-order?token=${token}&wid=${selectedPrincipal.principalWorkspaceId}&cid=${selectedPrincipal.inviteId}`;
        }
      case 'SubmitOrder':
        return `${commerceAppUrl}order-details?token=${token}&swid=${linkedWorkspace?.principalWorkspaceId}&cwid=${linkedWorkspace?.clientWorkspaceId}&oid=${route?.params?.orderId}&refid=${selectedPrincipal.referenceNumber}`;
      case 'OrderUpdated':
        return `${commerceAppUrl}order-details?token=${token}&swid=${linkedWorkspace?.principalWorkspaceId}&cwid=${linkedWorkspace?.clientWorkspaceId}&oid=${route?.params?.orderId}&refid=${selectedPrincipal.referenceNumber}`;
      case 'EmptyOrder':
        return `${commerceAppUrl}empty-order?token=${token}&wid=${selectedPrincipal.principalWorkspaceId}&cid=${selectedPrincipal.inviteId}`;
      default:
        return '';
    }
  };
  const attributes = {
    src: getUrl(buttonVariant),
    width: '100%',
    height: '100%',
    frameBorder: 0,
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View style={{ flex: 1 }}>
          <View style={{ flex: 1, flexDirection: 'row' }}>
            <View
              style={{
                flex: 1,
                backgroundColor: '#21222b',
              }}
            >
              <View
                style={{
                  zIndex: 999,
                  height: 73,
                  padding: 5,
                  backgroundColor: '#2D2F39',
                }}
              >
                {
                  <PrincipalHeader
                    PrincipalTabSearch=""
                    detailsData={detailsData}
                    setDetailsData={setDetailsData}
                    buttonVariant={buttonVariant}
                    hideButton={
                      buttonVariant === 'CreateOrder' &&
                      (route?.params?.createOrder ?? false)
                    }
                    setButtonVariant={setButtonVariant}
                  />
                }
              </View>

              <IframeComm
                attributes={attributes}
                handleReceiveMessage={onReceiveMessage}
              />
            </View>
          </View>
        </View>
      </View>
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
export default connect(mapStateToProps, null)(CommerceOrderAppWebView);
