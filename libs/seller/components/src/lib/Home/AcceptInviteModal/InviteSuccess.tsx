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
  PrincipalInvite,
  dispatch,
  getLinkedWorkspaces,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';

export interface InviteSuccessProps {
  selectedInvite: PrincipalInvite;
  onClose: () => void;
}

export const InviteSuccess: React.FC<InviteSuccessProps> = ({
  selectedInvite,
  onClose,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();
  const [fetchWorkspace] = useLazyGetWorkspaceQuery();
  const [isLoading, setIsLoading] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);

  const updateSelectedPrincipalData = async () => {
    setIsLoading(true);
    let response = await fetchWorkspace().unwrap();
    let selectedPrincipal = response[0]?.principal?.filter(
      (item) => item?.inviteId === selectedInvite?.id
    );
    dispatch(
      updateSelectedPrincipal({
        customerName: selectedPrincipal[0]?.spaceName,
        id: selectedPrincipal[0]?.id,
        inviteId: selectedPrincipal[0]?.inviteId,
        principalWorkspaceId: selectedPrincipal[0]?.principalWorkspaceId,
        spaceName: selectedPrincipal[0]?.spaceName,
        workspaceId: workspaceId,
      })
    );
    setIsLoading(false);
    navigate(
      CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(
        selectedPrincipal[0]?.spaceName
      )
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
          {Strings.CONNECTED_SUCCESSFULLY.replace(
            'X',
            selectedInvite?.senderWorkspace?.spaceName
          )}
        </Text>
      </View>
      <View style={[styles.buttons]}>
        <TouchableOpacity style={[styles.homeButton]} onPress={() => onClose()}>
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
          text={
            isLoading
              ? 'Please wait...'
              : `Visit ${selectedInvite?.senderWorkspace?.spaceName} Store`
          }
          disabled={isLoading}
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
    // @ts-ignore
    marginBottom: '5rem',
    width: '90%',
  },
  heading: {
    fontSize: 23,
    // @ts-ignore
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
    // @ts-ignore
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
