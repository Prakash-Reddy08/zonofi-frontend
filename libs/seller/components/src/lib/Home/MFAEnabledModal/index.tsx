import React, { useContext, useEffect } from 'react';
import {
  Button,
  ErrorVariants,
  Modal,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import { PNGS } from '../../Assets';
import {
  ConfigModule,
  Hierarchy,
  dispatch,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useCreateConfigSettingsMutation,
} from '@zonofi/seller-rtk-store';

export interface MFAEnabledModalProps {
  showMFAModal: boolean;
  onClose: () => void;
  onEnableMFASuccess: () => void;
  selectedInviteeName: string;
}

export const MFAEnabledModal: React.FC<MFAEnabledModalProps> = ({
  showMFAModal,
  onClose,
  onEnableMFASuccess,
  selectedInviteeName,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const connectedPOD = useGetConnectedPOD();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [enableMfaAPI, enableMfaAPIResponse] =
    useCreateConfigSettingsMutation();

  const enableMFA = () => {
    enableMfaAPI({
      config: {
        MFA_workspace: true,
      },
      module: ConfigModule.MFA,
      hierarchy: Hierarchy.WORKSPACE,
      workspaceId: workspaceId,
    });
  };

  const MFAEnabledDetails = () => {
    return (
      <View style={styles.root}>
        <View style={styles.logos}>
          <Image
            source={{
              uri:
                connectedPOD.pod === 'pharmConnect'
                  ? SVGS.PharmConnectIcon
                  : '',
            }}
            style={[
              {
                borderColor: colors.chineseWhite.opacity40,
                height: 'auto',
                width: '100%',
                minHeight: 50,
                maxWidth: 100,
              },
            ]}
          />
        </View>
        <View style={styles.container}>
          <img
            src={PNGS.MFAEnabled}
            // @ts-ignore
            style={styles.img}
          />
          <Text style={[styles.title, { ...theme.fontConfig.bold }]}>
            {Strings.PRINCIPAL_MFA_ENABLED.replace('X', selectedInviteeName)}
          </Text>
          <Text
            style={[
              styles.details,
              { ...theme.fontConfig.regular, color: colors.gray.color },
            ]}
          >
            {Strings.PRINCIPAL_MFA_ENABLED_DESCRIPTION}
          </Text>
        </View>
        <View style={styles.button}>
          <Button
            variant={enableMfaAPIResponse?.isLoading ? 'plain' : 'gradient'}
            disabled={enableMfaAPIResponse?.isLoading}
            plainColor={colors.chineseWhite.primary}
            text={
              enableMfaAPIResponse?.isLoading
                ? 'Enabling MFA...'
                : 'Enable 2-Step Authentication'
            }
            onPress={enableMFA}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              styles.buttonText,
              {
                ...theme.fontConfig.bold,
                color: enableMfaAPIResponse?.isLoading
                  ? colors.gray.primary
                  : colors.white.color,
              },
            ]}
          />
        </View>
      </View>
    );
  };

  useEffect(() => {
    if (enableMfaAPIResponse?.isSuccess) {
      onEnableMFASuccess();
    } else if (enableMfaAPIResponse?.isError && enableMfaAPIResponse?.error) {
      dispatch(
        showToast({
          message:
            (enableMfaAPIResponse?.error as any)?.data?.message ||
            'Something went wrong!',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [enableMfaAPIResponse]);

  return (
    <Modal
      open={showMFAModal}
      onClickClose={onClose}
      modalContent={<MFAEnabledDetails />}
      customModalStyle={{
        width: '30%',
        paddingVertical: 45,
        paddingHorizontal: 60,
        borderRadius: 30,
      }}
      customModalCloseButtonStyle={{
        color: '#9295A5',
      }}
    />
  );
};

export default MFAEnabledModal;

const styles = StyleSheet.create({
  root: {
    overflow: 'hidden',
  },
  logos: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    // @ts-ignore
    marginVertical: '2rem',
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    width: '100%',
    maxWidth: 180,
    height: 'auto',
    // @ts-ignore
    marginBottom: '2rem',
  },
  title: {
    fontSize: 24,
    marginBottom: 15,
  },
  details: {
    fontSize: 15,
  },
  button: {
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
  },
});
