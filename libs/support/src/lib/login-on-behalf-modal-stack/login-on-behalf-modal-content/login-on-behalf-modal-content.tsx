import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  Avatar,
  AvatarName,
  Button,
  colors,
  Environment,
  fontConfig,
  getConfigValue,
  SHARED_SVGS,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { dummyData } from './../../support-customers-stack/support-customers-list/dummyData';
import { default as profilePic } from './../../support-customers-stack/support-customers-list/company-images/1.png';
import { WorkspaceRoleEntry } from '@zonofi/seller-rtk-store';

interface Props {
  onConfirm: () => void;
  selectedUserData: WorkspaceRoleEntry;
}

export const LoginOnBehalfContent: React.FC<Props> = ({
  onConfirm,
  selectedUserData,
}) => {
  const { theme } = useContext(ThemeContext);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <View style={styles.center}>
          {/* <img src={Z_SVGS.PharmarackVertical} /> */}
          <img
            src={isPharmConnect ? SHARED_SVGS.brandLogo : Z_SVGS.ZonoLogo}
            style={{
              ...styles.brandLogo,
              width: isPharmConnect ? '15vw' : '8vw',
            }}
            alt="logo"
          />
          <Text style={styles.regular16}>
            Confirm before you are logging on behalf of different user
          </Text>
        </View>
        <View style={styles.center}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              paddingBottom: 5,
              paddingTop: 5,
              marginLeft: '10px',
              justifyContent: 'center',
            }}
          >
            <span style={{ textDecoration: 'none', marginRight: 12 }}>
              <Avatar
                title={selectedUserData?.workspace?.spaceName}
                cfa={true}
                profileUrl={null}
                size={48}
              />
            </span>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 24,
                  whiteSpace: 'nowrap',
                  textDecoration: 'underline',
                  color: theme.table.underline,
                }}
              >
                {selectedUserData?.workspace?.spaceName}
              </span>
            </div>
          </div>
        </View>
      </View>
      <Button
        variant={'gradient'}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={colors.chineseWhite.primary}
        text={'Switch Account'}
        outerStyle={styles.buttonContainer}
        textStyle={[
          styles.buttonText,
          {
            color: colors.white.color,
          },
        ]}
        onPress={() => onConfirm()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(5),
    backgroundColor: colors.white.color,
    alignSelf: 'center',
    borderRadius: 22,
  },
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
  center: { alignItems: 'center', textAlign: 'left', paddingVertical: hp(1.5) },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 16,
  },
  regular16: {
    fontSize: 16,
    lineHeight: 21,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
    paddingVertical: hp(1),
    textAlign: 'center',
    marginTop: 10,
  },
  bold20: {
    fontSize: 20,
    lineHeight: 26,
    ...fontConfig.default.segoeBold,
    color: colors.eerieBlack.teritiary,
  },
  regular12: {
    fontSize: 12,
    lineHeight: 16,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  error: {
    fontSize: 14,
    color: colors.venetianRed.color,
    ...fontConfig.default.segoeBold,
    textAlign: 'center',
    lineHeight: 16,
    paddingVertical: hp(1),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  buttonContainer: {
    paddingTop: hp(2),
  },
  brandLogo: {
    // maxWidth: 180,
    height: 'auto',
    //@ts-ignore
    width: '15vw',
  },
});
