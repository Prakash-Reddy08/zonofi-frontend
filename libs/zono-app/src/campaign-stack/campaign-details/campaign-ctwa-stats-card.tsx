import { CampaignAttemptCustomer } from '@zonofi/seller-rtk-store';
import { View } from 'react-native';
import { Avatar, Text, TouchableEvent } from '../../common';
import { colors, globalStyles } from '../../styles';
import moment from 'moment';
import { ACTUAL_WIDTH } from '../../constants';
import Icon from 'react-native-easy-icon';

interface CampaignCustomersStatsItemProps {
  ctwaData: CampaignAttemptCustomer;
}

export const CampaignCTWAStatsCard: React.FC<
  CampaignCustomersStatsItemProps
> = ({ ctwaData }) => {
  console.log('ctwaData:=-==-<>>>', ctwaData);

  return (
    <TouchableEvent
      style={[
        globalStyles.pH12,
        globalStyles.pV20,
        globalStyles.mB8,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View
          style={[globalStyles.flexRowAlCenter, { width: ACTUAL_WIDTH * 0.45 }]}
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
            name={'chevron-thin-down'}
            color={colors['lightTheme'].jetBlack}
            size={18}
          />
        </View>
      </View>
    </TouchableEvent>
  );
};
