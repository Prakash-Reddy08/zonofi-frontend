import moment from 'moment';
import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import {
    HeaderWithSub,
    ThreeVerticalSectionsCard,
} from '../bottom-navigation-stack';
import { Text } from '../common';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';

interface AttendanceClockInCardProps {
  showClockinModal: () => void;
}

export const AttendanceClockInCard: React.FC<AttendanceClockInCardProps> = ({
  showClockinModal,
}) => {
  const isClockedin = false;
  const onClockInNOut = () => {
    if (isClockedin) {
      // do nothing
    } else {
      showClockinModal();
    }
  };

  const section = [
    {
      header: Strings.CLOCK_IN,
      sub: '10: 24 AM',
      icon: (
        <Icon
          type="feather"
          name={'arrow-up-right'}
          size={16}
          style={{
            color: colors['lightTheme'].checkGreen,
          }}
        />
      ),
    },
    {
      header: Strings.WORK_HOURS,
      sub: '8h, 19m',
      icon: <SVGS.ClockBlack style={[globalStyles.mR2, globalStyles.mT2]} />,
    },
    {
      header: Strings.CLOCK_OUT,
      sub: '-',
      icon: (
        <Icon
          type="feather"
          name={'arrow-down-left'}
          size={16}
          style={{
            color: colors['lightTheme'].danger,
          }}
        />
      ),
    },
  ];
  return (
    <ThreeVerticalSectionsCard
      containerStyles={[
        globalStyles.mH16,
        globalStyles.mV16,
        {
          borderWidth: 1,
          borderColor: colors['lightTheme'].cloudedPearl,
        },
      ]}
      firstSection={
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
            <SVGS.ClockIn />
            <View>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                  },
                ]}
              >
                {moment().format('DD MMMM')}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {moment().format('dddd')}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={onClockInNOut}
            style={[
              globalStyles.alCentJcCenter,
              globalStyles.borderRd24,
              globalStyles.pV6,
              globalStyles.pH12,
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
        </View>
      }
      secondSection={
        <Divider style={[globalStyles.divider, globalStyles.mV16]} />
      }
      thirdSection={
        <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
          {section.map((item, key) => (
            <HeaderWithSub {...item} key={key} isIcon isIconLeft />
          ))}
        </View>
      }
    />
  );
};
