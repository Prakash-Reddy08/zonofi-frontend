import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Avatar, Text } from '../../common';
import { CampaignCustomerWithStat } from '../../types';
import { Strings } from '../../locales';
import { SVGS } from '../../assets';
import Icon from 'react-native-easy-icon';

interface CampaignCustomersStatsItemProps {
  customer: CampaignCustomerWithStat;
}

const statsHeader = [
  {
    key: 'sent',
    color: colors['lightTheme'].brandiesBlue,
    label: Strings.SENT,
  },
  {
    key: 'impression',
    color: colors['lightTheme'].dodgerBlue,
    label: Strings.IMPRESSION,
  },
  {
    key: 'engaged',
    color: colors['lightTheme'].lightPurple,
    label: Strings.ENGAGED,
  },
  {
    key: 'ordered',
    color: colors['lightTheme'].checkGreen,
    label: Strings.ORDERED,
  },
];

export const CampaignCustomersStatsItem: React.FC<
  CampaignCustomersStatsItemProps
> = ({ customer }) => {
  return (
    <View
      style={[
        globalStyles.p12,
        globalStyles.mB8,
        globalStyles.borderRd8,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
        <Avatar
          id={customer.id}
          title={customer.customerInfo.name}
          styles={{ marginHorizontal: 0 }}
          size={30}
          labelStyles={{ fontSize: 12 }}
        />

        {/* Text container */}
        <View style={[globalStyles.flex1]}>
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              { color: colors['lightTheme'].phantomBlack },
            ]}
            numberOfLines={1}
          >
            {customer.customerInfo?.name}
          </Text>

          <View
            style={[globalStyles.flexRowAlCenter, globalStyles.flexShrink1]}
          >
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].dimGray },
              ]}
            >
              {customer.customerInfo?.firmName}
            </Text>

            {customer.customerInfo?.code && (
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {` ${Strings.DOT_SEPERATOR_M} ${customer.customerInfo.code}`}
              </Text>
            )}
          </View>
        </View>
      </View>

      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT10]}
      >
        {statsHeader.map((stat) => {
          const statData = customer.stats.find((s) => s.key === stat.key);
          const isTrue = statData?.value === true;

          return (
            <View key={stat.key} style={[globalStyles.flexRowAlCenter]}>
              {isTrue ? (
                <SVGS.TickBlack width={20} height={20} />
              ) : (
                <Icon
                  type={'octicon'}
                  name={'dash'}
                  color={colors['lightTheme'].dimGray}
                  style={[globalStyles.mH6]}
                />
              )}
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  { color: isTrue ? stat.color : colors['lightTheme'].dimGray },
                ]}
              >
                {stat.label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};
