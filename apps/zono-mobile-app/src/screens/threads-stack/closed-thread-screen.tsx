import React from 'react';
import { ThreadsStackNavProps } from '../../navigation';
import { View } from 'react-native';
import {
  Strings,
  ThreadsList,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  ChannelTypeEnum,
  IssueStatus,
  getAllThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';

export const ClosedThreadScreen: React.FC<
  ThreadsStackNavProps<'ClosedThreadScreen'>
> = ({ navigation }) => {
  const allThreads = Object.values(useAppSelector(getAllThreads));
  const closedIssueThreads = React.useMemo(
    () =>
      allThreads.filter(
        (th) =>
          ([ChannelTypeEnum.ISSUETHREAD] as string[]).includes(th.type) &&
          th?.issueStatus === IssueStatus.CLOSED
      ),
    [allThreads]
  );
  const onGoBack = () => {
    navigation.goBack();
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
      ]}
    >
      <TopHeader
        headerText={Strings.X_THREADS.replace('X', 'Closed')}
        subHeaderText={`${closedIssueThreads.length || 0} ${
          Strings.ISSUE_CLOSED
        }`}
        onGoBack={onGoBack}
      />
      <Divider style={globalStyles.divider} />
      <ThreadsList threads={closedIssueThreads} />
    </View>
  );
};
