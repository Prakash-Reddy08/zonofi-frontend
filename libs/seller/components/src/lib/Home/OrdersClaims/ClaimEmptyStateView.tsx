import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Colors } from '../colors';
import { PNGS } from '../../Assets';
import { colors } from '@zonofi/shared';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import {
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import {
  useAppSelector,
  getPrincipalWorkspaceDetails,
  dispatch,
  updateCreateReturnFromHome,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
export const ClaimEmptyState = () => {
  const navigate = useNavigate();
  const loggedInUserType = useGetLoggedInUserType();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = selectedPrincipal?.spaceName;
  const handleNavigate = (customerId?: string) => {
    if (loggedInUserType === 'distributor') {
      navigate(
        ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
          ALL_ROUTES.RETURNS_LIST
      );
    } else if (loggedInUserType === 'principal') {
      navigate(`${PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST}`);
    } else {
      navigate(`${CFA_COMMERCE_APP_ROUTES.RETURNS_LIST}`);
    }
    dispatch(updateCreateReturnFromHome(true));
  };
  const connectedPOD = useGetConnectedPOD();
  return (
    <View style={styles.container}>
      <View style={styles.imgContainer}>
        <Image
          style={{ resizeMode: 'contain', width: '100%', height: '100%' }}
          source={{ uri: PNGS.ReturnIcon }}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textStyle}>
          {
            'Start the return process effortlessly and get closer to a seamless resolution.'
          }
        </Text>

        {connectedPOD.pod === 'pharmConnect' &&
          loggedInUserType !== 'principal' && (
            <View style={styles.button}>
              <TouchableOpacity
                style={{
                  backgroundColor: '#4481B4',
                  borderRadius: 4,
                  width: '100%',
                  height: '100%',
                }}
                onPress={() => {
                  handleNavigate(selectedPrincipal?.inviteId);
                }}
              >
                <Text
                  style={{
                    color: colors.white.color,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flex: 1,
                  }}
                >
                  Create Return
                </Text>
              </TouchableOpacity>
            </View>
          )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    minHeight: 200,
    padding: 20,
  },
  imgContainer: {
    width: '50%',
    height: '100%',
    flex: 1,
  },
  textContainer: {
    textAlign: 'center',
    height: '90%',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '15%',
    flex: 1,
  },
  textStyle: {
    color: Colors.zonoDarkGrey,
    fontSize: 14,
    fontFamily: 'Fira Sans',
    textAlign: 'left',
    lineHeight: 20,
  },
  button: {
    height: '25%',
    width: '100%',
  },
});
