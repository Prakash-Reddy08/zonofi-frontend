import React, { useContext, useState } from 'react';
import { View, Text, Image } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useNavigate, useLocation } from 'react-router-dom';
import _ from 'lodash';
import PrincipalCard from './principal-card/principal-card';
import PendingInvite from './pending-invite/pending-invite';
import {
  PHARMA_CUSTOMER_ROUTES,
  PHARMA_CUSTOMER_ROUTES_VARIABLES,
  ThemeContext,
  getConfigValue,
  Environment,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';

import {
  CustomerSummaryResponse,
  PrincipalInvite,
  SelectedDateFilterType,
  dispatch,
  getLinkedWorkspaces,
  getPrincipalWorkspaceDetails,
  getSelectedPrincipal,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetCustomerSummaryQuery,
  useLazyGetPrincipalInviteQuery,
} from '@zonofi/seller-rtk-store';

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
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const env = getConfigValue('ENV');

  const [fetchPrincipalInvites, fetchPrincipalInvitesResponse] =
    useLazyGetPrincipalInviteQuery();
  const [pendingInvites, setPendingInvites] = useState<PrincipalInvite[]>([]);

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

  const inviteSuccess = (id: string) => {
    const newList = pendingInvites.filter((x) => x.id !== id);
    setPendingInvites(newList);
  };

  const navigateTo = (customerName: any) => {
    console.log(
      selectedPrincipal?.spaceName,
      'selected principal principal workspace'
    );
    const selectedPrincialName = customerName;
    selectedPrincialName &&
      navigate(
        PHARMA_CUSTOMER_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(
          selectedPrincialName
        ) + PHARMA_CUSTOMER_ROUTES.LEDGERS_LIST
      );
    // navigate(PHARMA_CUSTOMER_ROUTES.LEDGERS_LIST);
  };

  React.useEffect(() => {
    // if (!selectedPrincipal?.id && !_.isEmpty(linkedWorkspaces)) {
    //   dispatch(
    //     updateSelectedPrincipal({
    //       customerName: linkedWorkspaces[0].spaceName,
    //       id: linkedWorkspaces[0].id,
    //       inviteId: linkedWorkspaces[0].inviteId,
    //       principalWorkspaceId: linkedWorkspaces[0].principalWorkspaceId,
    //       spaceName: linkedWorkspaces[0].spaceName,
    //       workspaceId: workspaceId,
    //     })
    //   );
    // }
    // if (
    //   route?.name === 'order' &&
    //   workspaceId === '7d31d883-2c7d-4b36-9101-0d74293aa5e3'
    // ) {
    //   dispatch(
    //     updateSelectedPrincipal({
    //       id: '',
    //       customerName: 'All',
    //       workspaceId: '',
    //     })
    //   );
    // }
    // navigation.reset({
    //   //@ts-ignore
    //   routes: [{ name: 'Principal' }],
    // });
  }, []);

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
            justifyContent:
              env === Environment.PHARMAQA ? 'space-between' : 'flex-start',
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
        {env === Environment.PHARMAQA && (
          <Image
            source={{ uri: SVGS.PharmaIcon }}
            style={styles['imageStyle']}
          />
        )}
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
          pendingInvites?.map((x) => {
            return (
              <>
                <PendingInvite
                  principalName={x?.senderWorkspace?.spaceName}
                  setModalVisible={(id) => {
                    setPendingInvites(
                      pendingInvites.filter((x) => x.id !== id)
                    );
                  }}
                  selectedId={x.id}
                  inviteSuccess={inviteSuccess}
                />
                <View
                  style={{
                    width: '98.5%',
                    height: 1,
                    backgroundColor: theme.filter.divider,
                    marginHorizontal: 15,
                  }}
                />
              </>
            );
          })}
        <View style={styles['scrollViewContainer']}>
          {linkedWorkspaces?.map((principal) => {
            return (
              <View
                style={{
                  width: '29%',
                  height: 330,
                  padding: '1%',
                }}
              >
                <PrincipalCard
                  principal={principal}
                  summary={response?.data?.find(
                    (x) => x?.workspaceId === principal?.principalWorkspaceId
                  )}
                  isLoading={isLoading}
                  navigateTo={navigateTo}
                />
              </View>
            );
          })}
        </View>
      </View>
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
