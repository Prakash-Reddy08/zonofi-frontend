import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Switch } from 'react-native-paper';
import React from 'react';
import { Text } from '../common';

interface ChartHeaderProps {
  headerText: string;
  label1?: string;
  label2?: string;
  dateRange?: string;
}

export const ChartHeader: React.FC<ChartHeaderProps> = ({
  headerText,
  label1,
  label2,
  dateRange = 'Jan 2024 - June 2024',
}) => {
  const [valueChange, setValueChange] = React.useState(true);
  return (
    <View style={{ backgroundColor: colors['lightTheme'].white }}>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.p12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].black },
            ]}
          >
            {headerText}
          </Text>
          <View style={[globalStyles.flexRowAlCenter]}>
            <Icon
              type="ionicon"
              name="calendar-outline"
              color="#626F86"
              size={15}
            />
            <View style={[globalStyles.flexColumn, globalStyles.mL8]}>
              <Text
                style={[globalStyles.ttHovesMedium10, { color: '#626F86' }]}
              >
                {dateRange}
              </Text>
            </View>
          </View>
        </View>

        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              globalStyles.mR8,
              { color: colors['lightTheme'].grey75Opacity },
            ]}
          >
            {'Value'}
          </Text>
          <Switch
            trackColor={{
              false: colors['lightTheme'].grey,
              true: colors['lightTheme'].crayolaBlue,
            }}
            thumbColor={colors['lightTheme'].white}
            onValueChange={(value) => {
              // allSelectionHandler(value);
              // setIsSwitchOn(value);
              setValueChange(value);
            }}
            value={valueChange}
          />
        </View>
      </View>

      {/* {label1 && label2 && (
        <View
          style={[
            globalStyles.flexRow,
            globalStyles.pH12,
            globalStyles.gap6,
            globalStyles.pB12,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesRegular10,
              { color: colors['lightTheme'].vividCerulean },
            ]}
          >
            {label1}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular10,
              { color: colors['lightTheme'].grey75Opacity },
            ]}
          >
            {label2}
          </Text>
        </View>
      )} */}
    </View>
  );
};
