import React, { useContext, useState } from 'react';
import {
  ALL_ROUTES,
  Button,
  CUSTOMER_COMMERCE_APP_ROUTES,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../../Assets';
import {
  dispatch,
  getLinkedWorkspaces,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';

export interface InviteSuccessProps {}

export const InviteSuccess: React.FC<InviteSuccessProps> = ({}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();
  const [fetchWorkspace, fetchWorkspaceResponse] = useLazyGetWorkspaceQuery();
  // const workspaces = useAppSelector(getLinkedWorkspaces);

  // console.log('workspaces: ', workspaces);
  console.log('workspaces: ', fetchWorkspaceResponse);

  const updateSelectedPrincipalData = () => {
    fetchWorkspace();
    // dispatch(
    //   updateSelectedPrincipal({
    //     customerName: principal.spaceName,
    //     id: principal.id,
    //     inviteId: principal.inviteId,
    //     principalWorkspaceId: principal.principalWorkspaceId,
    //     spaceName: principal.spaceName,
    //     workspaceId: principal?.clientWorkspaceId,
    //   })
    // );
    // navigateTo(principal.spaceName);
  };

  const navigateTo = (customerName: any) => {
    const selectedPrincialName = customerName;
    selectedPrincialName &&
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(selectedPrincialName)
      );
  };

  return (
    <View style={[styles.root]}>
      <Image
        source={{
          uri: SVGS.SuccessTick,
        }}
        style={[
          {
            height: 100,
            width: 100,
          },
        ]}
      />
      <View style={styles.message}>
        <Text
          style={[
            styles.heading,
            { ...theme.fontConfig.bold, color: colors.eerieBlack.teritiary },
          ]}
        >
          {Strings.YOU_ARE_NOW_CONNECTED}
        </Text>
        <Text
          style={[
            styles.info,
            { ...theme.fontConfig.regular, color: colors.eerieBlack.teritiary },
          ]}
        >
          {Strings.CONNECTED_SUCCESSFULLY.replace('X', 'Abbott')}
        </Text>
      </View>
      <View style={[styles.buttons]}>
        <TouchableOpacity
          style={[styles.homeButton]}
          onPress={() => navigate(ALL_ROUTES.SELECT_PRINCIPAL_PAGE.path)}
        >
          <Text
            style={[
              styles.homeButtonText,
              {
                ...theme.fontConfig.medium,
              },
            ]}
          >
            Go Home
          </Text>
        </TouchableOpacity>
        <Button
          variant={'gradient'}
          text={'Visit Store'}
          onPress={updateSelectedPrincipalData}
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            {
              ...theme.fontConfig.medium,
              color: colors.white.color,
            },
            styles.storeButtonText,
          ]}
          outerStyle={styles.storeButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
  },
  message: {
    marginBottom: '5rem',
    width: '90%',
  },
  heading: {
    fontSize: 23,
    marginVertical: '2rem',
  },
  info: {
    fontSize: 16,
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  homeButton: {
    width: '48%',
    paddingVertical: 16,
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'space-between',
  },
  homeButtonText: {
    color: '#5281B0',
    fontSize: 15,
  },
  storeButton: {
    width: '48%',
  },
  storeButtonText: {
    fontSize: 15,
  },
});
