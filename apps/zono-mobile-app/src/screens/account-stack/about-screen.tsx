import {
  AppName,
  PoweredBy,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  Linking,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AccountStackNavProps } from '../../navigation';
import UltimateConfig from 'react-native-ultimate-config';

export const AboutScreen: React.FC<AccountStackNavProps<'AboutScreen'>> = ({
  navigation,
}) => {
  const legalOptions = [
    {
      text: Strings.TERMS_AND_CONDITIONS,
      onPress: () => {
        if (UltimateConfig.APP === AppName.PHARMCONNECT) {
          navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
            screen: ZONOAPPROUTES.TERMS_AND_POLICIES_SCREEN,
            params: { variant: Strings.T_AND_C },
          });
        } else {
          Linking.openURL(Strings.ZONO_T_N_C_LINK);
        }
      },
    },
    {
      text: Strings.PRIVACY_POLICY,
      onPress: () => {
        if (UltimateConfig.APP === AppName.PHARMCONNECT) {
          navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
            screen: ZONOAPPROUTES.TERMS_AND_POLICIES_SCREEN,
            params: { variant: Strings.PRIVACY_AND_POLICIES },
          });
        } else {
          Linking.openURL(Strings.ZONO_PRIV_N_POL_LINK);
        }
      },
    },
  ];

  const allRightsReserved = [
    UltimateConfig.APP === AppName.PHARMCONNECT
      ? Strings.PHARM_TECH_PVT_LTD
      : Strings.ZONO_DIGITAL_PVT_LTD,
    Strings.RIGHTS_RESERVED,
  ].map((text) => (
    <Text
      style={[
        globalStyles.poppinRegular12,
        { color: colors['lightTheme'].spanishGray },
      ]}
    >
      {text}
    </Text>
  ));

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        globalStyles.flexColJcSpaceBetn,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      <View>
        <View
          style={[
            globalStyles.mV12,
            globalStyles.p16,
            globalStyles.mH16,
            globalStyles.borderRd8,
            globalStyles.shadowLight,
            globalStyles.flexColAlCenterJcCenter,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <SVGS.LogoWithName height={69} width={161} />
          {UltimateConfig.APP === AppName.PHARMCONNECT && <PoweredBy />}

          {UltimateConfig.APP === AppName.ZONO_DIGITAL && (
            <Text
              style={[
                globalStyles.mT20,
                globalStyles.justifyContentCenter,
                globalStyles.poppinRegular12,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.ZONO_ABOUT_SECTION_TEXT}
            </Text>
          )}
        </View>

        <View
          style={[
            globalStyles.p16,
            globalStyles.mH16,
            globalStyles.borderRd8,
            globalStyles.shadowLight,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <Text
            style={[
              globalStyles.poppinMedium12,
              globalStyles.m16,
              { color: colors['lightTheme'].lightBlack },
            ]}
          >
            {Strings.LEGAL}
          </Text>
          {legalOptions.map((option, index) => (
            <TouchableOpacity
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.p16,
                legalOptions.length - 1 === index &&
                  globalStyles.borderSolidTopWidth1Grey,
              ]}
              onPress={option.onPress}
            >
              <Text
                style={[
                  globalStyles.poppinMedium16,
                  { color: colors['lightTheme'].lightBlack },
                ]}
              >
                {option.text}
              </Text>
              <SVGS.ArrowDiagonalUp />
            </TouchableOpacity>
          ))}
        </View>
      </View>
      {UltimateConfig.APP === AppName.PHARMCONNECT ? (
        <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.mB16]}>
          {allRightsReserved}
        </View>
      ) : (
        <View
          style={[
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.mB16,
            globalStyles.pH20,
          ]}
        >
          <View style={[globalStyles.flexColAlCenterJcCenter]}>
            {allRightsReserved}
          </View>
          <PoweredBy containerStyle={[globalStyles.flexColumnAlCenter]} />
        </View>
      )}
    </SafeAreaView>
  );
};
