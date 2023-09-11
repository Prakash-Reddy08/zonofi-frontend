import { Button, Strings, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text } from 'react-native';
import { StyleSheet, View } from 'react-native';

export interface InviteDetailsProps {}

export const InviteDetails: React.FC<InviteDetailsProps> = ({}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const renderItem = (heading: string, info: string, width: string) => {
    return (
      <View style={[styles.detailsItem, { width: width }]}>
        <Text
          style={[
            styles.detailsHeading,
            { color: colors.eerieBlack.opacity40 },
            { ...theme.fontConfig.bold },
          ]}
        >
          {heading}
        </Text>
        <Text style={[styles.detailsInfo, { ...theme.fontConfig.regular }]}>
          {info}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.root}>
      <View style={styles.logos}></View>
      <View style={styles.message}>
        <Text style={[styles.messageTitle, { ...theme.fontConfig.bold }]}>
          Accept Invite
        </Text>
        <Text style={[styles.messageDesc, { ...theme.fontConfig.regular }]}>
          <Text>
            Hello, You are invited by{' '}
            <Text style={{ ...theme.fontConfig.semiBold }}>
              Abbott Laboratorie
            </Text>{' '}
            to be part of{' '}
            <Text style={{ ...theme.fontConfig.semiBold }}>
              PharmConnect 2.0
            </Text>{' '}
            Digital Supply Chain Network.
          </Text>
        </Text>
      </View>
      <View style={styles.details}>
        <View style={styles.detailsRow}>
          {renderItem('Customer Code', 'GOXMUD0M5A', '48%')}
          {renderItem('GST Number', '22AAAAA0000A1Z5', '48%')}
        </View>
        <View style={styles.detailsRow}>
          {renderItem(
            'Firm Name',
            'Varun Agencies Lifesciences Pvt. Ltd',
            '100%'
          )}
        </View>
        <View style={styles.detailsRow}>
          {renderItem('Mobile Number', '+91 99999 99932', '48%')}
          {renderItem('Email Id', 'arun.m@gmail.com', '48%')}
        </View>
        <Text style={[{ ...theme.fontConfig.light }]}>
          {Strings.ACCEPT_TEAM_INVITE_NOTE}
        </Text>
      </View>
      <View style={styles.button}>
        <Button
          variant="gradient"
          text="I Accept"
          onPress={() => {}}
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            {
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: colors.white.color,
            },
          ]}
          outerStyle={styles.buttonOuter}
        />
        <Text style={[{ color: colors.gray.primary }]}>
          {Strings.AGREE_T_AND_C}
          <Text>Terms & Conditions</Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {},
  logos: {},
  message: {},
  messageTitle: {
    fontSize: 20,
    marginBottom: 10,
  },
  messageDesc: {
    fontSize: 14,
  },
  details: {
    marginVertical: 45,
    alignItems: 'flex-start',
  },
  detailsRow: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: '2rem',
  },
  detailsItem: {
    alignItems: 'flex-start',
  },
  detailsHeading: {
    fontSize: 12,
  },
  detailsInfo: {
    fontSize: 16,
  },
  button: {
    justifyContent: 'center',
  },
  buttonOuter: {
    marginBottom: 10,
  },
});
