import { TouchableOpacity, View } from 'react-native';
import { Switch, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { upperCase } from 'lodash';
import { ACTUAL_WIDTH } from '../../constants';
import { ScheduleDateTimePicker } from './schedule-date-time-picker';
import { Strings } from '../../locales';

interface CampaignEditScheduleCardProps {
  onScheduleToggle: () => void;
  isEnabled: boolean;
  schedule: {
    startDate: string | undefined;
    endDate: string | undefined;
    startTime: string;
    endTime: string;
  };
  toggleDateModal: (isVisible: boolean) => void;
  toggleTimeModal: (isVisible: boolean) => void;
  errorMessage: string;
}
export const CampaignEditScheduleCard: React.FC<
  CampaignEditScheduleCardProps
> = ({
  onScheduleToggle,
  isEnabled,
  schedule,
  toggleDateModal,
  toggleTimeModal,
  errorMessage,
}) => {
  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.mT24,
          globalStyles.mB12,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {upperCase(Strings.SCHEDULE)}
      </Text>

      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <TouchableOpacity activeOpacity={0.7} onPress={onScheduleToggle}>
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              isEnabled && globalStyles.mB24,
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {Strings.SCHEDULE_CAMPAIGN}
            </Text>
            <Switch
              value={isEnabled}
              onValueChange={onScheduleToggle}
              defaultStyles={{
                bgColor: colors['lightTheme'].snowColor,
                headColor: colors['lightTheme'].dimGray,
              }}
              activeStyles={{
                bgColor: colors['lightTheme'].limeGreen,
                headColor: colors['lightTheme'].white,
              }}
              containerWidth={32}
            />
          </View>

          {isEnabled && (
            <ScheduleDateTimePicker
              schedule={schedule}
              toggleDateModal={toggleDateModal}
              toggleTimeModal={toggleTimeModal}
              errorMessage={errorMessage}
              dateCompWidth={ACTUAL_WIDTH * 0.5}
              timeCompWidth={ACTUAL_WIDTH * 0.3}
            />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};
