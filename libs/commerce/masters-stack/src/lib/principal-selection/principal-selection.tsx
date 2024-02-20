import React, { useContext, useState } from 'react';
import { View, Text, Image } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useNavigate, useLocation } from 'react-router-dom';
import _ from 'lodash';
import PrincipalCard from './principal-card/principal-card';
// import {
//   AcceptInviteModal,
//   MFAEnabledModal,
//   PendingInvite,
// } from '@zonofi/seller-components';
import {
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  ThemeContext,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  CustomerSummaryResponse,
  PrincipalInvite,
  getLinkedWorkspaces,
  getSelectedPrincipal,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerSummaryQuery,
  useLazyGetPrincipalInviteQuery,
} from '@zonofi/seller-rtk-store';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';

export const PrincipalSelectionScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [principalData, setPrincipalData] =
    useState<CustomerSummaryResponse[]>();
  const [isLoading, setIsLoading] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const [getCustomerSummary, response] = useLazyGetCustomerSummaryQuery();
  const [modalActive, setModalActive] = useState(false);

  const [fetchPrincipalInvites, fetchPrincipalInvitesResponse] =
    useLazyGetPrincipalInviteQuery();
  const [pendingInvites, setPendingInvites] = useState<PrincipalInvite[]>([]);
  const [selectedInvite, setSelectedInvite] = useState<PrincipalInvite>();

  React.useEffect(() => {
    fetchPrincipalInvites();
  }, []);

  React.useEffect(() => {
    if (
      fetchPrincipalInvitesResponse?.isSuccess &&
      fetchPrincipalInvitesResponse?.data
    ) {
      const principalInvite = fetchPrincipalInvitesResponse?.data?.filter((i) =>
        ['P', 'N', 'pending'].includes(i.status)
      );
      setPendingInvites(principalInvite);
    }
  }, [fetchPrincipalInvitesResponse]);

  const currentTheme = useContext(ThemeContext);
  const connectedPOD = useGetConnectedPOD();
  const { theme } = currentTheme;
  React.useEffect(() => {
    const getPrincipal = async () => {
      await getCustomerSummary({
        customerWorkspaceId: workspaceId,
        principalWorkspaceId: selectedPrincipal?.principalWorkspaceId ?? '',
      });
      if (response.isSuccess && response.data) {
        setPrincipalData(response.data);
      }
    };
    setIsLoading(true);
    getPrincipal();
    setIsLoading(false);
  }, [workspaceId]);

  // const inviteSuccess = (id: string) => {
  //   const newList = pendingInvites.filter((x) => x.id !== id);
  //   setPendingInvites(newList);
  // };

  const navigateTo = (customerName: any) => {
    const selectedPrincialName = customerName;
    selectedPrincialName &&
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(selectedPrincialName)
      );
  };

  return (
    <View
      style={[
        styles['mainView'],
        {
          backgroundColor: theme.linearGradient.primary,
        },
      ]}
    >
      <View
        style={[
          styles['header'],
          {
            backgroundColor: theme.principalHeader.background,
            justifyContent: 'space-between',
          },
        ]}
      >
        <View>
          <Text
            style={[
              styles['topTitle'],
              {
                color: theme.text.primary,
                fontFamily: theme.fontConfig.bold.fontFamily,
              },
            ]}
          >
            Principals
          </Text>
          <Text
            style={[
              styles['subTitle'],
              { fontFamily: theme.fontConfig.regular.fontFamily },
            ]}
          >
            View transaction details for individual principal
          </Text>
        </View>

        <Image
          source={{
            uri:
              connectedPOD.pod === 'pharmConnect' ? SVGS.PharmConnectIcon : '',
          }}
          style={styles['imageStyle']}
        />
      </View>
      <View
        style={[
          styles['bodyStyle'],
          {
            backgroundColor: theme.principalHeader.background,
            alignSelf: 'center',
          },
        ]}
      >
        {!_.isEmpty(pendingInvites) &&
          pendingInvites?.map((x, index) => {
            return (
              <React.Fragment key={index}>
                <View style={{ margin: 12 }}>
                  {/* <PendingInvite
                    principalName={x?.senderWorkspace?.spaceName}
                    setInviteVisible={(id) => {
                      setPendingInvites(
                        pendingInvites.filter((x) => x.id !== id)
                      );
                    }}
                    selectedId={x.id}
                    onAcceptInvite={(id) => {
                      setSelectedInvite(
                        pendingInvites.find((x) => x.id === id)
                      );
                      setModalActive(true);
                    }}
                  /> */}
                </View>
                <View
                  style={{
                    width: '98.5%',
                    height: 1,
                    backgroundColor: theme.filter.divider,
                    marginHorizontal: 15,
                  }}
                />
              </React.Fragment>
            );
          })}
        <View style={styles['scrollViewContainer']}>
          {linkedWorkspaces?.map((principal, index) => {
            return (
              <View
                style={{
                  width: '29%',
                  height: 330,
                  padding: '1%',
                }}
                key={index}
              >
                <PrincipalCard
                  principal={principal}
                  summary={response?.data?.find(
                    (x) => x?.workspaceId === principal?.principalWorkspaceId
                  )}
                  isLoading={isLoading}
                  navigateTo={navigateTo}
                  navigate={navigate}
                />
              </View>
            );
          })}
        </View>
      </View>
      {/* {modalActive && selectedInvite && (
        <AcceptInviteModal
          setModalActive={setModalActive}
          selectedInvite={selectedInvite}
          fetchPrincipalInvites={fetchPrincipalInvites}
        />
      )}
      <MFAEnabledModal showMFAModal={false} onClose={() => {}} /> */}
    </View>
  );
};

const styles = EStyleSheet.create({
  mainView: {
    height: '99%',
    width: '99%',
    marginHorizontal: 10,
  },
  header: {
    height: '8.75%',
    width: '99%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 20,
    // backgroundColor: '#2D2F39',
    borderRadius: 10,
    marginHorizontal: 10,
    marginTop: 10,
  },
  bodyStyle: {
    height: '89%',
    width: '99%',
    display: 'flex',
    justifyContent: 'space-between',
    borderRadius: 10,
    marginTop: '0.5%',
  },
  topContainer: {
    height: '8%',
    width: '100%',
  },
  topTitle: {
    // color: '#FFFFFF',
    fontSize: '18rem',
    lineHeight: '15rem',
    // fontFamily: 'Fira Sans',
    opacity: 1,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subTitle: {
    color: '#9295A5',
    fontSize: '12rem',
    lineHeight: '17rem',
    // fontFamily: 'Fira Sans',
    opacity: 1,
    // textTransform: 'capitalize',
  },
  scrollViewContainer: {
    height: '92%',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignContent: 'space-between',
    flexWrap: 'wrap',
    overflowY: 'scroll',
  },
  imageStyle: {
    width: 60,
    height: 30,
    marginRight: 20,
  },
});

export default PrincipalSelectionScreen;
