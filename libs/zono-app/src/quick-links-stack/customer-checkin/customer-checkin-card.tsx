import { ChatSVGS } from '@zonofi/chats-common';
import { VisitResponse } from '@zonofi/seller-rtk-store';
import React from 'react';
import { View } from 'react-native';
import { Divider } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ActivityItem } from './activity';
import { CheckinInfo } from './checkin-info';
import { MemberInfo } from './member-info';

interface CustomerCheckinCardProps {
  item: VisitResponse;
}

export const CustomerCheckinCard: React.FC<CustomerCheckinCardProps> = ({
  item,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRow,
        globalStyles.pH16,
        globalStyles.gap8,
        globalStyles.mT16,
      ]}
    >
      <ChatSVGS.MarketInfoIcon />
      <RightSection item={item} />
    </View>
  );
};

const RightSection: React.FC<CustomerCheckinCardProps> = ({ item }) => {
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.pV16,
        globalStyles.borderRd12,
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <MemberInfo
        name={item?.teamMemberDetails?.employeeName || item?.employeeName || ''}
      />
      <Divider style={[globalStyles.divider, globalStyles.mV16]} />
      <View style={[globalStyles.flexRow, globalStyles.gap2]}>
        <ChatSVGS.CheckIn />
        <CheckinInfo
          visitedDateTime={item?.visitedDateTime}
          locationStatus={item?.locationStatus}
        />
      </View>
      {!!item?.activities?.length && (
        <>
          <Divider style={[globalStyles.divider, globalStyles.mV16]} />
          <View style={[globalStyles.flexRow, globalStyles.gap2]}>
            <ChatSVGS.CheckIn />
            <View style={[globalStyles.gap4]}>
              {item?.activities?.map((activity, index) => (
                <ActivityItem activity={activity} key={index} />
              ))}
            </View>
          </View>
        </>
      )}
    </View>
  );
};
