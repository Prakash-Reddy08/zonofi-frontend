import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Colors } from '../colors';
import { PNGS } from '../../Assets';
import { ALL_ROUTES, ALL_ROUTES_VARIABLES, colors } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import {
  getPrincipalWorkspaceDetails,
  getSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const ClaimEmptyState = () => {
  const principalDetails = useAppSelector(getSelectedPrincipal);
  const workspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipal = principalDetails?.spaceName;
  const isCfa = workspaceDetails?.isCfa;
  console.log(workspaceDetails)
  const navigate = useNavigate();

  const navigateToReturns = () => {
    if (isCfa) {
      navigate('/admin' + ALL_ROUTES.RETURNS_LIST);
    } else {
      navigate(
        ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipal) +
          ALL_ROUTES.RETURNS_LIST
      );
    }
  };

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

        <View style={styles.button}>
          <TouchableOpacity
            style={{
              backgroundColor: '#4481B4',
              borderRadius: 4,
              width: '100%',
              height: '100%',
            }}
            onPress={navigateToReturns}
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
