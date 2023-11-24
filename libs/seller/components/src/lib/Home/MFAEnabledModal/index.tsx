import React, { useContext } from 'react';
import { Button, Modal, Strings, ThemeContext, colors } from '@zonofi/shared';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import { PNGS } from '../../Assets';

export interface MFAEnabledModalProps {
  showMFAModal: boolean;
  onClose: () => void;
}

export const MFAEnabledModal: React.FC<MFAEnabledModalProps> = ({
  showMFAModal,
  onClose,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const connectedPOD = useGetConnectedPOD();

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
          <img src={PNGS.MFAEnabled} style={styles.img} />
          <Text style={[styles.title, { ...theme.fontConfig.bold }]}>
            {Strings.PRINCIPAL_MFA_ENABLED.replace('X', 'Sun Pharma')}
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
            variant="gradient"
            text={'Enable 2-Step Authentication'}
            onPress={() => {}}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              styles.buttonText,
              {
                ...theme.fontConfig.bold,
                color: colors.white.color,
              },
            ]}
          />
        </View>
      </View>
    );
  };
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
    marginVertical: '2rem',
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    width: '100%',
    maxWidth: 180,
    height: 'auto',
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
