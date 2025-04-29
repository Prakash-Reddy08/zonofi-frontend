import React from 'react';
import {
  ScreenWrapper,
  ThreadsScreenTabs,
  ThreadsStackNavProps,
} from '@zonofi/zono-app';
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
  MobileSiftScreen,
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
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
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
        type={ThreadsScreenTabs.Issues}
        onActiveCheckIn={() => {}}
        currentTab={ThreadsScreenTabs.Issues}
        screen={MobileSiftScreen.ISSUE_THREADS}
        isArchive={true}
      />
    </ScreenWrapper>
  );
};
