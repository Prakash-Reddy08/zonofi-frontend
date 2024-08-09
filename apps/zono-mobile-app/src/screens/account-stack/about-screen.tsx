import {
  AppName,
  PoweredBy,
  SVGS,
  Strings,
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
        Linking.openURL(Strings.ZONO_T_N_C_LINK);
      },
    },
    {
      text: Strings.PRIVACY_POLICY,
      onPress: () => {
        Linking.openURL(Strings.ZONO_PRIV_N_POL_LINK);
      },
    },
  ];

  const allRightsReserved = [Strings.ZOTOK_2023, Strings.RIGHTS_RESERVED].map(
    (text) => (
      <Text
        style={[
          globalStyles.poppinRegular12,
          { color: colors['lightTheme'].spanishGray },
        ]}
      >
        {text}
      </Text>
    )
  );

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
          <Text
            style={[
              globalStyles.mT20,
              globalStyles.justifyContentCenter,
              globalStyles.poppinRegular12,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.ZOTOK_ABOUT_SECTION_TEXT}
          </Text>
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
