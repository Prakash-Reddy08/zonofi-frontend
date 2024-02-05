import React, { useState } from 'react';
import {
  ListingPageBaseLayout,
  globalStyles,
  ThemeContext,
  ChannelDetailsTabs,
  Theme,
} from '@zonofi/shared';
import { Conversation } from '../../conversation/conversation';
import { ThreadsListLeftContainer } from '../threads-list-left-container';
import { ChannelDetailsDrawer } from '@zonofi/comms-channels-stack';
import {
  getCurrentThreadId,
  getIsCreateNewThread,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CreateThreadPanel } from '../create-thread-panel/create-thread-panel';

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  main: {
    ...globalStyles.displayFlex,
    ...globalStyles.flexRow,
    height: '100%',
    width: '100%',
  },
  container: {
    ...globalStyles.flex22Percent,
    ...globalStyles.displayFlex,
    ...globalStyles.flexRow,
    ...globalStyles.flex1,
    ...globalStyles.mB8,
    ...globalStyles.height100,
    minHeight: '86.5vh',
    overflow: 'auto',
    maxWidth: '110vw',
  },
  leftSection: {
    ...globalStyles.height100,
    ...globalStyles.displayFlex,
    ...globalStyles.flexColumn,
    ...globalStyles.flexColJcSpaceBetn,
    width: 260,
    minHeight: '86.5vh',
    borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
  },
  rightSection: {
    width: '88%',
    overflow: 'hidden',
    ...globalStyles.displayFlex,
    ...globalStyles.alignSelfStretch,
    ...globalStyles.flex1,
    ...globalStyles.flexColumn,
  }
});

export const ThreadsListScreen: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const threadId = useAppSelector(getCurrentThreadId);
  const [detailsDrawerSelectedTab, setDetailsDrawerSelectedTab] =
    useState<ChannelDetailsTabs>(ChannelDetailsTabs.ABOUT);
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);

  const openChannelDetails = (selectedTab: ChannelDetailsTabs) => {
    setDetailsDrawerState(true);
    setDetailsDrawerSelectedTab(selectedTab);
  };

  const isCreateNewThread = useAppSelector(getIsCreateNewThread);

  return (
    <ListingPageBaseLayout
      colors={Object.values([
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ])}
    >
      <main style={styles.main}>
        <div style={styles.container}>
          <section style={styles.leftSection}>
            <ThreadsListLeftContainer />
          </section>
          <section style={styles.rightSection}>
            {isCreateNewThread ? (
              <CreateThreadPanel />
            ) : (
              <Conversation
                isThread={true}
                openDetailsDrawer={openChannelDetails}
                currentChannelId={threadId}
                canType={true}
              />
            )}
          </section>
        </div>
      </main>
      <ChannelDetailsDrawer
        isThread={true}
        open={detailsDrawerState}
        selectedTab={detailsDrawerSelectedTab}
        setSelectedTab={setDetailsDrawerSelectedTab}
        onClose={() => setDetailsDrawerState(false)}
        onOpenAddChannelMembers={(val: string) => {
          // setTabSelection(val);
          // setOpenModal(true);
        }}
      />
    </ListingPageBaseLayout>
  );
};
