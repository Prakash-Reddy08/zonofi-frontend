import React, { useContext, useEffect } from 'react';
import { Text } from 'react-native';
import { StyleSheet, View } from 'react-native';
import {
  Button,
  SHARED_SVGS,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import { useMergeWorkspacesByGSTMutation } from '@zonofi/seller-rtk-store';
import { Image } from 'react-native';

export const OnboardingMergeWorkspaces: React.FC<{
  gstNumber: string;
  email: string;
  phone: string;
  inviteId: string;
  onMergeSuccess: () => any;
  onError: (errMsg: string) => any;
}> = ({ gstNumber, email, inviteId, phone, onMergeSuccess, onError }) => {
  const theme = useContext(ThemeContext).theme;

  const [mergeWorkspaces, mergeWorkspacesResponse] =
    useMergeWorkspacesByGSTMutation();

  const onSubmit = () => {
    mergeWorkspaces({
      email: email,
      inviteId: inviteId,
      phone: phone,
    });
  };

  useEffect(() => {
    if (mergeWorkspacesResponse?.isSuccess && mergeWorkspacesResponse?.data) {
      console.log('merged');
      onMergeSuccess();
    } else if (mergeWorkspacesResponse?.isError) {
      onError((mergeWorkspacesResponse?.error as any)?.data?.message);
    }
  }, [mergeWorkspacesResponse]);

  return (
    <View style={styles.root}>
      <View style={styles.iconContainer}>
        <Image
          source={{ uri: SHARED_SVGS.WarningSymbol }}
          style={{
            height: 140,
            width: 140,
          }}
        />
      </View>
      <Text style={[styles.message, { ...fontConfig.default.regular }]}>
        A workspace with GST Number: <Text style={styles.gst}>{gstNumber}</Text>{' '}
        has been found! Continue to merge the workspaces.
      </Text>
      {mergeWorkspacesResponse?.isError ? <Text></Text> : null}
      <Button
        text={
          mergeWorkspacesResponse?.isLoading ? 'Please Wait...' : 'Continue'
        }
        variant="gradient"
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={colors.chineseWhite.primary}
        outerStyle={styles.buttonOuter}
        textStyle={[styles.buttonText]}
        onPress={mergeWorkspacesResponse?.isLoading ? () => {} : onSubmit}
        disabled={mergeWorkspacesResponse?.isLoading}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.white.color,
    // @ts-ignore
    paddingHorizontal: '2rem',
    paddingVertical: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: 500,
    width: 500,
    textAlign: 'center',
    boxShadow: 'rgba(0, 0, 0, 0.05) 0px 0px 20px 20px',
  },
  iconContainer: {
    marginVertical: 15,
  },
  message: {
    display: 'flex',
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    fontSize: 16,
  },
  gst: {
    fontSize: 18,
    fontFamily: fontConfig.default.semiBold.fontFamily,
    fontWeight: fontConfig.default.semiBold.fontWeight,
    marginVertical: 10,
  },
  buttonOuter: {
    width: '100%',
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
    color: colors.white.color,
  },
});
