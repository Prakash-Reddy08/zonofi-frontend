import { TouchableOpacity, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { Pressable } from 'react-native';
import { SVGS } from '../assets';
import { Text } from '../common';
import moment from 'moment';
import { Strings, ZONOAPPROUTES } from '../constants';
import { useNavigation } from '@react-navigation/native';

interface SalesClockInCardProps {
  showClockinModal: () => void;
}

export const SalesClockInCard: React.FC<SalesClockInCardProps> = ({
  showClockinModal,
}) => {
  const navigation = useNavigation();
  const isClockedin = false;
  const onCardPress = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.ATTENDANCE_SCREEN,
    });
  };
  const onClockInNOut = () => {
    if (isClockedin) {
      // do nothing
    } else {
      showClockinModal();
    }
  };

  return (
    <View>
      <Divider style={[globalStyles.divider, globalStyles.mB12]} />
      <Pressable
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH16]}
        onPress={onCardPress}
      >
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
          <SVGS.ClockIn />
          <View style={[globalStyles.flexRow]}>
            <View>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  {
                    color: colors['lightTheme'].tertiaryTextBlack,
                  },
                ]}
              >
                {moment().format('DD MMM')}
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].textPrimaryGrey,
                    },
                  ]}
                >
                  {' '}
                  {moment().format('dddd')}
                </Text>
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  {
                    color: colors['lightTheme'].tertiaryTextBlack,
                  },
                ]}
              >
                0.05h / 8h
              </Text>
            </View>
            <SVGS.ArrowRightXS style={[globalStyles.mT2]} />
          </View>
        </View>
        <TouchableOpacity
          onPress={onClockInNOut}
          style={[
            globalStyles.alCentJcCenter,
            globalStyles.borderRd24,
            globalStyles.pV12,
            globalStyles.pH18,
            {
              backgroundColor: colors['lightTheme'].black,
            },
          ]}
        >
          <Text
            style={[
              globalStyles.textAlignCenter,
              globalStyles.ttHovesDemiBold14,
              {
                color: colors['lightTheme'].white,
              },
            ]}
          >
            {isClockedin ? Strings.CLOCK_OUT : Strings.CLOCK_IN}
          </Text>
        </TouchableOpacity>
      </Pressable>
    </View>
  );
};
