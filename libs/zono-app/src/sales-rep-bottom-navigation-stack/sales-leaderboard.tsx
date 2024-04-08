import React from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { SalesChartHeader } from './sales-chart-header';
import moment from 'moment';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { getCalculatedAmount, getFormattedAmount } from '../helpers';
import { Avatar } from '../common';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';

interface Props {}

export const SalesLeaderBoard: React.FC<Props> = () => {
  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().startOf('day').toString(),
    endDate: moment().endOf('day').toString(),
  });

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  const salesboardData = [
    {
      name: 'Vijay Sharan',
      value: getCalculatedAmount('656000'),
      position: 1,
    },
    {
      name: 'Abhay Khanna',
      value: getCalculatedAmount('594000'),
      position: 2,
    },
    {
      name: 'Bablu Mehta',
      value: getCalculatedAmount('576000'),
      position: 3,
    },
    {
      name: 'Dinesh Goyal',
      value: getCalculatedAmount('238000'),
      position: 12,
    },
  ];

  return (
    <View>
      <View
        style={[
          globalStyles.p16,
          globalStyles.gap24,
          globalStyles.topBorderR16,
          { backgroundColor: colors['lightTheme'].frenchPassBlue },
        ]}
      >
        <SalesChartHeader
          headerText={Strings.SALES_LEADERBOARD}
          datePicker={{
            openDateRange,
            startDate: dateRange.startDate,
            endDate: dateRange.endDate,
            onConfirm,
            onDismiss,
          }}
        />
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          {salesboardData.slice(0, 3).map((data, index) => (
            <View key={index} style={[globalStyles.gap24]}>
              <Avatar
                title={data.name}
                size={54}
                styles={[{ borderWidth: 2, borderColor: '#FFD25F' }]}
              />
              <StarView
                style={[globalStyles.posAbsolute, { top: 40, left: 16 }]}
                value={data.position}
              />
              <View style={[globalStyles.alignItemsCenter]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].primaryTextBlack },
                  ]}
                >
                  {data.name}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold12,
                    { color: colors['lightTheme'].tertiaryTextBlack },
                  ]}
                >
                  {data.value}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH16,
          globalStyles.pV12,
          globalStyles.bottomBorderR16,
          { backgroundColor: '#00445D' },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap8]}>
          <StarView value={salesboardData[3].position} />
          <Avatar title={salesboardData[3].name} />
          <View style={[globalStyles.gap4]}>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].white },
              ]}
            >
              {salesboardData[3].name}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].white },
              ]}
            >
              {salesboardData[3].value}
            </Text>
          </View>
        </View>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap6]}>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].orange },
            ]}
          >
            {Strings.VIEW_ALL}
          </Text>
          <Icon
            type={'antdesign'}
            name={'right'}
            color={colors['lightTheme'].orange}
            size={18}
          />
        </View>
      </View>
    </View>
  );
};

interface StarViewProps {
  value: number;
  style?: StyleProp<ViewStyle>;
}

const StarView: React.FC<StarViewProps> = ({ value, style = {} }) => {
  const getStar = () => {
    if (value === 1) return <SVGS.Star1 />;
    if (value === 2) return <SVGS.Star2 />;
    if (value === 3) return <SVGS.Star3 />;
    return (
      <View>
        <SVGS.StarBlank />
        <Text
          style={[
            globalStyles.ttHovesDemiBold12,
            globalStyles.posAbsolute,
            globalStyles.alignSelfCenter,
            { color: colors['lightTheme'].primaryTextBlack, top: '20%' },
          ]}
        >
          {value}
        </Text>
      </View>
    );
  };
  return <View style={[style]}>{getStar()}</View>;
};
