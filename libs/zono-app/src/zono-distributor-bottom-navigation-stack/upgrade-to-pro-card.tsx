import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';
import { View } from 'react-native';
import { SVGS } from '../assets';
import { Text } from 'react-native';
import { Strings } from '../constants';

interface Props {}

export const UpgradeToProCard: React.FC<Props> = () => {
  return (
    <LinearGradient
      colors={[colors['lightTheme'].lightPink, colors['lightTheme'].roseWood]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[
        globalStyles.mH16,
        globalStyles.mT18,
        globalStyles.borderRd16,
        globalStyles.mB24,
        globalStyles.p2,
      ]}
    >
      <View
        style={[
          globalStyles.p21,
          globalStyles.pH20,
          globalStyles.borderRd16,
          {
            backgroundColor: colors['lightTheme'].lavenderBlush,
          },
        ]}
      >
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posTop38,
            globalStyles.posLeft200,
          ]}
        >
          <SVGS.Crown />
        </View>
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posTop0,
            globalStyles.posRight0,
          ]}
        >
          <SVGS.Zotok />
        </View>
        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold18,
              { color: colors['lightTheme'].eerieBlack },
            ]}
          >
            {Strings.UPGRADE}
          </Text>
          <View style={[globalStyles.flexRow]}>
            <Text
              style={[
                globalStyles.pV4,
                globalStyles.ttHovesDemiBold18,
                { color: colors['lightTheme'].eerieBlack },
              ]}
            >
              {Strings.YOUR_ACCOUNT_TO}
            </Text>
            <Text
              style={[
                globalStyles.pH7,
                globalStyles.pV2,
                globalStyles.borderRd8,
                globalStyles.textAlignCenter,
                globalStyles.mL2,
                globalStyles.ttHovesExtraBold20,
                {
                  backgroundColor: colors['lightTheme'].paleLime,
                  color: colors['lightTheme'].eerieBlack,
                },
              ]}
            >
              {Strings.PRO}
            </Text>
          </View>
        </View>
        <View style={[globalStyles.pT8]}>
          {[
            '+ 25k messages a month',
            '+ Download files enabled',
            '+ Payments & campaign management',
          ].map((text) => (
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.pT2,
                {
                  color: colors['lightTheme'].eerieBlack,
                },
              ]}
            >
              {text}
            </Text>
          ))}
        </View>
      </View>
    </LinearGradient>
  );
};
