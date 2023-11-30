import {
  PoweredBy,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { AccountStackNavProps } from '../../navigation';

export const AboutScreen: React.FC<AccountStackNavProps<'AboutScreen'>> = ({
  navigation,
}) => {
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
            globalStyles.flexColAlCenterJcCenter,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <SVGS.PharmConnectLogoWithName height={69} width={161} />
          <PoweredBy />
        </View>

        <View
          style={[
            globalStyles.p16,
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
          <TouchableOpacity
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.p16]}
            onPress={() => {
              navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
                screen: ZONOAPPROUTES.TERMS_AND_CONDITIONS_SCREEN,
              });
            }}
          >
            <Text
              style={[
                globalStyles.poppinMedium16,
                { color: colors['lightTheme'].lightBlack },
              ]}
            >
              {Strings.TERMS_AND_CONDITIONS}
            </Text>
            <SVGS.ArrowDiagonalUp />
          </TouchableOpacity>
          <TouchableOpacity
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.p16]}
            onPress={() => {
              navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
                screen: ZONOAPPROUTES.PRIVACY_POLICY_SCREEN,
              });
            }}
          >
            <Text
              style={[
                globalStyles.poppinMedium16,
                { color: colors['lightTheme'].lightBlack },
              ]}
            >
              {Strings.PRIVACY_POLICY}
            </Text>
            <SVGS.ArrowDiagonalUp />
          </TouchableOpacity>
        </View>
      </View>
      <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.mB16]}>
        <Text
          style={[
            globalStyles.poppinRegular12,
            { color: colors['lightTheme'].spanishGray },
          ]}
        >
          {Strings.PHARM_TECH_PVT_LTD}
        </Text>
        <Text
          style={[
            globalStyles.poppinRegular12,
            { color: colors['lightTheme'].spanishGray },
          ]}
        >
          {Strings.RIGHTS_RESERVED}
        </Text>
      </View>
    </SafeAreaView>
  );
};
