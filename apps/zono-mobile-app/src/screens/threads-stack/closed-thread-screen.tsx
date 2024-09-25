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
  IssueStatus,
  getIssueThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';

export const ClosedThreadScreen: React.FC<
  ThreadsStackNavProps<'ClosedThreadScreen'>
> = ({ navigation }) => {
  const issueThreads = Object.values(useAppSelector(getIssueThreads));
  const closedIssueThreads = React.useMemo(
    () => issueThreads.filter((th) => th?.issueStatus === IssueStatus.CLOSED),
    [issueThreads]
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
