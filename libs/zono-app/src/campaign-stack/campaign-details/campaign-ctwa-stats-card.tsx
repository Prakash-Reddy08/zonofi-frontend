import { CampaignAttemptCustomer } from '@zonofi/seller-rtk-store';
import { View } from 'react-native';
import { Avatar, Divider, Text, TouchableEvent } from '../../common';
import { colors, globalStyles } from '../../styles';
import moment from 'moment';
import { ACTUAL_WIDTH } from '../../constants';
import Icon from 'react-native-easy-icon';
import { useState } from 'react';

interface CampaignCustomersStatsItemProps {
  ctwaData: CampaignAttemptCustomer;
}

export const CampaignCTWAStatsCard: React.FC<
  CampaignCustomersStatsItemProps
> = ({ ctwaData }) => {
  console.log('ctwaData=--=-=-=<>>>', ctwaData);
  const [expanded, setExpanded] = useState(false);

  return (
    <View
      style={[
        globalStyles.pH12,
        globalStyles.pV20,
        globalStyles.mB8,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <TouchableEvent onPress={() => setExpanded((prev) => !prev)}>
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View
            style={[
              globalStyles.flexRowAlCenter,
              { width: ACTUAL_WIDTH * 0.45 },
            ]}
          >
            <Avatar
              id={ctwaData?.conversationId}
              title={ctwaData?.customerName}
              styles={{ marginHorizontal: 0 }}
              size={30}
              labelStyles={{ fontSize: 12 }}
            />
            <View style={[globalStyles.mL8, { rowGap: 3 }]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].phantomBlack },
                ]}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {ctwaData?.customerName || '-'}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {ctwaData?.mobileNo ? `+${ctwaData?.mobileNo}` : '-'}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {moment(ctwaData?.addedDate).format('Do MMM, h.mmA')}
              </Text>
            </View>
          </View>

          <View style={[globalStyles.flexRowAlCenter]}>
            {/* <View
            style={[
              globalStyles.flexRowAlCenter,
              { gap: ACTUAL_WIDTH * 0.125, paddingRight: ACTUAL_WIDTH * 0.025 },
            ]}
          >
            {Array.from({ length: 2 }).map((_, index) => (
              <Icon
                key={index}
                type={'feather'}
                name={'check'}
                color={colors['lightTheme'].jetBlack}
                size={16}
              />
                <Icon
                  key={index}
                  type={'octicon'}
                  name={'dash'}
                  color={colors['lightTheme'].jetBlack}
                  size={16}
                />
            ))}
          </View> */}
            <View
              style={[
                globalStyles.mH16,
                globalStyles.width1,
                globalStyles.height50,
                { backgroundColor: colors['lightTheme'].mistGray },
              ]}
            />
            <Icon
              type={'entypo'}
              name={expanded ? 'chevron-thin-up' : 'chevron-thin-down'}
              color={colors['lightTheme'].jetBlack}
              size={18}
            />
          </View>
        </View>
      </TouchableEvent>
      {expanded && (
        <View>
          <Divider
            style={[
              globalStyles.mV12,
              { backgroundColor: colors['lightTheme'].mistGray },
            ]}
          />
          {ctwaData?.results && (
            <View style={[globalStyles.gap4, globalStyles.mB12]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {'Results'}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].ironGray },
                ]}
              >{`${ctwaData?.results} Messaging conversations started`}</Text>
            </View>
          )}

          {ctwaData?.lastMessage && (
            <View style={[globalStyles.gap4]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {'Conversations'}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  {
                    color: colors['lightTheme'].ironGray,
                    borderBottomWidth: 1,
                    borderBottomColor: colors['lightTheme'].ashGray,
                    borderStyle: 'dotted',
                    maxWidth: ACTUAL_WIDTH * 0.8,
                  },
                ]}
                numberOfLines={1}
              >
                {ctwaData?.lastMessage}
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};
