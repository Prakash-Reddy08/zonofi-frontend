import React, { useContext, useState } from 'react';
import { View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useNavigation, useRoute } from '@react-navigation/native';
import _ from 'lodash';
import PrincipalCard from './PrincipalCard';
import {
  CustomerSummaryResponse,
  dispatch,
  getLinkedWorkspaces,
  getPrincipalWorkspaceDetails,
  getSelectedPrincipal,
  getWorkspaceId,
  selectWorkspace,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetCustomerSummaryQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

const PrincipalSelectionScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const [principalData, setPrincipalData] =
    useState<CustomerSummaryResponse[]>();
  const [isLoading, setIsLoading] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const [getCustomerSummary, response] = useLazyGetCustomerSummaryQuery();
  const sellerWorkspaceId = pricipalWorkspaceDetails?.sellerId;

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  React.useEffect(() => {
    const getPrincipal = async () => {
      await getCustomerSummary({
        customerWorkspaceId: workspaceId,
        principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      });
      if (response.isSuccess && response.data) {
        setPrincipalData(response.data);
      }
    };
    setIsLoading(true);
    getPrincipal();
    setIsLoading(false);
  }, [workspaceId]);

  const navigateTo = (screen, params) => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'Principal' }],
    });
    //@ts-ignore
    navigation.navigate('ledger', params);
  };

  React.useEffect(() => {
    if (!selectedPrincipal?.id && !_.isEmpty(linkedWorkSpaces)) {
      //@ts-ignore
      dispatch(selectWorkspace(linkedWorkSpaces[0]));
      dispatch(
        updateSelectedPrincipal({
          customerName: linkedWorkSpaces[0].spaceName,
          id: linkedWorkSpaces[0].id,
          inviteId: linkedWorkSpaces[0].inviteId,
          principalWorkspaceId: linkedWorkSpaces[0].principalWorkspaceId,
          spaceName: linkedWorkSpaces[0].spaceName,
          workspaceId: workspaceId,
        })
      );
    }
    if (
      route?.name === 'order' &&
      workspaceId === '7d31d883-2c7d-4b36-9101-0d74293aa5e3'
    ) {
      dispatch(
        updateSelectedPrincipal({
          id: '',
          customerName: 'All',
          workspaceId: '',
        })
      );
    }

    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'Principal' }],
    });
  }, []);

  return (
    <View
      style={[
        styles.mainView,
        {
          backgroundColor: theme.linearGradient.primary,
          // backgroundColor: 'black',

          // borderRadius: 10,
        },
      ]}
    >
      <View
        style={[
          styles.header,
          {
            backgroundColor: theme.principalHeader.background,
          },
        ]}
      >
        <Text
          style={[
            styles.topTitle,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          Select a party
        </Text>
        <Text
          style={[
            styles.subTitle,
            { fontFamily: theme.fontConfig.regular.fontFamily },
          ]}
        >
          View Transaction Details For Individual Firms
        </Text>
      </View>
      <View
        style={[
          styles.bodyStyle,
          {
            backgroundColor: theme.principalHeader.background,
            alignSelf: 'center',
          },
        ]}
      >
        <View style={styles.scrollViewContainer}>
          {linkedWorkSpaces?.map((principal) => {
            return (
              <View style={{ width: '33%', padding: '1%' }}>
                <PrincipalCard
                  principal={principal}
                  summary={
                    principalData?.length > 0
                      ? principalData?.find(
                          (x) =>
                            x?.workspaceId === principal?.principalWorkspaceId
                        )
                      : undefined
                  }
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
    justifyContent: 'center',
    paddingLeft: 20,
    // backgroundColor: '#2D2F39',
    borderRadius: 10,
    marginHorizontal: 10,
    marginTop: 10,
  },
  bodyStyle: {
    height: '89%',
    width: '99%',
    // padding: 20,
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
    fontSize: '14rem',
    lineHeight: '17rem',
    // fontFamily: 'Fira Sans',
    opacity: 1,
    textTransform: 'capitalize',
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
});

export default PrincipalSelectionScreen;
