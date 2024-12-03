import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar, Text } from '../common';
import { IssueStatus } from '@zonofi/chats-native';
import {
  IssueStatus as IssueStatusEnum,
  IssueTransactionType,
} from '@zonofi/seller-rtk-store';
import { IssueThreadAvatar } from './issue-thread-avatar';

interface Props {
  channelName: string;
  companyName: string;
  issueStatus: IssueStatusEnum;
  transactionType: IssueTransactionType;
}

export const IssueThreadInfo: React.FC<Props> = ({
  channelName,
  companyName,
  issueStatus,
  transactionType,
}) => {
  return (
    <View
      style={[
        globalStyles.mT12,
        globalStyles.p16,
        globalStyles.flexRowAlCenter,
        globalStyles.gap12,
        globalStyles.borderRd12,
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <IssueThreadAvatar type={transactionType} />
      <View style={[globalStyles.gap4]}>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          {channelName}
        </Text>
        {!!companyName && (
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              {
                color: colors['lightTheme'].textPrimaryGrey,
              },
            ]}
          >
            {`by ${companyName}`}
          </Text>
        )}
        <IssueStatus
          status={issueStatus}
          containerStyle={[
            globalStyles.alignSelfFlexStart,
            globalStyles.pT1,
            globalStyles.pB2,
            globalStyles.pH4,
            globalStyles.borderRd2,
          ]}
          textStyle={[globalStyles.ttHovesMedium10]}
        />
      </View>
    </View>
  );
};
