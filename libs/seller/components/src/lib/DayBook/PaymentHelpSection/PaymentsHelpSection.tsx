import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  Environment,
  ThemeContext,
  colors,
  getConfigValue,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { Button } from 'react-native-paper';
export const PaymentsHelpSection = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.headerText,
          {
            color: theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          },
        ]}
      >
        Easiest way to collect, track, and reconcile payments
      </Text>
      <Text
        style={[
          styles.descriptionText,
          {
            color: theme.enableEdit ? theme.text.primary : '#808285',
            fontFamily: theme.fontConfig.regular.fontFamily,
          },
        ]}
      >
        PharmConnect Payments comprehensive toolset streamlines digital payment
        collections, tracking, and reconciling. Timely reminders, payment links,
        and enticing incentives keep your customers happy!
      </Text>

      <View style={styles.buttonContainer}>
        <View style={styles.flexRow}>
          <TouchableOpacity style={styles.button}>
            <Image source={{ uri: Z_SVGS.Payments }} style={styles.iconStyle} />
            <Text
              style={[
                styles.buttonText,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
            >
              Send payment links and reminders
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button}>
            <Image
              source={{ uri: Z_SVGS.Collections }}
              style={styles.iconStyle}
            />
            <Text
              style={[
                styles.buttonText,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
            >
              Collect payments digitally
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.flexRow}>
          <TouchableOpacity style={styles.button}>
            <Image
              source={{ uri: Z_SVGS.Reconciles }}
              style={styles.iconStyle}
            />
            <Text
              style={[
                styles.buttonText,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
            >
              Reconcile automatically
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button}>
            <Image source={{ uri: Z_SVGS.Reward }} style={styles.iconStyle} />
            <Text
              style={[
                styles.buttonText,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
            >
              Rewards
            </Text>
          </TouchableOpacity>
        </View>
        <Text
          style={[
            {
              color: colors.zonoRed.color1,
              letterSpacing: 0,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'center',
              marginTop: 20,
            },
          ]}
        >
          Coming Soon...!
        </Text>
      </View>
      <TouchableOpacity>
        <LinearGradient
          colors={
            isPharmConnect
              ? Object.values(theme.gradientButton)
              : [colors.grey.color, colors.grey.color]
          }
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.getStartedButton}
        >
          <Button
            uppercase={false}
            style={[styles.submitButton]}
            disabled={!isPharmConnect}
            onPress={() => {}}
          >
            <Text
              style={[
                {
                  color: colors.white.color,
                  letterSpacing: 0,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                },
              ]}
            >
              Get Started
            </Text>
          </Button>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 20,
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 14,
    marginBottom: 20,
    maxWidth: 484,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'column',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  button: {
    padding: 15,
    borderRadius: 8,
    borderColor: '#DFE0E0',
    borderStyle: 'solid',
    borderWidth: 1,
    marginBottom: 10,
    alignItems: 'center',
    width: 200,
    height: 121,
    marginRight: 10,
  },
  submitButton: {
    width: '100%',
    height: 56,
    borderRadius: 8,
    justifyContent: 'center',
  },
  buttonText: {
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center',
  },
  getStartedButton: {
    width: 320,
    height: 56,
    borderRadius: 6,
    marginTop: 30,
  },
  getStartedText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  iconStyle: {
    width: 40,
    height: 40,
  },
});
