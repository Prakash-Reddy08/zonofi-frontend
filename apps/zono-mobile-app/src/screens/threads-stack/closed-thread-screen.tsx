import React from 'react';
import { ThreadsStackNavProps } from '@zonofi/zono-app';
import { View } from 'react-native';
import {
  Strings,
  ThreadsList,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  useAppSelector,
  getClosedIssueThreads,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';

export const ClosedThreadScreen: React.FC<
  ThreadsStackNavProps<'ClosedThreadScreen'>
> = ({ navigation }) => {
  const closedIssueThreads = Object.values(
    useAppSelector(getClosedIssueThreads)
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
      <ThreadsList
        data={closedIssueThreads}
        type={'issuethread'}
        isLoading={false}
      />
    </View>
  );
};
