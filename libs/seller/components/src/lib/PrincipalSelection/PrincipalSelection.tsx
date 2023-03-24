// @ts-nocheck
import React, { useState } from 'react';
import { View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useLinkTo, useNavigation, useRoute } from '@react-navigation/native';
import { connect } from 'react-redux';
import {
  getSelectedPrincipal,
  linkedWorkspacesOperations,
  useAppSelector,
  userOperations,
  workspacesOperations,
  dispatch,
  updateSelectedPrincipal,
  customerOperations,
} from '@zonofi/seller-store';
import _ from 'lodash';
import PrincipalCard from './PrincipalCard';

const PrincipalSelectionScreen = ({
  linkedWorkSpaces,
  workspaceData,
  getCustomerSummary,
}) => {
  const route = useRoute();
  const navigation = useNavigation();
  const linkTo = useLinkTo();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [principalData, setPrincipalData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  React.useEffect(() => {
    const getPrincipal = async () => {
      const response = await getCustomerSummary(workspaceData?.id);
      setPrincipalData(response);
    };
    setIsLoading(true);
    getPrincipal();
    setIsLoading(false);
  }, [workspaceData?.id]);

  const navigateTo = (screen, params) => {
    // navigation.reset({
    //   routes: [{ name: 'Principal' }, { name: 'NotFoundPrincipal' }],
    // });
    // navigation.navigate('ledger', params);
    linkTo(`/admin/principal/ledger`);
  };

  React.useEffect(() => {
    if (!selectedPrincipal?.id && !_.isEmpty(linkedWorkSpaces)) {
      dispatch(
        updateSelectedPrincipal({
          customerName: linkedWorkSpaces[0].spaceName,
          id: linkedWorkSpaces[0].id,
          inviteId: linkedWorkSpaces[0].inviteId,
          principalWorkspaceId: linkedWorkSpaces[0].principalWorkspaceId,
          spaceName: linkedWorkSpaces[0].spaceName,
        })
      );
    }
    if (
      route?.name === 'order' &&
      workspaceData?.id === '7d31d883-2c7d-4b36-9101-0d74293aa5e3'
    ) {
      dispatch(
        updateSelectedPrincipal({
          id: '',
          customerName: 'All',
        })
      );
    }

    navigation.reset({
      routes: [{ name: 'Principal' }],
    });
  }, []);

  return (
    <View style={styles.mainView}>
      <View style={styles.header}>
        <Text style={styles.topTitle}>Select a party</Text>
        <Text style={styles.subTitle}>
          View Transaction Details For Individual Firms
        </Text>
      </View>
      <View style={styles.bodyStyle}>
        <View style={styles.scrollViewContainer}>
          {linkedWorkSpaces?.map((principal) => {
            return (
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
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  mainView: {
    height: '100%',
    width: '100%',
  },
  header: {
    height: '8.75%',
    width: '100%',
    justifyContent: 'center',
    paddingLeft: 20,
    backgroundColor: '#2D2F39',
  },
  bodyStyle: {
    height: '91.25%',
    width: '100%',
    padding: 20,
    display: 'flex',
    justifyContent: 'space-between',
  },
  topContainer: {
    height: '8%',
    width: '100%',
  },
  topTitle: {
    color: '#FFFFFF',
    fontSize: '18rem',
    lineHeight: '15rem',
    fontFamily: 'Fira Sans',
    opacity: 1,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subTitle: {
    color: '#9295A5',
    fontSize: '14rem',
    lineHeight: '17rem',
    fontFamily: 'Fira Sans',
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

const mapStateToProps = ({}, props) => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  const linkedWorkSpaces = linkedWorkspacesOperations
    ?.getAllLinkedWorkspaces()
    ?.filter((item) => {
      if (item?.clientWorkspaceId === workspaceData?.id) {
        return item;
      }
    });
  return {
    workspaceData,
    user,
    linkedWorkSpaces,
  };
};
const mapDispatchToProps = {
  getCustomerSummary: customerOperations.getCustomerSummary,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PrincipalSelectionScreen);
